import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { MainLayout } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { customers } from "@/features/customers/mocks";
import { products } from "@/features/products/mocks";

export default function NewSalePage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Nova venda"
          description="Tela visual para preparar o cadastro de vendas quando a API existir."
          action={
            <Link
              href="/sales"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Voltar
            </Link>
          }
        />

        <form className="rounded-lg border border-border bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Cliente</span>
              <select className="h-11 w-full rounded-md border border-border bg-white px-3 outline-none transition focus:border-primary">
                {customers.map((customer) => (
                  <option key={customer.id}>{customer.name}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Produto ou servico</span>
              <select className="h-11 w-full rounded-md border border-border bg-white px-3 outline-none transition focus:border-primary">
                {products.map((product) => (
                  <option key={product.id}>{product.name}</option>
                ))}
              </select>
            </label>
            <Field label="Valor total" name="total" type="number" />
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Status</span>
              <select className="h-11 w-full rounded-md border border-border bg-white px-3 outline-none transition focus:border-primary">
                <option>Pendente</option>
                <option>Pago</option>
                <option>Cancelado</option>
              </select>
            </label>
          </div>
          <div className="mt-6 flex justify-end">
            <Button type="button">Salvar venda</Button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="space-y-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <input
        className="h-11 w-full rounded-md border border-border bg-white px-3 outline-none transition focus:border-primary"
        name={name}
        type={type}
      />
    </label>
  );
}
