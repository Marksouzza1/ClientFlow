"use client";

import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";

const mobileNav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/customers", label: "Clientes" },
  { href: "/products", label: "Produtos" },
  { href: "/sales", label: "Vendas" },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-background px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-lg bg-slate-200 text-lg font-bold text-primary">
              SF
            </div>
            <div>
              <p className="font-bold text-slate-950">Ola, Fulano</p>
              <Link href="/login" className="text-sm font-semibold text-muted">
                Sair
              </Link>
            </div>
          </div>
          <button
            className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-white text-slate-700 lg:hidden"
            type="button"
            aria-label="Abrir menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>

        <label className="relative hidden w-full max-w-sm lg:block">
          <Search className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-slate-300" />
          <span className="sr-only">Buscar</span>
          <input
            className="h-11 w-full rounded-md border border-border bg-white px-4 pr-10 text-sm outline-none transition focus:border-primary"
            placeholder="Buscar no CRM..."
            type="search"
          />
        </label>
      </div>

      <nav className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden">
        {mobileNav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md border px-3 py-2 text-center text-sm font-semibold ${
                active
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-slate-700"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
