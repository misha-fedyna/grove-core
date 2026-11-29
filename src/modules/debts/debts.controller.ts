import { Controller, Get, HttpStatus, Post, Body, Patch, Param, ParseUUIDPipe, HttpCode, Delete } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import type { AuthUser } from 'common/auth/auth-user.interface';
import { CurrentUser } from 'common/auth/current-user.decorator';
import { DebtsFormatter } from 'modules/debts/debts.formatter';
import { DebtsService } from 'modules/debts/debts.service';
import { CreateDebtRequest, UpdateDebtRequest } from 'modules/debts/interfaces/api_request';
import { DebtResponse } from 'modules/debts/interfaces/api_response';

@Controller('debts')
@ApiTags('Debts')
@ApiBearerAuth()
export class DebtsController {
	constructor(
		private readonly debtsService: DebtsService,
		private readonly debtsFormatter: DebtsFormatter,
	) {}

	@Get()
	@ApiResponse({ status: HttpStatus.OK, type: [DebtResponse] })
	public async getDebts(@CurrentUser() user: AuthUser): Promise<DebtResponse[]> {
		const debts = await this.debtsService.getAll(user);

		return this.debtsFormatter.toDebtsResponse(debts);
	}

	@Post()
	@ApiResponse({ status: HttpStatus.CREATED, type: DebtResponse })
	public async createDebt(@CurrentUser() user: AuthUser, @Body() body: CreateDebtRequest): Promise<DebtResponse> {
		const debt = await this.debtsService.create(user, body);

		return this.debtsFormatter.toDebtResponse(debt);
	}

	@Patch(':id')
	@ApiResponse({ status: HttpStatus.OK, type: DebtResponse })
	public async updateDebt(
		@CurrentUser() user: AuthUser,
		@Param('id', ParseUUIDPipe) id: string,
		@Body() body: UpdateDebtRequest,
	): Promise<DebtResponse> {
		const debt = await this.debtsService.update(user, id, body);

		return this.debtsFormatter.toDebtResponse(debt);
	}

	@Delete(':id')
	@HttpCode(HttpStatus.NO_CONTENT)
	@ApiResponse({ status: HttpStatus.NO_CONTENT })
	public async deleteDebt(@CurrentUser() user: AuthUser, @Param('id', ParseUUIDPipe) id: string): Promise<void> {
		await this.debtsService.delete(user, id);
	}
}
