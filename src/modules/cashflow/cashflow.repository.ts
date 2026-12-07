import { Injectable } from '@nestjs/common';

import type { Nullable } from 'common/types';
import type {
	CashflowCategory,
	CashflowType,
	Currency,
	CashflowLine as CashflowLineRecord,
	CashflowRecord as CashflowRecordRecord,
} from 'database/generated/client';
import { PrismaService } from 'database/prisma.service';
import {
	CashflowDebtPayments,
	CashflowLine,
	CashflowRecord,
	formatDay,
	formatMonth,
	toDayDate,
	toMonthDate,
} from 'modules/cashflow/cashflow.model';
import { UpdateCashflowLineRequest } from 'modules/cashflow/interfaces/api_request';

const includeRecords = { records: { orderBy: [{ date: 'desc' as const }, { createdAt: 'desc' as const }] } };

@Injectable()
export class CashflowRepository {
	constructor(private readonly prisma: PrismaService) {}

	public async findLinesByMonth(profileId: string, month: string): Promise<CashflowLine[]> {
		const records = await this.prisma.cashflowLine.findMany({
			where: { profileId, month: toMonthDate(month) },
			include: includeRecords,
			orderBy: { createdAt: 'asc' },
		});

		return records.map(record => this.toLineModel(record));
	}

	public async findLineById(id: string, profileId: string): Promise<Nullable<CashflowLine>> {
		const record = await this.prisma.cashflowLine.findFirst({ where: { id, profileId }, include: includeRecords });

		return record ? this.toLineModel(record) : null;
	}

	public async findRecordById(id: string, profileId: string): Promise<Nullable<CashflowRecord>> {
		const record = await this.prisma.cashflowRecord.findFirst({ where: { id, line: { profileId } } });

		return record ? this.toRecordModel(record) : null;
	}

	public async countLinesByMonth(profileId: string, month: string): Promise<number> {
		return this.prisma.cashflowLine.count({ where: { profileId, month: toMonthDate(month) } });
	}

	public async createLine(
		profileId: string,
		type: CashflowType,
		category: CashflowCategory,
		name: string,
		currency: Currency,
		month: string,
		amount: number,
		date: string,
	): Promise<CashflowLine> {
		const record = await this.prisma.cashflowLine.create({
			data: {
				profileId,
				type,
				category,
				name,
				currency,
				month: toMonthDate(month),
				records: { create: { amount: BigInt(amount), date: toDayDate(date) } },
			},
			include: includeRecords,
		});

		return this.toLineModel(record);
	}

	public async updateLine(id: string, data: UpdateCashflowLineRequest): Promise<CashflowLine> {
		const record = await this.prisma.cashflowLine.update({
			where: { id },
			data: { name: data.name, category: data.category },
			include: includeRecords,
		});

		return this.toLineModel(record);
	}

	public async deleteLine(id: string): Promise<void> {
		await this.prisma.cashflowLine.delete({ where: { id } });
	}

	public async createRecord(lineId: string, amount: number, date: string): Promise<void> {
		await this.prisma.cashflowRecord.create({ data: { lineId, amount: BigInt(amount), date: toDayDate(date) } });
	}

	public async deleteRecord(id: string): Promise<void> {
		await this.prisma.cashflowRecord.delete({ where: { id } });
	}

	public async copyLines(profileId: string, lines: CashflowLine[], month: string): Promise<void> {
		await this.prisma.cashflowLine.createMany({
			data: lines.map(line => ({
				profileId,
				type: line.type,
				category: line.category,
				name: line.name,
				currency: line.currency,
				month: toMonthDate(month),
			})),
		});
	}

	public async findDebtPayments(profileId: string, month: string): Promise<Nullable<CashflowDebtPayments>> {
		const record = await this.prisma.cashflowDebtPayment.findUnique({
			where: { profileId_month: { profileId, month: toMonthDate(month) } },
		});

		return record ? new CashflowDebtPayments(Number(record.amount), record.debtsCount) : null;
	}

	public async saveDebtPayments(profileId: string, month: string, debtPayments: CashflowDebtPayments): Promise<void> {
		const data = { amount: BigInt(debtPayments.amount), debtsCount: debtPayments.debtsCount };

		await this.prisma.cashflowDebtPayment.upsert({
			where: { profileId_month: { profileId, month: toMonthDate(month) } },
			create: { profileId, month: toMonthDate(month), ...data },
			update: data,
		});
	}

	private toLineModel(record: CashflowLineRecord & { records: CashflowRecordRecord[] }): CashflowLine {
		return new CashflowLine(
			record.id,
			record.profileId,
			record.type,
			record.category,
			record.name,
			record.currency,
			formatMonth(record.month),
			record.records.map(item => this.toRecordModel(item)),
		);
	}

	private toRecordModel(record: CashflowRecordRecord): CashflowRecord {
		return new CashflowRecord(record.id, record.lineId, Number(record.amount), formatDay(record.date));
	}
}
