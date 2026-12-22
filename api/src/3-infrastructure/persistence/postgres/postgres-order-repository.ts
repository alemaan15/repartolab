import { Pool } from 'pg';
import { EOrderStatus } from '../../../1-domain/models/order-status';
import { Order } from '../../../1-domain/models/order';
import { IOrderRepository } from '../../../1-domain/repositories/order-repository';

// Los campos siguen en español porque son los nombres de las columnas de la tabla
type TOrderRow = {
  id: string;
  cliente: string;
  restaurante: string;
  descripcion: string;
  estado: EOrderStatus;
  creado_en: Date;
  actualizado_en: Date;
};

interface IPostgresOrderRepositoryProps {
  pgPool: Pool;
}

export class PostgresOrderRepository implements IOrderRepository {
  private readonly pgPool: Pool;

  constructor(props: IPostgresOrderRepositoryProps) {
    const { pgPool } = props;
    this.pgPool = pgPool;
  }

  async save(order: Order): Promise<void> {
    const o = order.toObject();
    await this.pgPool.query(
      `INSERT INTO pedidos (id, cliente, restaurante, descripcion, estado, creado_en, actualizado_en)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO UPDATE SET estado = EXCLUDED.estado, actualizado_en = EXCLUDED.actualizado_en`,
      [o.id, o.customer, o.restaurant, o.description, o.status, o.createdAt, o.updatedAt]
    );
  }

  async findById(id: string): Promise<Order | null> {
    const { rows } = await this.pgPool.query<TOrderRow>('SELECT * FROM pedidos WHERE id = $1', [id]);
    return rows[0] ? this.toDomain(rows[0]) : null;
  }

  async list(): Promise<Order[]> {
    const { rows } = await this.pgPool.query<TOrderRow>('SELECT * FROM pedidos ORDER BY creado_en DESC');
    return rows.map(row => this.toDomain(row));
  }

  // Traduce una fila de la tabla (snake_case, en español) al modelo de dominio (camelCase, en inglés)
  private toDomain(row: TOrderRow): Order {
    return Order.build({
      id: row.id,
      customer: row.cliente,
      restaurant: row.restaurante,
      description: row.descripcion,
      status: row.estado,
      createdAt: row.creado_en,
      updatedAt: row.actualizado_en
    });
  }
}
