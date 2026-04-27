export type SaleStatus = "pending" | "paid" | "canceled";

export type Sale = {
  id: string;
  customerName: string;
  total: number;
  status: SaleStatus;
  createdAt: string;
};
