import { HttpStatus, Injectable } from '@nestjs/common';

import { AuthUser } from 'common/auth/auth-user.interface';
import { ApplicationError } from 'common/filters';
import { Currency } from 'database/generated/enums';
import {
	CATEGORY_TYPES,
	CashflowDebtPayments,
	CashflowLine,
	getCurrentMonth,
	isValidDay,
} from 'modules/cashflow/cashflow.model';
import { CashflowRepository } from 'modules/cashflow/cashflow.repository';
import {
	CopyCashflowMonthRequest,
	CreateCashflowLineRequest,
	CreateCashflowRecordRequest,
	UpdateCashflowLineRequest,
} from 'modules/cashflow/interfaces/api_request';
import { DebtsService } from 'modules/debts/debts.service';
import { ProfileService } from 'modules/profile/profile.service';
import { RateUnavailableError, RatesService } from 'modules/rates/rates.service';

@Injectable()
export class CashflowService {
	constructor(
		private readonly cashflowRepository: CashflowRepository,
		private readonly profileService: ProfileService,
		private readonly debtsService: DebtsService,
		private readonly ratesService: RatesService,
	) {}

	public async getLines(user: AuthUser, month: string): Promise<CashflowLine[]> {
		return this.cashflowRepository.findLinesByMonth(user.id, month);
	}

	public async createLine(user: AuthUser, request: CreateCashflowLineRequest): Promise<CashflowLine> {
		if (CATEGORY_TYPES[request.category] !== request.type) {
			throw new CashflowCategoryMismatchError();
		}

		this.assertDateInMonth(request.date, request.month);

		const currentUser = await this.profileService.getOrCreate(user);

		return this.cashflowRepository.createLine(
			currentUser.id,
			request.type,
			request.category,
			request.name,
			request.currency,
			request.month,
			request.amount,
			request.date,
		);
	}

	public async updateLine(user: AuthUser, id: string, request: UpdateCashflowLineRequest): Promise<CashflowLine> {
		const line = await this.getLineOrThrow(user, id);

		if (request.category && CATEGORY_TYPES[request.category] !== line.type) {
			throw new CashflowCategoryMismatchError();
		}

		return this.cashflowRepository.updateLine(line.id, request);
	}

	public async deleteLine(user: AuthUser, id: string): Promise<void> {
		const line = await this.getLineOrThrow(user, id);

		await this.cashflowRepository.deleteLine(line.id);
	}

	public async createRecord(
		user: AuthUser,
		lineId: string,
		request: CreateCashflowRecordRequest,
	): Promise<CashflowLine> {
		const line = await this.getLineOrThrow(user, lineId);

		this.assertDateInMonth(request.date, line.month);

		await this.cashflowRepository.createRecord(line.id, request.amount, request.date);

		return this.getLineOrThrow(user, line.id);
	}

	public async deleteRecord(user: AuthUser, id: string): Promise<void> {
		const record = await this.cashflowRepository.findRecordById(id, user.id);

		if (!record) {
			throw new CashflowRecordNotFoundError();
		}

		await this.cashflowRepository.deleteRecord(record.id);
	}

	public async copyMonth(user: AuthUser, request: CopyCashflowMonthRequest): Promise<CashflowLine[]> {
		const targetCount = await this.cashflowRepository.countLinesByMonth(user.id, request.to);

		if (targetCount > 0) {
			throw new CashflowMonthNotEmptyError();
		}

		const sourceLines = await this.cashflowRepository.findLinesByMonth(user.id, request.from);

		await this.cashflowRepository.copyLines(user.id, sourceLines, request.to);

		return this.cashflowRepository.findLinesByMonth(user.id, request.to);
	}

	public async getDebtPayments(user: AuthUser, month: string): Promise<CashflowDebtPayments> {
		const currentMonth = getCurrentMonth();

		if (month > currentMonth) {
			return new CashflowDebtPayments(0, 0);
		}

		const stored = await this.cashflowRepository.findDebtPayments(user.id, month);

		if (month < currentMonth) {
			return stored ?? new CashflowDebtPayments(0, 0);
		}

		try {
			const debtPayments = await this.calculateDebtPayments(user);
			const profile = await this.profileService.getOrCreate(user);
			await this.cashflowRepository.saveDebtPayments(profile.id, month, debtPayments);

			return debtPayments;
		} catch (error) {
			if (error instanceof RateUnavailableError) {
				return stored ?? new CashflowDebtPayments(0, 0);
			}
			throw error;
		}
	}

	private async calculateDebtPayments(user: AuthUser): Promise<CashflowDebtPayments> {
		const debts = (await this.debtsService.getAll(user)).filter(debt => debt.monthlyPayment !== null);
		const rates = debts.some(debt => debt.currency !== Currency.UAH) ? await this.ratesService.getCurrent() : [];

		const amount = debts.reduce((sum, debt) => {
			const rate =
				debt.currency === Currency.UAH ? 1 : (rates.find(item => item.currency === debt.currency)?.rate ?? 0);
			return sum + Math.round((debt.monthlyPayment ?? 0) * rate);
		}, 0);

		return new CashflowDebtPayments(amount, debts.length);
	}

	private async getLineOrThrow(user: AuthUser, id: string): Promise<CashflowLine> {
		const line = await this.cashflowRepository.findLineById(id, user.id);

		if (!line) {
			throw new CashflowLineNotFoundError();
		}

		return line;
	}

	private assertDateInMonth(date: string, month: string): void {
		if (!isValidDay(date) || !date.startsWith(month)) {
			throw new CashflowRecordDateError();
		}
	}
}

export class CashflowLineNotFoundError extends ApplicationError {
	static override statusCode = HttpStatus.NOT_FOUND;
}

export class CashflowRecordNotFoundError extends ApplicationError {
	static override statusCode = HttpStatus.NOT_FOUND;
}

export class CashflowCategoryMismatchError extends ApplicationError {
	static override statusCode = HttpStatus.BAD_REQUEST;
}

export class CashflowRecordDateError extends ApplicationError {
	static override statusCode = HttpStatus.BAD_REQUEST;
}

export class CashflowMonthNotEmptyError extends ApplicationError {
	static override statusCode = HttpStatus.CONFLICT;
}
