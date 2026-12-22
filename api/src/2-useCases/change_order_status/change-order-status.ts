import { OrderNotFoundError } from '../../1-domain/errors/domain-error';
import { TOrderPrimitives } from '../../1-domain/models/order';
import { IOrderRepository } from '../../1-domain/repositories/order-repository';
import { ChangeOrderStatusCommand } from './change-order-status-command';

interface IChangeOrderStatusProps {
  orderRepository: IOrderRepository;
}

export class ChangeOrderStatus {
  private readonly orderRepository: IOrderRepository;

  constructor(props: IChangeOrderStatusProps) {
    const { orderRepository } = props;
    this.orderRepository = orderRepository;
  }

  async action({ params }: ChangeOrderStatusCommand): Promise<TOrderPrimitives> {
    const order = await this.orderRepository.findById(params.id);
    if (!order) {
      throw new OrderNotFoundError(params.id);
    }
    order.changeStatus(params.newStatus);
    await this.orderRepository.save(order);
    return order.toObject();
  }
}
