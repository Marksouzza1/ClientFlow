import type { Sale } from "./types";

export const sales: Sale[] = [
  {
    id: "sal_001",
    customerName: "Mariana Costa",
    total: 4200,
    status: "paid",
    createdAt: "2026-03-21",
  },
  {
    id: "sal_002",
    customerName: "Rafael Almeida",
    total: 2500,
    status: "pending",
    createdAt: "2026-03-28",
  },
  {
    id: "sal_003",
    customerName: "Beatriz Lima",
    total: 890,
    status: "canceled",
    createdAt: "2026-04-02",
  },
];
