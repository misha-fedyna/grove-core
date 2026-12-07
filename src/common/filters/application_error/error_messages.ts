export const ERROR_MESSAGES: Record<string, string> = {
	ApplicationError: 'Something went wrong',
	RateUnavailableError: 'Exchange rate is temporarily unavailable',
	AssetNotFoundError: 'Asset not found',
	DebtNotFoundError: 'Debt not found',
	ProfileNotFoundError: 'Profile not found',
	CashflowLineNotFoundError: 'Cashflow line not found',
	CashflowRecordNotFoundError: 'Cashflow record not found',
	CashflowCategoryMismatchError: 'Category does not match the line type',
	CashflowRecordDateError: 'Date must be a valid day within the line month',
	CashflowMonthNotEmptyError: 'Target month already has lines',
};
