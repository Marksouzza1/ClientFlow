import { Plus } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { ButtonLink } from "@/components/ui/button";
import { customers } from "@/features/customers/mocks";
import { formatDate } from "@/lib/utils";

export default function CustomersPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Clientes"
          description="Lista inicial de clientes para evoluir com filtros e integracao com API."
          action={
            <ButtonLink href="/customers/new">
              <Plus className="size-4" aria-hidden="true" />
              Adicionar
            </ButtonLink>
          }
        />

        <DataTable
          data={customers}
          columns={[
            { header: "Cliente", accessor: "name" },
            { header: "Email", accessor: "email" },
            { header: "Telefone", accessor: "phone" },
            { header: "Documento", accessor: "document" },
            { header: "Cidade", accessor: "city" },
            {
              header: "Criado em",
              accessor: (customer) => formatDate(customer.createdAt),
            },
          ]}
        />
      </div>
    </MainLayout>
  );
}
