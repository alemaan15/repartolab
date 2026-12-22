import { asClass, asFunction, asValue, createContainer, InjectionMode } from 'awilix';
import { Pool } from 'pg';
import { ChangeOrderStatus } from './2-useCases/change_order_status/change-order-status';
import { CreateOrder } from './2-useCases/create_order/create-order';
import { ListOrders } from './2-useCases/list_orders/list-orders';
import { IAppConfig, initConfig } from './3-infrastructure/config/config';
import { PostgresOrderRepository } from './3-infrastructure/persistence/postgres/postgres-order-repository';
import { OrdersController } from './3-infrastructure/rest/orders-controller';

// Mismo patrón que los container.ts de SW_core: cada pieza se registra con un nombre
// y awilix se la inyecta a quien la pida por ese nombre en su constructor (props).
export const container = createContainer({ injectionMode: InjectionMode.PROXY });

container.register({
  // Infrastructure
  config: asValue(initConfig()),
  pgPool: asFunction(({ config }: { config: IAppConfig }) => new Pool({ connectionString: config.databaseUrl }))
    .singleton()
    .disposer(pool => pool.end()),
  orderRepository: asClass(PostgresOrderRepository).singleton(),
  ordersController: asClass(OrdersController).singleton(),
  // Use Cases
  createOrder: asClass(CreateOrder).singleton(),
  listOrders: asClass(ListOrders).singleton(),
  changeOrderStatus: asClass(ChangeOrderStatus).singleton()
});

export const getContainer = <T>(name: string): T => container.resolve<T>(name);
