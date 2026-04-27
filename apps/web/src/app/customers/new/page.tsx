import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { MainLayout } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export default function NewCustomerPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Adicionar cliente"
          description="Formulario visual preparado para futura persistencia via API."
          action={
            <Link
              href="/customers"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Voltar
            </Link>
          }
        />

        <form className="rounded-lg border border-border bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Nome" name="name" />
            <Field label="Email" name="email" type="email" />
            <Field label="Documento" name="document" />
            <Field label="Telefone" name="phone" />
            <Field label="Cidade" name="city" />
          </div>
          <div className="mt-6 flex justify-end">
            <Button type="button">Salvar</Button>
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
