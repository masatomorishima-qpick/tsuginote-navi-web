import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, Bot, Coins, FileText, Info, Landmark, PenLine, Send, Wallet } from 'lucide-react';
import LpHeader from '@/components/lp/LpHeader';
import LpFooter from '@/components/lp/LpFooter';
import LpViewTracker from '@/components/lp/LpViewTracker';
import { KakiteLine, KakiteNote, KAKITE_LD } from '@/components/houjin/Kakite';
import HoujinExit from '@/components/houjin/HoujinExit';
import HoujinLinks from '@/components/houjin/HoujinLinks';
import HoujinPartnerSrc from '@/components/houjin/HoujinPartnerSrc';
import { SITE_URL, SITE_NAME, ogImageUrl } from '@/components/loan/LoanArticle';
import { HOUJIN_PARTNERS, BANK_EXIT } from '@/lib/houjin/partners';

/**
 * 合同会社を自分で設立する流れと費用（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら1人の会社を作る人。専門家に頼まず、会社設立のサービスと AI で自分で登記する。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 確認）：合同会社 設立 自分で 140（前年比 +56%）。
 * 上位（12/9）：freee・弥生・マネーフォワード・法務省・J-Net21・自分で登記するサービス・みずほ銀行のコラム・費用の解説。
 *   上位は流れと書類の説明が中心で、会社員が1人で電子申請してつまずいた所と、設立の直後に口座で日数がかかることを書いたものがない。
 * 体験は houjin-plan.md「実体験の事実」だけ（設立日・資本金・本店・登記の進め方・旧字体のエラー・口座）。手続きと費用は法務省・国税庁の記載だけ（12/9 確認）。
 * 出口：銀行の口座（BANK_EXIT。設立の次に要るもの）。
 */
const LP_ID = 'guide-houjin-setsuritsu-jibunde';
const PATH = '/guide/houjin/goudou-setsuritsu-jibunde';
const CHECKED = '2026/12/09';
const TITLE = '合同会社を自分で設立する流れと費用｜会社員が1人で電子申請した実例とつまずいた所';
const DESCRIPTION = '合同会社を自分で設立する流れは、定款の作成・出資の払込み・登記の申請の3つ。定款に公証人の認証は要らず、登録免許税は資本金の0.7%（最低6万円）。会社員を続けながら会社設立サービスと AI で電子申請し、旧字体のエラーと口座の審査でつまずいた実例も。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  moj: { name: '法務省「合同会社の設立手続について」', url: 'https://www.moj.go.jp/MINJI/minji06_00141.html' },
  mojInkan: { name: '法務省「商業登記規則が改正され，オンライン申請がより便利になりました（令和３年２月１５日から）」', url: 'https://www.moj.go.jp/MINJI/minji06_00070.html' },
  nta: { name: '国税庁「No.7141 印紙税額の一覧表（その2）」', url: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/inshi/7141.htm' },
} as const;
type K = keyof typeof S;

/** 流れ（法務省「合同会社の設立手続について」） */
const NAGARE = [
  { icon: PenLine, h: '定款を作る', s: '出資して社員（会社の持ち主）になる人が作り、全員が署名か記名押印する。合同会社の定款は、公証人の認証が要らない' },
  { icon: Wallet, h: '出資する', s: '登記の時までに、出資する金銭の全額を払い込む' },
  { icon: Send, h: '登記を申請する', s: '書面（持参か郵送）か、オンライン（電子申請）で。本店の所在地を管轄する登記所（法務局）へ' },
] as const;

/** 私たちの記録（houjin-plan.md「実体験の事実」） */
const JITSUREI = [
  { icon: Bot, h: '会社設立サービスの案内と AI で進めた', s: 'マネーフォワード クラウド会社設立の案内に沿って自分で登記した。分からない所は AI に聞いた' },
  { icon: AlertTriangle, h: '電子申請で旧字体がエラーになった', s: '代表者の印鑑証明書の住所にある「塚」が旧字体で、入力できなかった。法務局には紙での申請を勧められ、会社設立サービスには「行政に確かめて」と言われた。普通の「塚」で出し直し、登記が完了した' },
  { icon: Landmark, h: '設立のあと、口座で19日かかった', s: '3つの銀行に申し込み、2つ落ちた。審査に通ったのは設立から19日後（PayPay銀行）' },
] as const;

const FAQS = [
  { q: '合同会社は自分で設立できますか？', a: 'できます。法務省は、合同会社の設立の流れを、定款の作成、出資の払込み、設立の登記の申請として案内しています。登記の申請は書面（持参か郵送）か、オンラインでできます。私たちは会社設立のサービスの案内に沿って、自分で電子申請しました。' },
  { q: '合同会社を自分で設立する費用はいくらですか？', a: '登録免許税は、法務省の案内では資本金の額の1000分の7で、6万円に満たないときは6万円です。資本金50万円の私たちの会社は、計算すると3,500円なので6万円になりました。合同会社の定款は公証人の認証が要りません。紙で作った定款の原本には、国税庁の一覧で収入印紙4万円がかかります。会社設立サービスの利用料や書類の取り寄せ代は別です。' },
  { q: '会社の印鑑は作らないといけませんか？', a: 'オンライン（電子申請）で登記を申請するなら、登記所に印鑑を出さなくても設立できます（法務省の案内では、2021年2月15日から任意）。書面で申請するなら、印鑑を出す必要があります。設立のあと、証券会社の法人口座などで会社の実印と印鑑証明書を求められることがあります。' },
  { q: '会社員を続けながら合同会社を作れますか？', a: '私たちの代表は会社員を続けながら合同会社を作り、役員報酬は0円で始めました。勤め先の就業規則（副業の決まり）は会社ごとに違うので、先に確かめてください。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '合同会社の設立' }, datePublished: '2026-12-09T12:00:00+09:00', dateModified: '2026-12-09T12:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: '合同会社を自分で設立', item: `${SITE_URL}${PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

export default function Page() {
  const hasExit = !!HOUJIN_PARTNERS[BANK_EXIT].href;
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LpHeader />
      <LpViewTracker lpId={LP_ID} version="v1-2026-12-09" />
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
          <span>合同会社を自分で設立</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">法務省の案内と、2026年10月に設立した記録</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">合同会社を<br />自分で設立する<br />流れと費用<br /><span className="text-[19px] text-orange-600">会社員が1人で電子申請した実例</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '6万円', s: '資本金50万円の登録免許税' },
              { big: '認証不要', s: '合同会社の定款は公証人の認証が要らない' },
              { big: '19日', s: '設立から口座の審査に通るまで' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            合同会社は自分で設立できます。流れは、定款を作る、出資を払い込む、登記を申請する、の3つです。定款は公証人の認証が要らず、登録免許税は資本金の0.7%（最低6万円）です。私たちは会社員を続けながら、会社設立のサービスの案内と AI を頼りに電子申請しました。つまずいたのは、印鑑証明書の住所の旧字体と、設立のあとの口座の審査（3つ申し込み2つ落ちた）でした。
          </p>
        </section>

        <section className={SECTION} aria-labelledby="nagare">
          <h2 id="nagare" className={H2}>設立の流れ</h2>
          <ol className="grid gap-2">
            {NAGARE.map((k, i) => (
              <li key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-black text-white">{i + 1}</span>
                <span className="flex flex-col gap-0.5"><span className="flex items-center gap-1.5 text-[14px] font-black text-slate-900"><k.icon size={16} className="text-sky-700" aria-hidden="true" />{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </li>
            ))}
          </ol>
          <p className={SRC}>出典：{src(['moj'])}（{CHECKED} 確認）</p>
        </section>

        <section className={SECTION} aria-labelledby="hiyou">
          <h2 id="hiyou" className={H2}>設立にかかる費用</h2>
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <span className="flex items-center gap-2 text-[15px] font-black text-slate-900"><Coins size={18} className="text-orange-600" aria-hidden="true" />登録免許税</span>
            <p className="text-[14px] leading-relaxed text-slate-800">法務省の案内では、資本金の額 × 1000分の7。6万円に満たないときは6万円。資本金が857万円以下なら、一律6万円です。</p>
            <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 rounded-xl bg-slate-50 p-3 text-[13px]">
              <dt className="text-slate-600">資本金50万円（私たちの会社）</dt><dd className="font-black text-slate-900">6万円</dd>
              <dt className="text-slate-600">計算すると</dt><dd className="text-slate-700">3,500円 → 最低額の6万円</dd>
            </dl>
            <p className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-700"><FileText size={16} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />合同会社の定款は、公証人の認証が要りません。紙で作った定款の原本には、収入印紙4万円がかかります。</p>
          </div>
          <p className={SRC}>出典：{src(['moj', 'nta'])}（{CHECKED} 確認）。会社設立サービスの利用料など、ほかの費用はサービスごとに違います。</p>
        </section>

        <section className={SECTION} aria-labelledby="jitsurei">
          <h2 id="jitsurei" className={H2}>私たちの設立の記録</h2>
          <p className="text-[13px] leading-relaxed text-slate-600">2026年10月28日設立、資本金50万円、本店はバーチャルオフィス。代表は会社員を続けながら、役員報酬0円で始めました。</p>
          <div className="grid gap-2">
            {JITSUREI.map((k) => (
              <div key={k.h} className={`flex items-start gap-3 rounded-2xl p-3.5 ring-1 ${k.icon === AlertTriangle ? 'bg-amber-50 ring-amber-200' : 'bg-white ring-slate-200'}`}>
                <k.icon size={20} className={`mt-0.5 shrink-0 ${k.icon === AlertTriangle ? 'text-amber-600' : 'text-sky-700'}`} aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            <Link href="/guide/houjin/kyuujitai-touki" className="flex items-center gap-1 text-[13px] font-bold text-sky-800 underline underline-offset-2">旧字体でエラーになったときの対処<ArrowRight size={14} aria-hidden="true" /></Link>
            <Link href="/guide/houjin/setsuritsu-go-yarukoto" className="flex items-center gap-1 text-[13px] font-bold text-sky-800 underline underline-offset-2">合同会社を作った後にやること（順番と日数）<ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <p className={SRC}>運営会社（BlueAdventures合同会社）の記録。</p>
        </section>

        <section className={SECTION} aria-labelledby="inkan">
          <h2 id="inkan" className={H2}>会社の印鑑</h2>
          <p className="flex items-start gap-2 text-[14px] leading-relaxed text-slate-700"><Info size={18} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" /><span>2021年2月15日から、登記をオンライン（電子申請）で申請する場合は、登記所への印鑑の提出が任意です。書面で申請する場合は、印鑑の提出が必要です。設立のあと、証券会社の法人口座などで会社の実印と印鑑証明書を求められることがあります（<Link href="/guide/houjin/shoken-houjin-kouza" className={A}>SBI証券・楽天証券の法人口座</Link>）。</span></p>
          <p className={SRC}>出典：{src(['mojInkan'])}（{CHECKED} 確認）</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="kouza">
            <h2 id="kouza" className={H2}>設立のあとの法人口座</h2>
            <p className="text-[14px] leading-relaxed text-slate-700">私たちは最初の銀行の結果を待ち、通らなかったあとで次の2つに申し込みました。最初の申込から結果まで3日かかり、その間は次へ進めていません。審査に通ったのは設立から19日後です。1つ目の結果を待たずに申し込めば、その待ち時間は短くできます。</p>
            <HoujinExit
              lpId={LP_ID} partner={BANK_EXIT} position="kouza" lead="同時に申し込む先の候補"
              note={BANK_EXIT === 'docomoBank' ? HOUJIN_PARTNERS.docomoBank.exitNote : '口座はGMOあおぞらネット銀行のラクスルバンク支店で、審査も同じ銀行が行います。私たちはGMOあおぞらネット銀行に直接申し込んで落ちました。そこで落ちたことがある会社は、同じ審査になると知ったうえで選んでください。'}
            />
            <HoujinPartnerSrc partner={BANK_EXIT} className={SRC} linkClassName={A} />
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
          <p className={`${SRC} mt-1`}>出典：{src(['moj', 'mojInkan', 'nta'])}（{CHECKED} 確認）・運営会社の2026年10〜11月の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/setsuritsu-go-yarukoto', title: '合同会社を作った後にやること', sub: '順番と日数' },
          { href: '/guide/houjin/affiliate-houjinka', title: 'アフィリエイト・ブログを法人化したら', sub: '名義変更と法人口座、印鑑の実例' },
          { href: '/guide/houjin/kouza-sokujitsu', title: '法人口座を即日・最短で作れる銀行', sub: '銀行ごとの公式の最短日数と条件' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="法務省・国税庁の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          手続きと費用は、法務省と国税庁の公式の記載（{CHECKED} 確認）をもとにしています。実例は運営会社（BlueAdventures合同会社）の2026年10〜11月の記録です。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
