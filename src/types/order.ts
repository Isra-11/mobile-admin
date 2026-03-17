export type OrderStatus =
  | "en_attente"
  | "tentative1"
  | "confirmee"
  | "emballee"
  | "livree"
  | "retournee"
  | "rejetee";

export type OrderItem = {
  product: string;
  quantity: number;
  price: number;
  deleveryFree?: number;
};

export type Order = {
  _id: string;

  status: OrderStatus;

  customerName: string;
  phone: string;
  phone2?: string;

  address: string;
  city: string;
  email?: string;

  items: OrderItem[];

  total: number;

  deliveryCompany?: string;
  privateNote?: string;
  customerNote?: string;

  exchange?: boolean;

  createdAt?: string;
  updatedAt?: string;
};

export type OrderPayload = {
  status?: OrderStatus;

  customerName: string;
  phone: string;
  phone2?: string;

  address: string;
  city: string;
  email?: string;

  items?: OrderItem[];

  deliveryCompany?: string;
  privateNote?: string;
  customerNote?: string;

  exchange?: boolean;
};