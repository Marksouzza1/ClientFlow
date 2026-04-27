import { BadgeDollarSign, PackageCheck, ShoppingCart, Users } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { customers } from "@/features/customers/mocks";
import { products } from "@/features/products/mocks";
import { sales } from "@/features/sales/mocks";
import { formatCurrency, formatDate } from "@/lib/utils";

const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Visao geral dos principais indicadores do CRM."
        />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Clientes"
            value={String(customers.length)}
            helper="Contatos cadastrados"
            icon={<Users className="size-5" aria-hidden="true" />}
          />
          <StatCard
            title="Produtos ativos"
            value={String(products.filter((product) => product.active).length)}
            helper="Itens disponiveis para venda"
            icon={<PackageCheck className="size-5" aria-hidden="true" />}
          />
          <StatCard
            title="Vendas"
            value={String(sales.length)}
            helper="Registros mockados"
            icon={<ShoppingCart className="size-5" aria-hidden="true" />}
          />
          <StatCard
            title="Receita"
            value={formatCurrency(totalRevenue)}
            helper="Total bruto simulado"
            icon={<BadgeDollarSign className="size-5" aria-hidden="true" />}
          />
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Ultimas vendas
          </h2>
          <DataTable
            data={sales}
            columns={[
              { header: "Cliente", accessor: "customerName" },
              {
                header: "Total",
                accessor: (sale) => formatCurrency(sale.total),
              },
              { header: "Status", accessor: "status" },
              {
                header: "Criado em",
                accessor: (sale) => formatDate(sale.createdAt),
              },
            ]}
          />
        </section>
      </div>
    </MainLayout>
  );
}
