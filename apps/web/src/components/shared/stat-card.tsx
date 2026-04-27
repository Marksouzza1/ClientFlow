import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string;
  helper?: string;
  icon?: ReactNode;
};

export function StatCard({ title, value, helper, icon }: StatCardProps) {
  return (
    <div className="rounded-lg border border-border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted">{title}</p>
          <strong className="mt-2 block text-2xl font-bold text-slate-950">
            {value}
          </strong>
        </div>
        {icon ? (
          <span className="flex size-10 items-center justify-center rounded-md bg-slate-100 text-primary">
            {icon}
          </span>
        ) : null}
      </div>
      {helper ? <p className="mt-3 text-sm text-muted">{helper}</p> : null}
    </div>
  );
}
