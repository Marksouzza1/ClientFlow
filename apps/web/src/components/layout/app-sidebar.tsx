"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Boxes, HandCoins, LayoutDashboard, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Clientes", icon: Users },
  { href: "/products", label: "Produtos/Servicos", icon: Boxes },
  { href: "/sales", label: "Vendas", icon: HandCoins },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-64 shrink-0 bg-primary text-white lg:fixed lg:inset-y-0 lg:flex lg:flex-col">
      <Link href="/dashboard" className="flex h-24 items-center gap-3 px-7">
        <span className="flex size-9 items-center justify-center rounded-md bg-white/12">
          <BarChart3 className="size-5" aria-hidden="true" />
        </span>
        <span className="text-2xl font-bold">SalesFlow</span>
      </Link>

      <nav className="mt-20 flex flex-col gap-3 px-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-12 items-center gap-3 rounded-md border border-white/10 px-4 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10",
                isActive && "border-transparent bg-[#123b84] text-white",
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
