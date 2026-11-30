import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** 申込先の箱の下に置く、関係するページへのつなぎ（2026-11-30）。 */
export default function HoujinLinks({ items }: { items: { href: string; title: string; sub: string }[] }) {
  return (
    <div className="grid gap-2">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200 hover:ring-slate-300">
          <span className="flex flex-1 flex-col"><span className="text-[14px] font-black text-slate-900">{it.title}</span><span className="text-[12px] text-slate-600">{it.sub}</span></span>
          <ArrowRight size={18} className="shrink-0 text-sky-700" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
