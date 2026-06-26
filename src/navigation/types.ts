export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type CustomerStackParamList = {
  CustomerHome: undefined;
  CakeDetail: { cakeId: string };
  Cart: undefined;
  Checkout: undefined;
  OrderTracking: { orderId: string };
  OrderHistory: undefined;
};

export type DeliveryStackParamList = {
  DeliveryHome: undefined;
  ActiveDelivery: { orderId: string };
  DeliveryHistory: undefined;
};

export type AdminStackParamList = {
  AdminHome: undefined;
  ManageOrders: undefined;
  ManageCakes: undefined;
  ManageUsers: undefined;
};
