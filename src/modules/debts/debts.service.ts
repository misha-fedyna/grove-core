import { HttpStatus, Injectable } from '@nestjs/common';

import { AuthUser } from 'common/auth/auth-user.interface';
import { ApplicationError } from 'common/filters';
import { Debt } from 'modules/debts/debt.model';
import { DebtsRepository } from 'modules/debts/debts.repository';
import { CreateDebtRequest, UpdateDebtRequest } from 'modules/debts/interfaces/api_request';
import { ProfileService } from 'modules/profile/profile.service';

@Injectable()
export class DebtsService {
	constructor(
		private readonly debtsRepository: DebtsRepository,
		private readonly profileService: ProfileService,
	) {}

	public async getAll(user: AuthUser): Promise<Debt[]> {
		return this.debtsRepository.findAllByProfile(user.id);
	}

	public async create(user: AuthUser, request: CreateDebtRequest): Promise<Debt> {
		const currentUser = await this.profileService.getOrCreate(user);

		return this.debtsRepository.create(
			currentUser.id,
			request.name,
			request.kind,
			request.currency,
			request.balance,
			request.interestRate,
			request.monthlyPayment,
		);
	}

	public async update(user: AuthUser, id: string, request: UpdateDebtRequest): Promise<Debt> {
		const debt = await this.debtsRepository.findById(id, user.id);

		if (!debt) {
			throw new DebtNotFoundError();
		}

		return this.debtsRepository.update(debt.id, request);
	}

	public async delete(user: AuthUser, id: string): Promise<void> {
		const debt = await this.debtsRepository.findById(id, user.id);

		if (!debt) {
			throw new DebtNotFoundError();
		}

		await this.debtsRepository.delete(debt.id);
	}
}

export class DebtNotFoundError extends ApplicationError {
	static override statusCode = HttpStatus.NOT_FOUND;
}
