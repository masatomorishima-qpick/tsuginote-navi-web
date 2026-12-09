import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, BookOpen, Briefcase, CheckCircle2, ShieldCheck } from 'lucide-react';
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
 * 副業の法人化（会社員の記録）（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら副業を1人の会社にした人・しようとしている人。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 12時）：副業 法人化 140（競り合い 低、3か月 +57%）／
 *   マイクロ法人 サラリーマン 390（低、12/9 14時に追加）／会社員 法人設立 90／サラリーマン 法人化 70／副業 合同会社 70／マイクロ法人 会社員 30／合同会社 設立 副業 20（どれも低）。
 * 上位（12/9）：freee・マネーフォワード・創業手帳・専門家の解説。メリット・デメリットと手順の一般論が中心で、
 *   会社員が実際に設立してから口座・届出・名義変更まで、日付と日数で並べた記録がない。
 * 体験は houjin-plan.md「実体験の事実」だけ。就業規則は厚生労働省の記載だけ（12/9 確認）。
 * 出口：銀行の口座（BANK_EXIT。設立後にいちばん日数がかかったもの）。
 */
const LP_ID = 'guide-houjin-fukugyou-houjinka';
const PATH = '/guide/houjin/fukugyou-houjinka';
const CHECKED = '2026/12/09';
const TITLE = '副業の法人化｜サラリーマンのまま合同会社（マイクロ法人）を設立した記録と日数';
const DESCRIPTION = 'サラリーマンのまま副業を法人化し、代表1人だけの合同会社（いわゆるマイクロ法人）を作った記録。自分で電子申請して設立し、役員報酬0円・社会保険は本業のままで始めた。法人口座は3つの銀行に申し込んで1つ通り、設立から19日。つまずいたのは旧字体・住所の入力・会社の印鑑。会社員が法人設立する前に確かめる就業規則も。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  mhlw: { name: '厚生労働省「副業・兼業」', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000192188.html' },
  nenkin: { name: '日本年金機構「複数の事業所に雇用されるようになったときの手続き」', url: 'https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20131022.html' },
} as const;
type K = keyof typeof S;

/** 私たちの記録（houjin-plan.md「実体験の事実」）。day は設立からの日数 */
const KEIKA = [
  { date: '10/28', day: 0, h: '合同会社を設立', s: '会社設立サービスの案内に沿って、自分で電子申請。分からない所は AI に聞いた。印鑑証明書の住所の旧字体が入力できず、普通の字で出し直した', href: '/guide/houjin/goudou-setsuritsu-jibunde', bad: false },
  { date: '11/7', day: 10, h: '1つ目の銀行に申込・役員報酬0円に決める', s: 'GMOあおぞらネット銀行。社会保険は本業の会社のまま', href: '/guide/houjin/yakuin-housyu-zero-shakaihoken', bad: false },
  { date: '11/10', day: 13, h: '1つ目の銀行は審査に通らず', s: '理由の説明はなかった', href: '/guide/houjin/gmo-aozora-shinsa', bad: true },
  { date: '11/12', day: 15, h: '2つの銀行に申込', s: 'ドコモSMTBネット銀行と PayPay銀行。PayPay銀行は住所の入力が登記と違い、翌日に止まって申し込み直した', href: '/guide/houjin/docomo-smtb-shinsa', bad: false },
  { date: '11/16', day: 19, h: 'PayPay銀行の審査に通る', s: 'ドコモSMTBネット銀行は通らなかった', href: '/guide/houjin/paypay-houjin-kouza', bad: false },
  { date: '12/4', day: 37, h: '名義変更の手続きを始める', s: 'アフィリエイトの登録を、個人から会社の名義に変える', href: '', bad: false },
  { date: '12/8', day: 41, h: '名義変更で会社の印鑑を求められる', s: 'A8.net から会社の印鑑が必須と回答された。どの印鑑でよいかは確認中で、12月9日の時点で名義はまだ変わっていない', href: '/guide/houjin/affiliate-houjinka', bad: true },
] as const;

/** 副業の法人化でやる順番（2〜6 は私たちが実際に増えた手続き） */
const JUNBAN = [
  { h: '勤め先の就業規則を確かめる', s: '副業が許可制か届出制か、自分の会社の役員になることも当たるか', href: '#kaishain' },
  { h: '損得を税理士に確かめる', s: '収入や家族の状況で変わる', href: '' },
  { h: '会社を設立する', s: '私たちは自分で電子申請した', href: '/guide/houjin/goudou-setsuritsu-jibunde' },
  { h: '法人口座に申し込む', s: '個人の口座は会社の口座にならない。審査の違う銀行に同時に', href: '#kouza' },
  { h: '届出を出す', s: '税務署・都道府県・市町村。私たちは青色申告の承認申請書も出した', href: '/guide/houjin/setsuritsu-go-yarukoto' },
  { h: '取引先の名義を変える', s: '会社の印鑑が要るか、先に確かめる', href: '/guide/houjin/affiliate-houjinka' },
] as const;

/** つまずいた所 */
const TSUMAZUKI = [
  { h: '住所の旧字体', s: '印鑑証明書の住所の字が、電子申請で入力できなかった', href: '/guide/houjin/kyuujitai-touki' },
  { h: '口座の申込の住所', s: '会社の住所に自宅を入れ、登記の住所と違って止まった', href: '/guide/houjin/paypay-houjin-kouza' },
  { h: '会社の印鑑', s: '電子申請で設立し、会社の印鑑は作らなかった。あとで名義変更で必須と言われた', href: '/guide/houjin/affiliate-houjinka' },
] as const;

const FAQS = [
  { q: '会社員でも副業を法人化できますか？', a: '私たちの代表は、会社員を続けたまま合同会社を設立しました。ただ、勤め先の就業規則は会社ごとに違います。厚生労働省は2018年1月にモデル就業規則を改め、「許可なく他の会社等の業務に従事しないこと」という決まりを削り、副業・兼業の決まりを新しく設けましたが、勤め先の決まりは先に確かめてください。' },
  { q: '副業の法人化は、何日くらいかかりましたか？', a: '私たちは2026年10月28日に設立し、法人口座の審査に通ったのは設立から19日後（最初の申込から9日後）でした。口座は3つの銀行に申し込み、通ったのは1つです。アフィリエイトの登録を会社の名義に変える手続きは、設立から41日たった12月8日の時点でも終わっていません。' },
  { q: '会社員のまま法人化するとき、役員報酬はどうしましたか？', a: '役員報酬は0円で始め、社会保険は本業の会社のままです。役員報酬を払い始めると、本業の会社と自分の会社の両方で社会保険に加入する届出が要ります（日本年金機構の案内）。' },
  { q: 'サラリーマンがマイクロ法人で役員報酬を受けると、社会保険はどうなりますか？', a: '日本年金機構の案内では、役員報酬を受けて本業の会社と自分の会社の2つで社会保険に加入することになったら、本人が「被保険者所属選択・二以上事業所勤務届」を出します。保険料を計算するもとになる月の報酬額（標準報酬月額）は、2つの会社の報酬を合わせて決まり、保険料は2つの会社に按分されます。決まった標準報酬月額と保険料額は、それぞれの会社に通知されます。本業の会社にも通知が届きます。' },
  { q: '副業の法人化で、つまずいた所はどこですか？', a: '印鑑証明書の住所の旧字体が電子申請で入力できなかったこと、口座の申込で会社の住所を登記と違う住所にしたこと、会社の印鑑を作らずにいて名義変更で必須と言われたことの3つです。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '副業の法人化' }, datePublished: '2026-12-09T21:00:00+09:00', dateModified: '2026-12-09T21:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: '副業の法人化', item: `${SITE_URL}${PATH}` },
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
      <LpViewTracker lpId={LP_ID} version="v2-2026-12-09" />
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
          <span>副業の法人化</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">資本金50万円・役員報酬0円・社会保険は本業のまま</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">副業の法人化<br /><span className="text-[19px] text-orange-600">サラリーマンのまま<br />合同会社（マイクロ法人）を設立した記録と日数</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '19日', s: '設立から口座の審査に通るまで（申込からは9日）' },
              { big: '0円', s: '役員報酬。社会保険は本業のまま' },
              { big: '3つ', s: 'つまずいた所（旧字体・住所・印鑑）' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            私たちの代表は会社員を続けながら、個人で1年以上運営していた副業（ホームページの広告と紹介料）を、資本金50万円で、代表1人だけの合同会社（いわゆるマイクロ法人）にしました。役員報酬は0円で、社会保険は本業の会社のままです。設立のあと最初に手間取ったのは法人口座で、3つの銀行に申し込んで通ったのは1つ、設立から19日後でした。法人化を決める前に、勤め先の就業規則と、法人化の損得を確かめてください。
          </p>
        </section>

        <section className={SECTION} aria-labelledby="junban">
          <h2 id="junban" className={H2}>副業の法人化でやる順番</h2>
          <ol className="grid gap-2">
            {JUNBAN.map((k, i) => {
              const href = k.href === '#kouza' && !hasExit ? '/guide/houjin/kouza-sokujitsu' : k.href;
              const body = (
                <>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-black text-white">{i + 1}</span>
                  <span className="flex flex-1 flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
                  {href && <ArrowRight size={16} className="mt-1 shrink-0 text-sky-700" aria-hidden="true" />}
                </>
              );
              return (
                <li key={k.h}>
                  {href
                    ? <Link href={href} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200 hover:ring-slate-300">{body}</Link>
                    : <div className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">{body}</div>}
                </li>
              );
            })}
          </ol>
          <p className="text-[13px] leading-relaxed text-slate-600">税金が得になるかどうかは、収入や家族の状況で変わります。法人化を決める前に税理士に確かめてください。</p>
        </section>

        <section className={SECTION} aria-labelledby="keika">
          <h2 id="keika" className={H2}>副業を法人化した順番と日数</h2>
          <ol className="relative flex flex-col gap-2 before:absolute before:top-3 before:bottom-3 before:left-[27px] before:w-px before:bg-slate-200">
            {KEIKA.map((k) => {
              const body = (
                <>
                  <span className={`relative z-10 flex h-[54px] w-[54px] shrink-0 flex-col items-center justify-center rounded-xl text-center ${k.bad ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' : 'bg-slate-900 text-white'}`}>
                    <span className="text-[13px] font-black leading-none">{k.date}</span>
                    <span className="mt-1 text-[10px] leading-none opacity-80">{k.day === 0 ? '設立' : `${k.day}日後`}</span>
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5 pt-1"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
                  {k.href && <ArrowRight size={16} className="mt-2 shrink-0 text-sky-700" aria-hidden="true" />}
                </>
              );
              return (
                <li key={k.date + k.h}>
                  {k.href
                    ? <Link href={k.href} className="flex items-start gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 hover:ring-slate-300">{body}</Link>
                    : <div className="flex items-start gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200">{body}</div>}
                </li>
              );
            })}
          </ol>
          <p className={SRC}>運営会社（BlueAdventures合同会社）の2026年10〜12月の記録。<Link href="/guide/houjin/aoiro-shinsei-houjin" className={A}>青色申告の承認申請書</Link>も、12月2日の時点で提出済みです。</p>
        </section>

        <section className={SECTION} aria-labelledby="tsumazuki">
          <h2 id="tsumazuki" className={H2}>副業の法人化でつまずいた3つ</h2>
          <div className="grid gap-2">
            {TSUMAZUKI.map((k) => (
              <Link key={k.h} href={k.href} className="flex items-start gap-3 rounded-2xl bg-amber-50 p-3.5 ring-1 ring-amber-200 hover:ring-amber-300">
                <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <span className="flex flex-1 flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
                <ArrowRight size={16} className="mt-1 shrink-0 text-sky-700" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section className={SECTION} aria-labelledby="kaishain">
          <h2 id="kaishain" className={H2}>会社員のまま法人化するときの確認</h2>
          <div className="grid gap-2">
            <div className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
              <BookOpen size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
              <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">勤め先の就業規則</span><span className="text-[12px] leading-relaxed text-slate-600">厚生労働省は2018年1月にモデル就業規則を改め、「許可なく他の会社等の業務に従事しないこと」という決まりを削り、副業・兼業の決まりを設けた。勤め先の就業規則は会社ごとに決めるもので、副業が許可制か届出制か、自分の会社の役員になることも当たるかを先に確かめる</span></span>
            </div>
            <Link href="/guide/houjin/yakuin-housyu-zero-shakaihoken" className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200 hover:ring-slate-300">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
              <span className="flex flex-1 flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">役員報酬0円・社会保険は本業のまま</span><span className="text-[12px] leading-relaxed text-slate-600">払い始めると、本業と自分の会社の両方で加入する届出（被保険者所属選択・二以上事業所勤務届）が要る</span></span>
              <ArrowRight size={16} className="mt-1 shrink-0 text-sky-700" aria-hidden="true" />
            </Link>
            <Link href="/guide/houjin/setsuritsu-go-yarukoto" className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200 hover:ring-slate-300">
              <Briefcase size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
              <span className="flex flex-1 flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">設立後の届出</span><span className="text-[12px] leading-relaxed text-slate-600">税務署・都道府県・市町村の届出と期限</span></span>
              <ArrowRight size={16} className="mt-1 shrink-0 text-sky-700" aria-hidden="true" />
            </Link>
          </div>
          <p className={SRC}>出典：{src(['mhlw', 'nenkin'])}（{CHECKED} 確認）</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="kouza">
            <h2 id="kouza" className={H2}>副業の法人化で手間取った法人口座</h2>
            <p className="flex items-start gap-2 text-[14px] leading-relaxed text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" /><span>私たちは1つ目の銀行の結果（申込から3日後に通らず）を待ってから、次の2つに申し込みました。最初から同時に申し込んでいれば、11/7〜11/12 の5日を待たずに済みました。</span></p>
            <HoujinExit
              lpId={LP_ID} partner={BANK_EXIT} position="kouza" lead="設立してすぐ申し込める口座の候補"
              note={BANK_EXIT === 'docomoBank' ? HOUJIN_PARTNERS.docomoBank.exitNote : '口座はGMOあおぞらネット銀行のラクスルバンク支店で、審査も同じ銀行が行います。私たちはGMOあおぞらネット銀行に直接申し込んで通りませんでした。まだ申し込んでいない会社が、ほかの銀行と同時に申し込む先の一つとして載せています。'}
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
          <p className={`${SRC} mt-1`}>出典：{src(['mhlw', 'nenkin'])}（{CHECKED} 確認）・運営会社の2026年10〜12月の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/goudou-setsuritsu-jibunde', title: '合同会社を自分で設立する流れと費用', sub: '会社員が1人で電子申請した実例' },
          { href: '/guide/houjin/yakuin-housyu-zero-shakaihoken', title: '役員報酬0円の社会保険', sub: '払い始めたときの届出と、本業の会社への通知' },
          { href: '/guide/houjin/kouza-tsukurenai', title: '法人口座が作れない', sub: '3つの銀行に申し込み、通ったのは1つ' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="運営会社の記録と、厚生労働省の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          記録は運営会社（BlueAdventures合同会社）の2026年10〜12月のものです。就業規則の話は厚生労働省、社会保険の届出は日本年金機構の公式の記載（{CHECKED} 確認）をもとにしています。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
