import { HOUJIN_PARTNERS, type HoujinPartnerKey } from '@/lib/houjin/partners';

/** 下の箱の出典（紹介先が sources を持つときだけ）。2026-12-08 */
export default function HoujinPartnerSrc({ partner, className, linkClassName }: { partner: HoujinPartnerKey; className: string; linkClassName?: string }) {
  const p = HOUJIN_PARTNERS[partner];
  if (!p.href || !p.sources?.length) return null;
  return (
    <p className={className}>
      出典：
      {p.sources.map((s, i) => (
        <span key={s.url}>
          {i > 0 && '・'}
          <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClassName ?? 'underline underline-offset-2'}>{s.name}</a>
        </span>
      ))}
    </p>
  );
}
