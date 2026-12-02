import { Injectable } from '@nestjs/common';

import type { Nullable } from 'common/types';
import type { Currency, DebtKind, Debt as DebtRecord } from 'database/generated/client';
import { PrismaService } from 'database/prisma.service';
import { Debt } from 'modules/debts/debt.model';
import { UpdateDebtRequest } from 'modules/debts/interfaces/api_request';

@Injectable()
export class DebtsRepository {
	constructor(private readonly prisma: PrismaService) {}

	public async findAllByProfile(profileId: string): Promise<Debt[]> {
		const records = await this.prisma.debt.findMany({ where: { profileId }, orderBy: { createdAt: 'asc' } });

		return records.map(record => this.toModel(record));
	}

	public async findById(id: string, profileId: string): Promise<Nullable<Debt>> {
		const record = await this.prisma.debt.findFirst({ where: { id, profileId } });

		return record ? this.toModel(record) : null;
	}

	public async create(
		profileId: string,
		name: string,
		kind: DebtKind,
		currency: Currency,
		balance: number,
		interestRate?: Nullable<number>,
		monthlyPayment?: Nullable<number>,
	): Promise<Debt> {
		const record = await this.prisma.debt.create({
			data: {
				profileId,
				name,
				kind,
				currency,
				balance: BigInt(balance),
				interestRate,
				monthlyPayment: monthlyPayment == null ? null : BigInt(monthlyPayment),
			},
		});

		return this.toModel(record);
	}

	public async update(id: string, data: UpdateDebtRequest): Promise<Debt> {
		const record = await this.prisma.debt.update({
			where: { id },
			data: {
				name: data.name,
				kind: data.kind,
				currency: data.currency,
				balance: data.balance === undefined ? undefined : BigInt(data.balance),
				interestRate: data.interestRate,
				monthlyPayment:
					data.monthlyPayment === undefined || data.monthlyPayment === null
						? data.monthlyPayment
						: BigInt(data.monthlyPayment),
			},
		});

		return this.toModel(record);
	}

	public async delete(id: string): Promise<void> {
		await this.prisma.debt.delete({ where: { id } });
	}

	private toModel(record: DebtRecord): Debt {
		return new Debt(
			record.id,
			record.profileId,
			record.name,
			record.kind,
			record.currency,
			Number(record.balance),
			record.interestRate,
			record.monthlyPayment === null ? null : Number(record.monthlyPayment),
		);
	}
}
