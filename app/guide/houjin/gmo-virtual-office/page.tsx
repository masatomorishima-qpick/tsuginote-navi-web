import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, CalendarDays, Home, Landmark, Mail, MapPin, MessageCircle, TrendingUp } from 'lucide-react';
import LpHeader from '@/components/lp/LpHeader';
import LpFooter from '@/components/lp/LpFooter';
import LpViewTracker from '@/components/lp/LpViewTracker';
import { KakiteLine, KakiteNote, KAKITE_LD } from '@/components/houjin/Kakite';
import HoujinExit from '@/components/houjin/HoujinExit';
import HoujinLinks from '@/components/houjin/HoujinLinks';
import { SITE_URL, SITE_NAME, ogImageUrl } from '@/components/loan/LoanArticle';
import { HOUJIN_PARTNERS } from '@/lib/houjin/partners';

/**
 * GMOバーチャルオフィス（運営 GMOオフィスサポート株式会社）を使っている記録（2026-12-12 作成）。
 * N1（docs/houjin-plan.md「N1」「人から考え直す」）：会社員のまま1人の会社を作った人。自宅を会社の住所にしたくなく、
 *   何社か比べて安さで選ぶ。お金を払って比べて選ぶのはバーチャルオフィスだけ（オーナーの回答 12/12）。
 * 受ける言葉（キーワードプランナー 12/12）：GMOオフィスサポート 評判 110（競り合い 低）。GMOオフィスサポート 4,400（社名）。
 * 上位（12/12）：口コミが1件の比較サイト・口コミのまとめ・バーチャルオフィスの紹介ブログ・GMO のグループのページ。実際に使っている会社員の記録はない。
 * 体験は houjin-plan.md「実体験の事実」（オーナー 12/12）。料金は GMOバーチャルオフィス・DMMバーチャルオフィスの公式の記載だけ（12/12 確認）。
 * 出口：GMOバーチャルオフィス（HOUJIN_PARTNERS.gmoOffice。12/12 提携申請中。href が空のあいだは箱も広告の表示も出ない）。
 */
const LP_ID = 'guide-houjin-gmo-virtual-office';
const PATH = '/guide/houjin/gmo-virtual-office';
const CHECKED = '2026/12/12';
const TITLE = 'GMOバーチャルオフィスの評判（運営 GMOオフィスサポート）｜会社員の1人会社で使う記録と2027年1月の値上げ';
const DESCRIPTION = 'GMOバーチャルオフィス（運営 GMOオフィスサポート株式会社）を、会社員を続けながら作った合同会社の本店に使っている記録。DMM と比べて安さで選んだ理由、書留の転送と窓口での受け取り、ネット銀行の審査での住所の扱い。公式のお知らせでは、月1転送プランの月額は2027年1月20日に1,650円から2,530円に変わる。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  gmoPrice: { name: 'GMOバーチャルオフィス「バーチャルオフィスの料金プラン」', url: 'https://www.gmo-office.com/price/' },
  gmoRevision: { name: 'GMOバーチャルオフィス「サービス料金改定のお知らせ」', url: 'https://www.gmo-office.com/news/price-revision/' },
  dmmPrice: { name: 'DMMバーチャルオフィス「料金プラン」', url: 'https://virtualoffice.dmm.com/price' },
} as const;
type K = keyof typeof S;

/** GMOバーチャルオフィスの月額（税込、12/12 確認） */
const RYOKIN = [
  { plan: '転送なし', now: '660円', after: '990円', touki: false },
  { plan: '月1転送', now: '1,650円', after: '2,530円', touki: true, mine: true },
  { plan: '隔週転送', now: '2,200円', after: '2,750円', touki: true },
  { plan: '週1転送', now: '2,750円', after: '2,970円', touki: true },
] as const;

/** 使ってみて（オーナーの記録と公式の記載） */
const TSUKAU = [
  { icon: Mail, h: '書留は定期を待たずに転送', s: '簡易書留は、月1回の定期の転送を待たずに送ってくれた', src: '公式：書留・速達は定期とは別に、翌営業日に転送' },
  { icon: MapPin, h: '急ぎの郵便は窓口で受け取れる', s: '急ぐ郵便は、渋谷のオフィスの窓口で受け取れる', src: '公式：対応するオフィスの窓口で受け取りは無料。受け取る場所は契約したオフィスと違うことがある。札幌・名古屋は対象外。転送なしのプランは受け取れない' },
  { icon: MessageCircle, h: '問い合わせの対応がスムーズ', s: '', src: '' },
] as const;

const FAQS = [
  { q: 'GMOバーチャルオフィスの住所で法人登記はできますか？', a: '公式の料金表では、転送ありの3つのプラン（月1・隔週・週1）は法人登記ができ、転送なしのプランはできません。私たちは月1転送プランの住所で合同会社を登記しました。' },
  { q: 'GMOバーチャルオフィスはいつ値上げしますか？', a: '公式のお知らせでは、2027年1月20日に月額が変わります。月1転送プランは1,650円から2,530円、転送なしは660円から990円、隔週は2,200円から2,750円、週1は2,750円から2,970円です（税込）。今の利用者にいつから新しい月額がかかるかは、お知らせには書かれていません。郵便物の定期転送の料金は2026年9月16日から、150g以下で1回330円などになっています。' },
  { q: 'DMMバーチャルオフィスとどちらが安いですか？', a: '法人登記ができるいちばん安いプランの月額で比べると、値上げの前は GMO の月1転送プラン（月1,650円）のほうが安いです。DMM のベーシックプランは、年間契約・一括前払いで月2,530円からで、転送は週1回です。GMO は2027年1月20日から、月1転送が月2,530円、週1転送が月2,970円になり、定期転送の料金（150g以下で1回330円など）が別にかかります。GMO も初年度は前払い（通常は9か月分）なので、払い方と転送の回数をそろえて比べてください。' },
  { q: 'バーチャルオフィスの住所で法人口座は作れましたか？', a: 'ネット銀行3つに申し込み、PayPay銀行の審査に設立から19日後に通りました。GMOあおぞらネット銀行とドコモSMTBネット銀行は見合わせで、理由は知らされていません。どの申込でも、バーチャルオフィスの住所について聞かれたことはありません。PayPay銀行では、会社の住所に自宅を入れてしまい、登記と違うため手続きが止まりました。会社の住所は登記どおりに入れてください。' },
];

const SECTION = 'flex flex-col gap-5';
const H2 = 'text-[22px] font-black leading-snug text-slate-900';
const SRC = 'text-[11px] leading-relaxed text-slate-500';
const A = 'underline underline-offset-2';

function src(keys: readonly K[]) {
  return keys.map((k, i) => (
    <span key={k}>{i > 0 && '・'}<a href={S[k].url} target="_blank" rel="noopener noreferrer" className={A}>{S[k].name}</a></span>
  ));
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: 'GMOバーチャルオフィス' }, datePublished: '2026-12-12T15:00:00+09:00', dateModified: '2026-12-12T15:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: 'GMOバーチャルオフィスの評判', item: `${SITE_URL}${PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

export default function Page() {
  const hasExit = !!HOUJIN_PARTNERS.gmoOffice.href;
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LpHeader />
      <LpViewTracker lpId={LP_ID} version="v2-2026-12-12" />
      <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col gap-14 px-4 pt-4 pb-16">
        {hasExit && (
          <p className="-mb-10 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500">
            <span className="rounded border border-slate-300 px-1.5 tracking-widest">PR</span>
            <span>当サイトは紹介料を受け取っています</span>
            <Link href="/policy" className="text-sky-800 underline underline-offset-2">中立性ポリシー</Link>
          </p>
        )}
        <nav aria-label="現在の位置" className="-mb-10 text-[12px] text-slate-500">
          <Link href="/" className={A}>ホーム</Link><span className="mx-1.5">/</span>
          <Link href="/guide/houjin" className={A}>法人成り</Link><span className="mx-1.5">/</span>
          <span>GMOバーチャルオフィスの評判</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">会社員を続けながら作った合同会社の本店に使っている記録</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">GMOバーチャル<br />オフィスの評判<br /><span className="text-[19px] text-orange-600">運営 GMOオフィスサポート<br />使っている記録と値上げ</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '1,650円', s: '月1転送の今の月額（転送料は別）' },
              { big: '2,530円', s: '2027年1月20日から（公式のお知らせ）' },
              { big: '翌営業日', s: '書留は定期を待たずに転送' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[18px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            自宅を会社の住所にしたくなかったので、DMMバーチャルオフィスと比べて月額が安かった GMO の月1転送プランを選びました。簡易書留を定期の転送を待たずに送ってくれる点と、急ぎの郵便を窓口で受け取れる点が良かったです。ただし公式のお知らせでは、2027年1月20日に月額が1,650円から2,530円に変わります。
          </p>
        </section>

        <section className={SECTION} aria-labelledby="riyuu">
          <h2 id="riyuu" className={H2}>GMOバーチャルオフィスを選んだ理由</h2>
          <div className="grid gap-2">
            {[
              { icon: Home, h: '自宅を会社の住所にしたくなかった', s: '自宅を本店にすると面倒なことが多いと思い、分けたかった' },
              { icon: Building2, h: '安く住所が持てる', s: '月1転送プランで、法人登記ができる住所が持てる' },
              { icon: TrendingUp, h: 'DMM より月額が安かった', s: '比べたのは DMMバーチャルオフィス。契約したときの料金で、GMO のほうが安かった' },
            ].map((k) => (
              <div key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <k.icon size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <p className={SRC}>運営会社（BlueAdventures合同会社、2026年10月28日設立）の記録。</p>
        </section>

        <section className={SECTION} aria-labelledby="ryokin">
          <h2 id="ryokin" className={H2}>GMOバーチャルオフィスの料金と値上げ</h2>
          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-slate-50 text-[12px] text-slate-500">
                  <th className="px-3 py-2 text-left font-bold">プラン</th>
                  <th className="px-2 py-2 text-right font-bold">今の月額</th>
                  <th className="px-3 py-2 text-right font-bold">2027年1月20日から</th>
                </tr>
              </thead>
              <tbody>
                {RYOKIN.map((r) => (
                  <tr key={r.plan} className={`border-t border-slate-100 ${'mine' in r ? 'bg-orange-50' : ''}`}>
                    <td className="px-3 py-2.5 font-bold text-slate-900">{r.plan}{'mine' in r && <span className="ml-1.5 rounded-full bg-orange-600 px-1.5 py-0.5 text-[10px] text-white">使用中</span>}<span className="block text-[11px] font-normal text-slate-500">{r.touki ? '法人登記できる' : '登記も郵便の受け取りもできない'}</span></td>
                    <td className="px-2 py-2.5 text-right text-slate-700">{r.now}</td>
                    <td className="px-3 py-2.5 text-right font-black text-orange-600">{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="flex flex-col gap-1.5 text-[13px] leading-relaxed text-slate-700">
            <li>・入会金と保証金は0円</li>
            <li>・申し込んだ月から12か月の契約。通常は、初年度の基本料金のうち3か月分が新規の値引きになり、残りの9か月分を前払いする。月の途中に申し込んでも日割りにはならない</li>
            <li>・2026年12月25日までは、初年度の基本料金が6か月無料になるキャンペーン中（料金ページの案内）。キャンペーン中に前払いする額は、申込画面で確かめてください</li>
            <li>・郵便物の転送は別に料金がかかる（定期転送は2026年9月16日から150g以下で1回330円など。臨時転送は1回660円）</li>
            <li>・今の利用者にいつから新しい月額がかかるかは、お知らせには書かれていない</li>
            <li>・DMMバーチャルオフィスで法人登記ができるいちばん安いプランは、ベーシックプランの年間契約（一括前払い）で月2,530円から。転送は週1回</li>
          </ul>
          <p className={SRC}>出典：{src(['gmoPrice', 'gmoRevision', 'dmmPrice'])}（{CHECKED} 確認、税込）</p>
        </section>

        <section className={SECTION} aria-labelledby="tsukau">
          <h2 id="tsukau" className={H2}>使ってみて良かったこと</h2>
          <div className="grid gap-2">
            {TSUKAU.map((k) => (
              <div key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <k.icon size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span>{k.s && <span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span>}{k.src && <span className="text-[11px] leading-relaxed text-slate-500">{k.src}</span>}</span>
              </div>
            ))}
          </div>
          <p className={SRC}>出典：{src(['gmoPrice'])}（{CHECKED} 確認）・運営会社の記録</p>
        </section>

        <section className={SECTION} aria-labelledby="ginko">
          <h2 id="ginko" className={H2}>バーチャルオフィスの住所と法人口座</h2>
          <div className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <Landmark size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
            <span className="flex flex-col gap-1.5 text-[13px] leading-relaxed text-slate-700">
              <span>ネット銀行3つに申し込みました。どの銀行でも、バーチャルオフィスの住所について聞かれることはありませんでした。</span>
              <span>GMOあおぞらネット銀行とドコモSMTBネット銀行は見合わせで、理由は知らされていません。住所が理由かどうかは分かりません。</span>
              <span>通ったのは PayPay銀行で、設立から19日後です。会社の住所に自宅を入れてしまい、登記と違うため一度止まりました。会社の住所は、登記どおりバーチャルオフィスの住所を入れます。</span>
            </span>
          </div>
          <Link href="/guide/houjin/paypay-houjin-kouza" className="flex items-center gap-1 text-[13px] font-bold text-sky-800 underline underline-offset-2">PayPay銀行の法人口座の記録<ArrowRight size={14} aria-hidden="true" /></Link>
          <p className={SRC}>運営会社の2026年11月の記録。</p>
        </section>

        <section className={SECTION} aria-labelledby="mae">
          <h2 id="mae" className={H2}>申し込む前に確かめる4つ</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: Building2, h: '登記できるプランか', s: '転送ありの3つだけ。転送なしは登記も受け取りもできない' },
              { icon: CalendarDays, h: '12か月の契約', s: '通常は初年度に9か月分を前払い。12月25日まではキャンペーンあり' },
              { icon: TrendingUp, h: '値上げのあとで比べる', s: '2027年1月20日から、月1転送は2,530円' },
              { icon: Mail, h: '転送の料金は別', s: '定期転送は150g以下で1回330円など。臨時転送は1回660円' },
            ].map((k) => (
              <div key={k.h} className="flex flex-col gap-1.5 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <k.icon size={20} className="text-sky-700" aria-hidden="true" />
                <span className="text-[14px] font-black leading-snug text-slate-900">{k.h}</span>
                <span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span>
              </div>
            ))}
          </div>
          <p className={SRC}>出典：{src(['gmoPrice', 'gmoRevision'])}（{CHECKED} 確認）</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="moshikomi">
            <h2 id="moshikomi" className={H2}>GMOバーチャルオフィスの申込</h2>
            <HoujinExit
              lpId={LP_ID} partner="gmoOffice" position="moshikomi" lead="私たちが本店に使っているバーチャルオフィス"
              note="値上げのあとの月額と、転送の料金（150g以下で1回330円など）を確かめてから選んでください。"
            />
            <p className={SRC}>出典：{src(['gmoPrice', 'gmoRevision'])}（{CHECKED} 確認）</p>
          </section>
        )}

        <section className="flex flex-col gap-2" aria-labelledby="faq">
          <h2 id="faq" className={`${H2} mb-2`}>よくある質問</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white px-4 py-4 ring-1 ring-slate-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-bold text-slate-900">
                {f.q}
                <span aria-hidden="true" className="text-xl text-slate-400 transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-[14px] leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
          <p className={`${SRC} mt-1`}>出典：{src(['gmoPrice', 'gmoRevision', 'dmmPrice'])}（{CHECKED} 確認）・運営会社の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/kouza-virtual-office', title: '法人口座はバーチャルオフィスでも作れる？', sub: '3行に申し込み通ったのは1行の実例と、郵便・書類の注意' },
          { href: '/guide/houjin/paypay-houjin-kouza', title: 'PayPay銀行の法人口座開設と審査', sub: 'バーチャルオフィスの合同会社で通った実例' },
          { href: '/guide/houjin/fukugyou-houjinka', title: '副業の法人化', sub: 'サラリーマンのまま合同会社を設立した記録と日数' },
          { href: '/guide/houjin/goudou-setsuritsu-jibunde', title: '合同会社を自分で設立する流れと費用', sub: '会社員が1人で電子申請した実例' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="GMOバーチャルオフィス・DMMバーチャルオフィスの公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          料金は GMOバーチャルオフィス・DMMバーチャルオフィスの公式の記載（{CHECKED} 確認、税込）をもとにしています。使ってみた内容は運営会社（BlueAdventures合同会社）の記録です。最終更新：2026年12月12日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
