import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export function AdminTitle({ title, desc, children }: { title: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">{title}</h1>
        {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

/** ?saved=1 / ?error=... 결과 메시지 */
export function Flash({ saved, error }: { saved?: string; error?: string }) {
  if (error) {
    return (
      <p role="alert" className="mb-5 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
      </p>
    );
  }
  if (saved) {
    return (
      <p role="status" className="mb-5 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
        <CheckCircle2 className="h-4 w-4" /> 저장되었습니다.
      </p>
    );
  }
  return null;
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card mb-6 p-5 md:p-6">
      <h2 className="mb-4 border-b border-slate-100 pb-3 text-base font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

export const adminPage = 'mx-auto w-full max-w-6xl px-4 py-8';
