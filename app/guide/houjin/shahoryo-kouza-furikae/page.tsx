import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, FileText, Info, Landmark, Send, XCircle } from 'lucide-react';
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
 * 社会保険料の口座振替ができるネット銀行（法人）（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら1人の会社を作った人。X の設立備忘録に「社会保険の口座振替」がよく出る
 *   （12/8：日本年金機構の口座振替がネット銀行に対応した、という投稿）。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 確認）：社会保険料 口座振替 ネット銀行 110（競合性 低）・社会保険料 口座振替 法人 50（低）。
 * 上位（12/9）：日本年金機構の一覧、ドコモSMTB（旧 住信SBI）の発表、GMOあおぞらのよくある質問、税理士事務所のブログ。
 *   上位に欠けている点：一覧に載っていないネット銀行（PayPay銀行・楽天銀行）と、支店の扱いが分からない所をはっきり書いたものがない。
 * 運営会社は社会保険料の口座振替を申し込んでいない（最初の画面で明記）。記載は公式だけ（12/9 確認）。
 * 出口：ドコモSMTBのリンクが入ったときだけ、一覧の節のすぐあとに出す（小さな箱は出さない）（一覧に載っている銀行だけを勧める。ラクスルバンクは支店の扱いが一覧から分からないので出さない）。
 */
const LP_ID = 'guide-houjin-shahoryo-furikae';
const PATH = '/guide/houjin/shahoryo-kouza-furikae';
const CHECKED = '2026/12/09';
const TITLE = '社会保険料の口座振替ができるネット銀行は3つ｜PayPay銀行・楽天銀行は使える？法人の申込手順';
const DESCRIPTION = '社会保険料（健康保険料・厚生年金保険料）の口座振替ができるネット銀行は、日本年金機構の一覧（2026年8月3日更新）ではイオン銀行・GMOあおぞらネット銀行・ドコモSMTBネット銀行の3つ。PayPay銀行・楽天銀行は載っていません。法人の申込手順と、ネット銀行なら省ける手続きを、公式の記載でまとめました。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  ichiran: { name: '日本年金機構「厚生年金保険料等・国民年金保険料の口座振替可能金融機関一覧表」', url: 'https://www.nenkin.go.jp/shinsei/kounen/hokenryo/kofuri_ichiran.html' },
  kofuri: { name: '日本年金機構「ケース3：健康保険料・厚生年金保険料を口座振替によって納付したいとき」', url: 'https://www.nenkin.go.jp/shinsei/kounen/hokenryo/kofuri.html' },
  docomo: { name: '住信SBIネット銀行（現 ドコモSMTBネット銀行）2026年6月1日の発表', url: 'https://www.netbk.co.jp/contents/company/press/2026/0601_005678.html' },
  gmo: { name: 'GMOあおぞらネット銀行 よくある質問「健康保険・厚生年金保険料の口座振替の申込方法について教えてください。」', url: 'https://help.gmo-aozora.com/faqs/1070' },
  aeon: { name: 'イオン銀行「預金（法人のお客さま）」', url: 'https://www.aeonbank.co.jp/business/saving/' },
} as const;
type K = keyof typeof S;

/** 一覧の「インターネット専業銀行」（2026/8/3 更新、12/9 確認） */
const NET: { bank: string; s: string; src: K[]; href?: string }[] = [
  { bank: 'イオン銀行', s: '法人の口座は原則、対面での手続き。申込フォームのあとに、取り扱えるかを連絡するとしている。口座振替は扱える種類に制限があり、法人拠点に問い合わせる', src: ['ichiran', 'aeon'] },
  { bank: 'GMOあおぞらネット銀行', s: '申出書を出すと、銀行から受付のメールが届く。届いたら、期限内にインターネットバンキングで登録して完了', src: ['ichiran', 'gmo'], href: '/guide/houjin/gmo-aozora-shinsa' },
  { bank: 'ドコモSMTBネット銀行', s: '2026年6月1日から取り扱い。ネットでは申し込めず、申出書を年金事務所などへ出す。国民年金保険料（個人で納める保険料）は別の手続きで、こちらはネットで申し込める', src: ['ichiran', 'docomo'], href: '/guide/houjin/docomo-smtb-shinsa' },
];

/** 手続きの流れ（日本年金機構「ケース3」） */
const TEJUN = [
  { icon: Landmark, h: '一覧に銀行があるか確かめる', s: '口座振替可能金融機関一覧表で確かめる。支店によって扱いがないこともあるので、銀行にも聞く' },
  { icon: FileText, h: '申出書に書く', s: '健康保険・厚生年金保険 保険料口座振替納付（変更）申出書' },
  { icon: CheckCircle2, h: '銀行の確認を受ける', s: 'ネット専業銀行は、この手順を省く' },
  { icon: Send, h: '事務センターか年金事務所へ出す', s: '会社の所在地を管轄する所へ郵送するか、年金事務所の窓口へ' },
] as const;

const FAQS = [
  { q: '社会保険料の口座振替ができるネット銀行はどこですか？', a: '日本年金機構の一覧（2026年8月3日更新）の「インターネット専業銀行」に載っているのは、イオン銀行・GMOあおぞらネット銀行・ドコモSMTBネット銀行の3つです（2026年12月9日 確認）。' },
  { q: 'PayPay銀行や楽天銀行で、社会保険料を口座振替にできますか？', a: '日本年金機構の手順は、まず一覧に銀行があるかを確かめるところから始まります。PayPay銀行と楽天銀行は、一覧（2026年8月3日更新）に載っていません。使えるかどうかは、年金事務所か銀行に確かめてください。' },
  { q: 'ネット銀行のときは、申出書に銀行の確認が要りますか？', a: '要りません。日本年金機構の案内では、インターネット専業銀行で口座振替を希望するときは、金融機関の確認を受ける手順を省いて、事務センターか年金事務所へ直接出すとしています。' },
  { q: 'ラクスルバンクは対象ですか？', a: 'ラクスルバンクの口座はGMOあおぞらネット銀行の支店ですが、支店が対象かどうかは、日本年金機構の一覧からは分かりません。申し込む前に銀行に確かめてください。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '社会保険料の口座振替' }, mentions: ['イオン銀行', 'GMOあおぞらネット銀行', 'ドコモSMTBネット銀行'], datePublished: '2026-12-09T14:00:00+09:00', dateModified: '2026-12-09T14:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: '社会保険料の口座振替ができるネット銀行', item: `${SITE_URL}${PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

export default function Page() {
  // 一覧に載っている銀行だけを勧める。ドコモSMTBのリンクが入るまでは出口を出さない。
  const hasExit = BANK_EXIT === 'docomoBank' && !!HOUJIN_PARTNERS.docomoBank.href;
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
          <span>社会保険料の口座振替</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">日本年金機構の一覧（2026年8月3日更新）で確かめました</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">社会保険料の<br />口座振替ができる<br />ネット銀行<br /><span className="text-[19px] text-orange-600">PayPay銀行・楽天銀行は？<br />法人の申込手順</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '3つ', s: '一覧に載っているネット専業銀行' },
              { big: '直接出す', s: 'ネット専業銀行は銀行の確認を省いて出す' },
              { big: '申出書', s: '年金事務所などへ郵送か窓口で' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            社会保険料（健康保険料・厚生年金保険料）の口座振替ができるインターネット専業銀行（ネット専業銀行）は、日本年金機構の一覧ではイオン銀行・GMOあおぞらネット銀行・ドコモSMTBネット銀行の3つです。PayPay銀行と楽天銀行は載っていません。申し込むときは、申出書を書いて、会社の所在地を管轄する事務センターか年金事務所へ出します。ネット専業銀行は、銀行の確認を受ける手順を省けます。
          </p>
          <p className="flex items-start gap-2 rounded-2xl bg-slate-100 p-3.5 text-[12px] leading-relaxed text-slate-600">
            <Info size={16} className="mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span>口座振替は、会社で健康保険・厚生年金保険に入り、保険料を納めるときの手続きです。役員報酬0円で従業員もいない会社の扱いは<Link href="/guide/houjin/setsuritsu-go-yarukoto" className={A}>合同会社を作った後にやること</Link>にまとめました。私たちの会社は役員報酬を0円にしていて、社会保険料の口座振替は申し込んでいません。会社の法人口座はPayPay銀行で、一覧には載っていません。このページは、日本年金機構と各銀行の公式の案内をもとに書いています。</span>
          </p>
        </section>

        <section className={SECTION} aria-labelledby="net">
          <h2 id="net" className={H2}>一覧に載っているネット専業銀行</h2>
          <div className="grid gap-2">
            {NET.map((g) => (
              <div key={g.bank} className="flex flex-col gap-1.5 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-600" aria-hidden="true" />
                  {g.href ? (
                    <Link href={g.href} className="text-[15px] font-black text-slate-900 underline-offset-2 hover:underline">{g.bank}</Link>
                  ) : (
                    <span className="text-[15px] font-black text-slate-900">{g.bank}</span>
                  )}
                </span>
                <p className="text-[13px] leading-relaxed text-slate-700">{g.s}</p>
                <p className={SRC}>出典：{src(g.src)}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2 rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
            <span className="flex items-center gap-2 text-[14px] font-black text-slate-900"><XCircle size={18} className="text-rose-600" aria-hidden="true" />一覧に載っていない</span>
            <p className="text-[13px] leading-relaxed text-slate-700">PayPay銀行・楽天銀行</p>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">一覧に載っている銀行でも、支店によっては扱いがないことがあります。申し込む前に銀行に確かめてください。ラクスルバンク（GMOあおぞらネット銀行の支店）も同じです。</p>
          <p className={SRC}>出典：{src(['ichiran'])}（一覧は2026年8月3日更新、{CHECKED} 確認）。一覧には、ほかに都市銀行・地方銀行・信用金庫なども載っています。</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="kouza">
            <h2 id="kouza" className={H2}>一覧に載っている銀行の法人口座</h2>
            <p className="text-[13px] leading-relaxed text-slate-700">今の口座が一覧にないときの、2つ目の口座の候補として。</p>
            <HoujinExit
              lpId={LP_ID} partner={BANK_EXIT} position="kouza" lead="社会保険料の口座振替ができる法人口座（一覧に載っている銀行）"
              note={`${HOUJIN_PARTNERS.docomoBank.exitNote ?? ''}口座を開いたあと、社会保険料の口座振替は申出書を年金事務所などへ出して申し込みます（ネットでは申し込めません）。`}
            />
            <HoujinPartnerSrc partner={BANK_EXIT} className={SRC} linkClassName={A} />
          </section>
        )}

        <section className={SECTION} aria-labelledby="tejun">
          <h2 id="tejun" className={H2}>申込の手順</h2>
          <ol className="grid gap-2">
            {TEJUN.map((k, i) => (
              <li key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-black text-white">{i + 1}</span>
                <span className="flex flex-col gap-0.5"><span className="flex items-center gap-1.5 text-[14px] font-black text-slate-900"><k.icon size={16} className="text-sky-700" aria-hidden="true" />{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </li>
            ))}
          </ol>
          <p className={SRC}>出典：{src(['kofuri', 'gmo', 'docomo'])}（{CHECKED} 確認）</p>
        </section>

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
          <p className={`${SRC} mt-1`}>出典：{src(['ichiran', 'kofuri', 'docomo', 'gmo', 'aeon'])}（{CHECKED} 確認）</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/setsuritsu-go-yarukoto', title: '合同会社を作った後にやること', sub: '順番と日数' },
          { href: '/guide/houjin/kouza-sokujitsu', title: '法人口座を即日・最短で作れる銀行', sub: '銀行ごとの公式の最短日数と条件' },
          { href: '/guide/houjin/paypay-houjin-kouza', title: 'PayPay銀行の法人口座開設と審査', sub: '必要書類と、申込から4日で通った実例' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="日本年金機構と銀行の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          日本年金機構と各銀行の公式の記載（{CHECKED} 確認）をもとにしています。運営会社は社会保険料の口座振替を申し込んでいません。一覧と取り扱いは変わることがあります。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
