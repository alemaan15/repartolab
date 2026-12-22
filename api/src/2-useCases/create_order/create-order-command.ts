import { TNewOrder } from '../../1-domain/models/order';

export class CreateOrderCommand {
  public readonly params: TNewOrder;

  constructor(params: TNewOrder) {
    this.params = params;
  }
}
