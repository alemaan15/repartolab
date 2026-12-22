import { Order, TOrderPrimitives } from '../../1-domain/models/order';
import { IOrderRepository } from '../../1-domain/repositories/order-repository';
import { CreateOrderCommand } from './create-order-command';

interface ICreateOrderProps {
  orderRepository: IOrderRepository;
}

export class CreateOrder {
  private readonly orderRepository: IOrderRepository;

  constructor(props: ICreateOrderProps) {
    const { orderRepository } = props;
    this.orderRepository = orderRepository;
  }

  async action({ params }: CreateOrderCommand): Promise<TOrderPrimitives> {
    const order = Order.create(params);
    await this.orderRepository.save(order);
    return order.toObject();
  }
}
