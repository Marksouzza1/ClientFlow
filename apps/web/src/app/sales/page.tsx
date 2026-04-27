import { Plus } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { ButtonLink } from "@/components/ui/button";
import { sales } from "@/features/sales/mocks";
import type { SaleStatus } from "@/features/sales/types";
import { formatCurrency, formatDate } from "@/lib/utils";

const saleStatusLabel: Record<SaleStatus, string> = {
  pending: "Pendente",
  paid: "Pago",
  canceled: "Cancelado",
};

export default function SalesPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Vendas"
          description="Registros mockados para validar a arquitetura visual do fluxo comercial."
          action={
            <ButtonLink href="/sales/new">
              <Plus className="size-4" aria-hidden="true" />
              Nova venda
            </ButtonLink>
          }
        />

        <DataTable
          data={sales}
          columns={[
            { header: "Cliente", accessor: "customerName" },
            {
              header: "Total",
              accessor: (sale) => formatCurrency(sale.total),
            },
            {
              header: "Status",
              accessor: (sale) => saleStatusLabel[sale.status],
            },
            {
              header: "Criado em",
              accessor: (sale) => formatDate(sale.createdAt),
            },
          ]}
        />
      </div>
    </MainLayout>
  );
}
