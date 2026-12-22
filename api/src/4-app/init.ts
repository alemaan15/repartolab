import express from 'express';
import { getContainer } from '../container';
import { IAppConfig } from '../3-infrastructure/config/config';
import { errorMiddleware } from '../3-infrastructure/rest/error-middleware';
import { OrdersController } from '../3-infrastructure/rest/orders-controller';

export const init = () => {
  const config = getContainer<IAppConfig>('config');
  const ordersController = getContainer<OrdersController>('ordersController');

  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', version: 'iteracion-1' });
  });
  app.use(ordersController.getRouter());

  // Siempre al final: recoge los errores de todas las rutas
  app.use(errorMiddleware);

  app.listen(config.port, () => console.log(`API de RepartoLab en el puerto ${config.port}`));
};
