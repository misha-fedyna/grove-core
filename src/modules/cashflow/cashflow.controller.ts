import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	HttpStatus,
	Param,
	ParseUUIDPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import type { AuthUser } from 'common/auth/auth-user.interface';
import { CurrentUser } from 'common/auth/current-user.decorator';
import { CashflowFormatter } from 'modules/cashflow/cashflow.formatter';
import { CashflowService } from 'modules/cashflow/cashflow.service';
import {
	CashflowMonthQuery,
	CopyCashflowMonthRequest,
	CreateCashflowLineRequest,
	CreateCashflowRecordRequest,
	UpdateCashflowLineRequest,
} from 'modules/cashflow/interfaces/api_request';
import { CashflowDebtPaymentsResponse, CashflowLineResponse } from 'modules/cashflow/interfaces/api_response';

@Controller('cashflow')
@ApiTags('Cashflow')
@ApiBearerAuth()
export class CashflowController {
	constructor(
		private readonly cashflowService: CashflowService,
		private readonly cashflowFormatter: CashflowFormatter,
	) {}

	@Get('lines')
	@ApiResponse({ status: HttpStatus.OK, type: [CashflowLineResponse] })
	public async getLines(
		@CurrentUser() user: AuthUser,
		@Query() query: CashflowMonthQuery,
	): Promise<CashflowLineResponse[]> {
		const lines = await this.cashflowService.getLines(user, query.month);

		return this.cashflowFormatter.toLinesResponse(lines);
	}

	@Get('debt-payments')
	@ApiResponse({ status: HttpStatus.OK, type: CashflowDebtPaymentsResponse })
	public async getDebtPayments(
		@CurrentUser() user: AuthUser,
		@Query() query: CashflowMonthQuery,
	): Promise<CashflowDebtPaymentsResponse> {
		const debtPayments = await this.cashflowService.getDebtPayments(user, query.month);

		return this.cashflowFormatter.toDebtPaymentsResponse(debtPayments);
	}

	@Post('lines')
	@ApiResponse({ status: HttpStatus.CREATED, type: CashflowLineResponse })
	public async createLine(
		@CurrentUser() user: AuthUser,
		@Body() body: CreateCashflowLineRequest,
	): Promise<CashflowLineResponse> {
		const line = await this.cashflowService.createLine(user, body);

		return this.cashflowFormatter.toLineResponse(line);
	}

	@Patch('lines/:id')
	@ApiResponse({ status: HttpStatus.OK, type: CashflowLineResponse })
	public async updateLine(
		@CurrentUser() user: AuthUser,
		@Param('id', ParseUUIDPipe) id: string,
		@Body() body: UpdateCashflowLineRequest,
	): Promise<CashflowLineResponse> {
		const line = await this.cashflowService.updateLine(user, id, body);

		return this.cashflowFormatter.toLineResponse(line);
	}

	@Delete('lines/:id')
	@HttpCode(HttpStatus.NO_CONTENT)
	@ApiResponse({ status: HttpStatus.NO_CONTENT })
	public async deleteLine(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string): Promise<void> {
		await this.cashflowService.deleteLine(user, id);
	}

	@Post('lines/:id/records')
	@ApiResponse({ status: HttpStatus.CREATED, type: CashflowLineResponse })
	public async createRecord(
		@CurrentUser() user: AuthUser,
		@Param('id', ParseUUIDPipe) id: string,
		@Body() body: CreateCashflowRecordRequest,
	): Promise<CashflowLineResponse> {
		const line = await this.cashflowService.createRecord(user, id, body);

		return this.cashflowFormatter.toLineResponse(line);
	}

	@Delete('records/:id')
	@HttpCode(HttpStatus.NO_CONTENT)
	@ApiResponse({ status: HttpStatus.NO_CONTENT })
	public async deleteRecord(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string): Promise<void> {
		await this.cashflowService.deleteRecord(user, id);
	}

	@Post('copy')
	@ApiResponse({ status: HttpStatus.CREATED, type: [CashflowLineResponse] })
	public async copyMonth(
		@CurrentUser() user: AuthUser,
		@Body() body: CopyCashflowMonthRequest,
	): Promise<CashflowLineResponse[]> {
		const lines = await this.cashflowService.copyMonth(user, body);

		return this.cashflowFormatter.toLinesResponse(lines);
	}
}
