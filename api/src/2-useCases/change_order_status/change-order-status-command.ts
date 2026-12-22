import { EOrderStatus } from '../../1-domain/models/order-status';

export type TChangeOrderStatusParams = {
  id: string;
  newStatus: EOrderStatus;
};

export class ChangeOrderStatusCommand {
  public readonly params: TChangeOrderStatusParams;

  constructor(params: TChangeOrderStatusParams) {
    this.params = params;
  }
}
