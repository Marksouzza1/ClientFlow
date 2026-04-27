import type { Product } from "./types";

export const products: Product[] = [
  {
    id: "prd_001",
    name: "Consultoria Comercial",
    description: "Diagnostico e planejamento de vendas.",
    price: 2500,
    active: true,
    createdAt: "2026-01-20",
  },
  {
    id: "prd_002",
    name: "Implantacao CRM",
    description: "Configuracao inicial e treinamento da equipe.",
    price: 4200,
    active: true,
    createdAt: "2026-02-03",
  },
  {
    id: "prd_003",
    name: "Suporte Mensal",
    description: "Acompanhamento e melhorias recorrentes.",
    price: 890,
    active: false,
    createdAt: "2026-03-08",
  },
];
