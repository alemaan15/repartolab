import { randomUUID } from 'node:crypto';
import { InvalidOrderDataError, TransitionNotAllowedError } from '../errors/domain-error';
import { EOrderStatus, ALLOWED_TRANSITIONS } from './order-status';

export type TOrderPrimitives = {
  id: string;
  customer: string;
  restaurant: string;
  description: string;
  status: EOrderStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type TNewOrder = Pick<TOrderPrimitives, 'customer' | 'restaurant' | 'description'>;

export class Order {
  private readonly props: TOrderPrimitives;

  private constructor(props: TOrderPrimitives) {
    this.props = props;
  }

  // Un pedido nuevo: genera id, empieza en "pendiente" y valida sus datos
  static create(data: TNewOrder): Order {
    const fields: (keyof TNewOrder)[] = ['customer', 'restaurant', 'description'];
    fields.forEach(field => {
      if (!data[field]?.trim()) {
        throw new InvalidOrderDataError(`El campo "${field}" es obligatorio`);
      }
    });
    const now = new Date();
    return new Order({
      id: randomUUID(),
      customer: data.customer.trim(),
      restaurant: data.restaurant.trim(),
      description: data.description.trim(),
      status: EOrderStatus.PENDING,
      createdAt: now,
      updatedAt: now
    });
  }

  // Reconstruye un pedido que ya existía (por ejemplo, leído de la base de datos)
  static build(primitives: TOrderPrimitives): Order {
    return new Order({ ...primitives });
  }

  changeStatus(newStatus: EOrderStatus): void {
    const allowed = ALLOWED_TRANSITIONS[this.props.status];
    if (!allowed.includes(newStatus)) {
      throw new TransitionNotAllowedError(this.props.status, newStatus);
    }
    this.props.status = newStatus;
    this.props.updatedAt = new Date();
  }

  getId(): string {
    return this.props.id;
  }

  toObject(): TOrderPrimitives {
    return { ...this.props };
  }
}
