'use client';

import { ArrowRight } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';
import { trackEvent } from '@/lib/trackEvent';
import { HOUJIN_PARTNERS, type HoujinPartnerKey } from '@/lib/houjin/partners';

/**
 * 結論のすぐ下に置く小さな申込先の箱（2026-11-30）。
 * 下の HoujinExit と同じ申込先・同じリンク。訪問者の半分ほどが下の箱まで読まないため、最初の画面にも置く。
 * 記録は position="top"。
 */
export default function HoujinExitMini({
  lpId, partner, lead, note,
}: { lpId: string; partner: HoujinPartnerKey; lead: string; note: string }) {
  const p = HOUJIN_PARTNERS[partner];
  if (!p.href) return null;
  const position = 'top';
  const onClick = () => {
    sendGAEvent('event', 'affiliate_click', { lp_name: lpId, position, program_name: p.name });
    void trackEvent({
      lp_id: lpId,
      event_name: 'partner_click',
      cta_id: `${p.key}-${position}`,
      partner_category: 'houjin',
      source_section: position,
      metadata: { partner: p.key, position, reward: p.reward, asp: p.asp },
    });
  };
  return (
    <div className="relative -mt-8 flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-orange-50/60 px-4 py-3.5">
      <p className="text-[12px] font-bold text-orange-700">{lead}</p>
      <p className="text-[12px] leading-relaxed text-slate-600">{note}</p>
      <a
        href={p.href}
        target="_blank"
        rel="sponsored noopener"
        onClick={onClick}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 text-[15px] font-bold text-white transition hover:bg-orange-700"
      >
        {p.cta} <ArrowRight size={18} aria-hidden="true" />
      </a>
      {/* 表示計測（1×1の画像）。広告リンクと一緒に置く決まり。 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.beacon && <img src={p.beacon} width={1} height={1} alt="" className="absolute h-px w-px opacity-0" />}
    </div>
  );
}
