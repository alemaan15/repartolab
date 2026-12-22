// Los valores siguen en español porque son los que se guardan en la base de datos
export enum EOrderStatus {
  PENDING = 'pendiente',
  ACCEPTED = 'aceptado',
  OUT_FOR_DELIVERY = 'en_reparto',
  DELIVERED = 'entregado',
  CANCELLED = 'cancelado'
}

// La regla de negocio: desde cada estado, a cuáles se puede pasar.
// Cancelar solo se permite antes de que el pedido salga a reparto.
export const ALLOWED_TRANSITIONS: Record<EOrderStatus, EOrderStatus[]> = {
  [EOrderStatus.PENDING]: [EOrderStatus.ACCEPTED, EOrderStatus.CANCELLED],
  [EOrderStatus.ACCEPTED]: [EOrderStatus.OUT_FOR_DELIVERY, EOrderStatus.CANCELLED],
  [EOrderStatus.OUT_FOR_DELIVERY]: [EOrderStatus.DELIVERED],
  [EOrderStatus.DELIVERED]: [],
  [EOrderStatus.CANCELLED]: []
};
