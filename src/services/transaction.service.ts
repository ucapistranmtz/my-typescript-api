import fs from 'fs';
import path from 'path';
import { TransactionDto } from '../dtos/transaction.dto';

export class TransactionService {
  private transactions: TransactionDto[] = [];

  constructor() {
    const filePath = path.join(process.cwd(), 'src', 'data', 'transactions.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    this.transactions = JSON.parse(data) as TransactionDto[];
  }

  public getAll(): TransactionDto[] {
    return [...this.transactions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );
  }

  public getTotalAmount(): number {
    return this.transactions.reduce((sum, t) => sum + t.amount, 0);
  }
}
