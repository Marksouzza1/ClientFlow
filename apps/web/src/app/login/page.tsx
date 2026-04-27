import { BarChart3 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-primary">
      <section className="hidden w-[42%] flex-col justify-between p-10 text-white lg:flex">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-md bg-white/12">
            <BarChart3 className="size-5" aria-hidden="true" />
          </span>
          <span className="text-3xl font-bold">SalesFlow</span>
        </Link>

        <div className="max-w-md">
          <h1 className="text-4xl font-bold leading-tight">
            Controle clientes, produtos e vendas em um unico lugar.
          </h1>
          <p className="mt-4 text-base leading-7 text-white/78">
            Base visual pronta para receber autenticacao e integracao com API
            quando o backend for implementado.
          </p>
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center bg-background p-6">
        <div className="w-full max-w-md rounded-lg border border-border bg-white p-8 shadow-sm">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-3 text-primary">
              <BarChart3 className="size-7" aria-hidden="true" />
              <span className="text-2xl font-bold">SalesFlow</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-950">Entrar</h2>
          <p className="mt-2 text-sm text-muted">
            Acesso visual preparado. Autenticacao real sera adicionada depois.
          </p>

          <form className="mt-7 space-y-5">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Email</span>
              <input
                className="h-11 w-full rounded-md border border-border bg-white px-3 outline-none transition focus:border-primary"
                placeholder="seu@email.com"
                type="email"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Senha</span>
              <input
                className="h-11 w-full rounded-md border border-border bg-white px-3 outline-none transition focus:border-primary"
                placeholder="Sua senha"
                type="password"
              />
            </label>
            <Link
              href="/dashboard"
              className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white transition hover:bg-[#17377c]"
            >
              Entrar
            </Link>
          </form>
        </div>
      </section>
    </main>
  );
}
