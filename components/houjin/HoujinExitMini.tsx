'use client';

import { ArrowRight, Check, Clock, X } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';
import { trackEvent } from '@/lib/trackEvent';
import { HOUJIN_PARTNERS, type HoujinPartnerKey } from '@/lib/houjin/partners';

/**
 * 結論のすぐ下に置く小さな申込先の箱（2026-11-30）。
 * 下の HoujinExit と同じ申込先・同じリンク。訪問者の半分ほどが下の箱まで読まないため、最初の画面にも置く。
 * 合う会社・合わない会社を上下に並べ、押す理由（公式の事実）と、押さないほうがよい人を同時に示す。
 * 記録は position="top"。
 */
/** compare：そのページの銀行の公式の開設までの日数（例 { bank: '三菱UFJ銀行', days: '開設まで1か月〜1か月半（ウェブの申込）' }）。並べて見せる */
export default function HoujinExitMini({ lpId, partner, compare }: { lpId: string; partner: HoujinPartnerKey; compare?: { bank: string; days: string } }) {
  const p = HOUJIN_PARTNERS[partner];
  if (!p.href || !p.mini) return null;
  const m = p.mini;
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
    <div className="relative -mt-8 flex flex-col gap-3 rounded-2xl border border-orange-200 bg-orange-50/60 px-4 py-4">
      <div className="flex flex-col gap-0.5">
        <p className="text-[15px] font-black leading-snug text-slate-900">{m.title}</p>
        <p className="text-[12px] text-slate-600">{m.sub}</p>
      </div>
      <div className="flex flex-col gap-1 rounded-xl bg-white px-3 py-2.5 ring-1 ring-orange-200">
        {compare && (
          <p className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-500">
            <Clock size={15} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span><span className="font-bold">{compare.bank}：</span>{compare.days}</span>
          </p>
        )}
        <p className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-900">
          <Clock size={15} className="mt-0.5 shrink-0 text-orange-600" aria-hidden="true" />
          <span><span className="font-bold">{p.name}：</span>{m.speed}</span>
        </p>
        <p className="pl-[23px] text-[11px] leading-relaxed text-slate-500">{m.speedNote}</p>
      </div>
      <ul className="flex flex-wrap gap-1.5" aria-label={`${p.name}の特徴`}>
        {m.chips.map((c) => (
          <li key={c} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-orange-700 ring-1 ring-orange-200">{c}</li>
        ))}
      </ul>
      <div className="flex flex-col gap-1.5 text-[13px] leading-relaxed">
        <p className="flex items-start gap-2 text-slate-800">
          <Check size={17} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
          <span><span className="font-bold">合う：</span>{m.fit}</span>
        </p>
        <p className="flex items-start gap-2 text-slate-600">
          <X size={17} className="mt-0.5 shrink-0 text-rose-500" aria-hidden="true" />
          <span><span className="font-bold">合わない：</span>{m.unfit}</span>
        </p>
      </div>
      <a
        href={p.href}
        target="_blank"
        rel="sponsored noopener"
        onClick={onClick}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 text-[15px] font-bold text-white transition hover:bg-orange-700"
      >
        {p.cta} <ArrowRight size={18} aria-hidden="true" />
      </a>
      <p className="text-center text-[11px] text-slate-500">{p.name}のサイトに移動します（記載は{p.key === 'raksulBank' ? `${p.name}・GMOあおぞらネット銀行` : p.name}の公式の情報、{p.checkedAt} 確認）</p>
      {/* 表示計測（1×1の画像）。広告リンクと一緒に置く決まり。 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.beacon && <img src={p.beacon} width={1} height={1} alt="" className="absolute h-px w-px opacity-0" />}
    </div>
  );
}
