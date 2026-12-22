import { Request, Response, Router } from 'express';
import { body, param } from 'express-validator';
import { EOrderStatus } from '../../1-domain/models/order-status';
import { ChangeOrderStatus } from '../../2-useCases/change_order_status/change-order-status';
import { ChangeOrderStatusCommand } from '../../2-useCases/change_order_status/change-order-status-command';
import { CreateOrder } from '../../2-useCases/create_order/create-order';
import { CreateOrderCommand } from '../../2-useCases/create_order/create-order-command';
import { ListOrders } from '../../2-useCases/list_orders/list-orders';
import { validatorChecker } from './validator-checker';

interface IOrdersControllerProps {
  createOrder: CreateOrder;
  listOrders: ListOrders;
  changeOrderStatus: ChangeOrderStatus;
}

export class OrdersController {
  private readonly router: Router;

  constructor(props: IOrdersControllerProps) {
    const { createOrder, listOrders, changeOrderStatus } = props;
    this.router = Router();

    this.router.get('/orders', async (_req: Request, res: Response) => {
      res.json(await listOrders.action());
    });

    this.router.post(
      '/orders',
      [body('customer').isString(), body('restaurant').isString(), body('description').isString()],
      validatorChecker,
      async (req: Request, res: Response) => {
        const { customer, restaurant, description } = req.body;
        const order = await createOrder.action(new CreateOrderCommand({ customer, restaurant, description }));
        res.status(201).json(order);
      }
    );

    this.router.patch(
      '/orders/:id/status',
      [param('id').isUUID(), body('status').isIn(Object.values(EOrderStatus))],
      validatorChecker,
      async (req: Request, res: Response) => {
        const order = await changeOrderStatus.action(
          new ChangeOrderStatusCommand({ id: String(req.params.id), newStatus: req.body.status })
        );
        res.json(order);
      }
    );
  }

  getRouter(): Router {
    return this.router;
  }
}
