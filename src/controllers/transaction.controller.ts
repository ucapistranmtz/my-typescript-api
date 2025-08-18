import { Controller, Get, Route, Tags } from 'tsoa';
import { TransactionDto } from '../dtos/transaction.dto';
import { TransactionService } from '@services/transaction.service';

@Route('transactions')
@Tags('Transactions')
export class TransactionController extends Controller {
  private service = new TransactionService();

  /**
   * Get all transactions ordered by date
   */
  @Get()
  public async getTransactions(): Promise<TransactionDto[]> {
    return this.service.getAll();
  }

  /**
   * Get total amount of transactions
   */
  @Get('total')
  public async getTotalAmount(): Promise<{ total: number }> {
    return { total: this.service.getTotalAmount() };
  }
}
