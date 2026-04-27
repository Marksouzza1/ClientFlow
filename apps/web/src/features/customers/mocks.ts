import type { Customer } from "./types";

export const customers: Customer[] = [
  {
    id: "cus_001",
    name: "Mariana Costa",
    email: "mariana.costa@email.com",
    phone: "(11) 98888-2233",
    document: "123.456.789-10",
    city: "Sao Paulo",
    createdAt: "2026-02-12",
  },
  {
    id: "cus_002",
    name: "Rafael Almeida",
    email: "rafael.almeida@email.com",
    phone: "(21) 97777-4411",
    document: "987.654.321-00",
    city: "Rio de Janeiro",
    createdAt: "2026-03-04",
  },
  {
    id: "cus_003",
    name: "Beatriz Lima",
    email: "beatriz.lima@email.com",
    phone: "(31) 96666-1122",
    document: "456.789.123-44",
    city: "Belo Horizonte",
    createdAt: "2026-03-19",
  },
];
