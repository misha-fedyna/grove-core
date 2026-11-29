import { Injectable } from '@nestjs/common';

import { Debt } from 'modules/debts/debt.model';
import { DebtResponse } from 'modules/debts/interfaces/api_response';

@Injectable()
export class DebtsFormatter {
	public toDebtResponse(debt: Debt): DebtResponse {
		return {
			id: debt.id,
			name: debt.name,
			kind: debt.kind,
			category: debt.category,
			currency: debt.currency,
			balance: debt.balance,
			interestRate: debt.interestRate,
			monthlyPayment: debt.monthlyPayment,
		};
	}

	public toDebtsResponse(debts: Debt[]): DebtResponse[] {
		return debts.map(debt => this.toDebtResponse(debt));
	}
}
