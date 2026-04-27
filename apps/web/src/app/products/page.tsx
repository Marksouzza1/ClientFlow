import { MainLayout } from "@/components/layout/main-layout";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { products } from "@/features/products/mocks";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function ProductsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Produtos e servicos"
          description="Catalogo inicial para organizar ofertas que poderao entrar nas vendas."
        />

        <DataTable
          data={products}
          columns={[
            { header: "Nome", accessor: "name" },
            { header: "Descricao", accessor: "description" },
            {
              header: "Preco",
              accessor: (product) => formatCurrency(product.price),
            },
            {
              header: "Status",
              accessor: (product) => (
                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    product.active
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {product.active ? "Ativo" : "Inativo"}
                </span>
              ),
            },
            {
              header: "Criado em",
              accessor: (product) => formatDate(product.createdAt),
            },
          ]}
        />
      </div>
    </MainLayout>
  );
}
