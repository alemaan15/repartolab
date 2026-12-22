import { TOrderPrimitives } from '../../1-domain/models/order';
import { IOrderRepository } from '../../1-domain/repositories/order-repository';

interface IListOrdersProps {
  orderRepository: IOrderRepository;
}

export class ListOrders {
  private readonly orderRepository: IOrderRepository;

  constructor(props: IListOrdersProps) {
    const { orderRepository } = props;
    this.orderRepository = orderRepository;
  }

  async action(): Promise<TOrderPrimitives[]> {
    const orders = await this.orderRepository.list();
    return orders.map(order => order.toObject());
  }
}
