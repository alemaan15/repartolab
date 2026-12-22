import { Order } from '../models/order';

// El dominio solo define QUÉ necesita. CÓMO se guarda (Postgres, memoria...) es cosa de 3-infrastructure.
export interface IOrderRepository {
  save(order: Order): Promise<void>;
  findById(id: string): Promise<Order | null>;
  list(): Promise<Order[]>;
}
