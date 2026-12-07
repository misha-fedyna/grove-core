import { Injectable } from '@nestjs/common';

import { CashflowDebtPayments, CashflowLine } from 'modules/cashflow/cashflow.model';
import { CashflowDebtPaymentsResponse, CashflowLineResponse } from 'modules/cashflow/interfaces/api_response';

@Injectable()
export class CashflowFormatter {
	public toLineResponse(line: CashflowLine): CashflowLineResponse {
		return {
			id: line.id,
			type: line.type,
			category: line.category,
			name: line.name,
			currency: line.currency,
			month: line.month,
			total: line.total,
			records: line.records.map(record => ({ id: record.id, amount: record.amount, date: record.date })),
		};
	}

	public toLinesResponse(lines: CashflowLine[]): CashflowLineResponse[] {
		return lines.map(line => this.toLineResponse(line));
	}

	public toDebtPaymentsResponse(debtPayments: CashflowDebtPayments): CashflowDebtPaymentsResponse {
		return { amount: debtPayments.amount, debtsCount: debtPayments.debtsCount };
	}
}
