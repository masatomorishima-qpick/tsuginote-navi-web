import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, Info, ListChecks, Smartphone, XCircle } from 'lucide-react';
import LpHeader from '@/components/lp/LpHeader';
import LpFooter from '@/components/lp/LpFooter';
import LpViewTracker from '@/components/lp/LpViewTracker';
import { KakiteLine, KakiteNote, KAKITE_LD } from '@/components/houjin/Kakite';
import HoujinExit from '@/components/houjin/HoujinExit';
import HoujinExitMini from '@/components/houjin/HoujinExitMini';
import HoujinLinks from '@/components/houjin/HoujinLinks';
import { SITE_URL, SITE_NAME, ogImageUrl } from '@/components/loan/LoanArticle';
import { HOUJIN_PARTNERS } from '@/lib/houjin/partners';

/**
 * 法人口座を即日・最短で作れる銀行と条件（2026-12-03 作成）。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/3 確認）：
 *   法人口座 即日 70（3か月で+250%）・法人口座 即日開設 40・法人口座 最短 30・法人口座 すぐ作れる 30・法人口座 早い 20。入札額 1回 2,000〜6,800円。
 * 上位（12/3）：創業手帳・voix・お名前.com・みずほ銀行の記事・freee・マネーフォワード。上位に共通して欠けている点：
 *   ①「最短即日」の条件（本人確認の方法・代表者と取引責任者が同じ・受付時刻）を書いていない
 *   ②GMOあおぞらネット銀行の 2026/12/13 の本人確認の変更が入っていない
 *   ③審査に落ちたときに失う日数と、同時に申し込む考え方がない ④申し込んだ一次の体験がない
 * 開設期間のページ（kouza-kaisetsu-kikan、「開設 期間」90）とは、こちらは「どの銀行が・どの条件で最短か」に絞って分ける。
 * 数字と条件は各銀行の公式の記載だけ（12/3 確認）。体験は houjin-plan.md「実体験の事実」だけ。
 * 出口：ラクスルバンク（最短当日の条件を正直に書く。審査は GMOあおぞらネット銀行）。
 */
const LP_ID = 'guide-houjin-sokujitsu';
const PATH = '/guide/houjin/kouza-sokujitsu';
const CHECKED = '2026/12/13';
const TITLE = '法人口座を即日・最短で作れる銀行と条件｜設立19日で審査に通った実例つき';
const DESCRIPTION = '法人口座を即日・最短で作れる銀行を、各銀行の公式の記載で並べました。最短即日は、代表者と取引責任者が同じ・スマートフォンでの本人確認など条件つき。GMOあおぞらネット銀行は2026年12月13日から本人確認の方法が変わりました。設立直後の合同会社が3つの銀行に申し込み、設立19日で審査に通った実例と、申込でつまずいた3つのことも。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  gmo: { name: 'GMOあおぞらネット銀行「法人口座の開設」', url: 'https://gmo-aozora.com/business/account/' },
  raksul30: { name: 'ラクスルバンク よくあるご質問「最短当日で口座開設するための条件は何ですか？」', url: 'https://support.raksulbank.com/faq/show/30?site_domain=default' },
  raksul33: { name: 'ラクスルバンク よくあるご質問「口座開設の審査にはどれくらいの時間がかかりますか？」', url: 'https://support.raksulbank.com/faq/show/33?site_domain=default' },
  paypay: { name: 'PayPay銀行「法人口座開設のお申し込み」', url: 'https://www.paypay-bank.co.jp/business/account/apply.html' },
  docomo: { name: 'ドコモSMTBネット銀行「法人のお客さま」', url: 'https://www.netbk.co.jp/contents/hojin/' },
  trunk: { name: '三井住友銀行「Trunk（トランク）で法人口座を開設」', url: 'https://www.smbc.co.jp/hojin/kouza/column/banking/trunk-corporate-account.html' },
  mizuho: { name: 'みずほ銀行「法人口座開設（UPSIDER BANK by MIZUHO）」', url: 'https://www.mizuhobank.co.jp/corporate/account/index.html' },
  gmoTokuyaku: { name: 'GMOあおぞらネット銀行「ラクスルバンク支店に関する特約」', url: 'https://gmo-aozora.com/provision/pdf/raksul_260816.pdf' },
  mufg: { name: '三菱UFJ銀行「WEBでの法人口座のお申し込みにあたって」', url: 'https://www.bk.mufg.jp/houjin/kouza_kaisetu/flow.html' },
  yucho: { name: 'ゆうちょ銀行「法人のお客さまの口座開設」', url: 'https://www.jp-bank.japanpost.jp/kaisetu/kat_hojin.html' },
} as const;
type K = keyof typeof S;

/** 公式の記載（12/3・12/13 確認）。fast=最短の言い方、cond=条件、usual=通常の日数（記載がなければ空） */
const GINKO: { bank: string; fast: string; cond: string; usual: string; src: K[]; href?: string }[] = [
  { bank: 'GMOあおぞらネット銀行', fast: '最短即日', cond: '代表者と取引責任者が同じ人で、マイナンバーカードや運転免許証などのICチップを読み取って本人確認（自撮り動画は12/12で受付終了）。銀行の休業日の申込は当日の開設なし', usual: '', src: ['gmo'], href: '/guide/houjin/gmo-aozora-shinsa' },
  { bank: 'ラクスルバンク（GMOあおぞらネット銀行の支店）', fast: '最短当日', cond: '代表者と取引責任者が同じ人で、スマートフォンでマイナンバーカードや運転免許証などのICチップを読み取って本人確認。平日14時までの申込は原則その日に審査', usual: '', src: ['raksul30', 'raksul33', 'gmoTokuyaku'], href: '/guide/houjin/raksulbank' },
  { bank: 'PayPay銀行', fast: '最短当日', cond: '取引担当者の本人確認（顔の撮影、または転送不要郵便の受け取り）が要る', usual: '', src: ['paypay'], href: '/guide/houjin/paypay-houjin-kouza' },
  { bank: 'ドコモSMTBネット銀行', fast: '最短翌日', cond: '代表者の運転免許証と顔写真をスマートフォンで撮影', usual: '郵送は書類が届いてから2〜3週間ほど', src: ['docomo'], href: '/guide/houjin/docomo-smtb-shinsa' },
  { bank: '三井住友銀行（Trunk）', fast: '最短即日', cond: '三井住友銀行で初めて法人口座を作る法人。ウェブでの面談あり', usual: '', src: ['trunk'], href: '/guide/houjin/smbc-shinsa' },
  { bank: 'みずほ銀行', fast: '最短即日', cond: 'ウェブでの面談あり。申込の曜日・時間帯・提出書類・審査の状況で、日数に幅がある', usual: '', src: ['mizuho'], href: '/guide/houjin/mizuho-shinsa' },
  { bank: '三菱UFJ銀行', fast: '', cond: '', usual: 'ウェブの申込から開設まで1か月〜1か月半', src: ['mufg'], href: '/guide/houjin/mufg-shinsa' },
  { bank: 'ゆうちょ銀行', fast: '', cond: '3月〜6月は2か月ほどかかる場合あり', usual: '審査に1か月ほど', src: ['yucho'], href: '/guide/houjin/yucho-shinsa' },
];

/** 私たちの申込（houjin-plan.md「実体験の事実」） */
const KEIKA = [
  { d: '10/28', t: '会社を設立', tone: 'base' },
  { d: '11/7', t: 'GMOあおぞらネット銀行に申込', tone: 'base' },
  { d: '11/10', t: 'GMOあおぞらネット銀行から見合わせのメール', tone: 'ng' },
  { d: '11/12', t: 'ドコモSMTBネット銀行とPayPay銀行に同じ日に申込', tone: 'base' },
  { d: '11/13', t: 'PayPay銀行：法人の住所が登記と違い止まる → 申し込み直し', tone: 'ng' },
  { d: '11/16', t: 'ドコモSMTBは見合わせ、PayPay銀行は審査に通る（設立から19日）', tone: 'ok' },
] as const;

const KUZUSHITA = [
  { h: '1つ目の審査に落ちた', s: '結果を待ってから次に申し込んだので、2つ目・3つ目の申込が設立から15日後になった' },
  { h: '社名の英字が1文字抜けていた', s: 'ドコモSMTBネット銀行の申込。見合わせの原因だったかは分からない' },
  { h: '法人の住所に自宅を入れていた', s: 'PayPay銀行の申込が止まり、登記どおりに申し込み直した' },
] as const;

const HAYAKU = [
  { h: '最短の条件に合う本人確認を用意する', s: 'マイナンバーカード、代表者と取引責任者が同じ人。ラクスルバンクは平日14時までの申込' },
  { h: '社名と住所を登記のとおりに入れる', s: '履歴事項全部証明書を見ながら、英字・記号まで一字ずつ' },
  { h: '2つ以上の銀行に同時に申し込む', s: '1つの結果を待つと、落ちたときにその日数がまるごと延びる' },
] as const;

const FAQS = [
  { q: '法人口座を即日で作れる銀行はどこですか？', a: '公式に最短即日・最短当日と書いているのは、GMOあおぞらネット銀行（とその支店のラクスルバンク）・PayPay銀行・三井住友銀行（Trunk）・みずほ銀行です（2026年12月3日 確認）。ドコモSMTBネット銀行は最短翌日です。どれも条件つきで、審査に通った場合の最短です。' },
  { q: '法人口座を即日で作るための条件は何ですか？', a: '銀行によって違います。GMOあおぞらネット銀行とラクスルバンクは、代表者と取引責任者が同じ人で、マイナンバーカードや運転免許証などのICチップを読み取って本人確認することが条件です（自撮り動画での本人確認は12月12日で受付終了）。PayPay銀行は取引担当者の顔の撮影などの本人確認が要ります。銀行の休業日の申込や、審査の状況によっては当日になりません。' },
  { q: '設立したばかりの会社でも、即日で作れますか？', a: '公式の最短即日は、審査に通った場合の最短で、通るとは限りません。私たちは2026年10月28日に設立し、3つの銀行に申し込んで2つ落ち、PayPay銀行の審査に通ったのは設立から19日後でした。' },
  { q: 'GMOあおぞらネット銀行の12月13日の変更は何ですか？', a: '2026年12月13日から、口座開設の本人確認で「自撮り動画」「アップロード」「郵送」の受付が終わり、マイナンバーカードや運転免許証などのICチップの読み取りだけになりました（GMOあおぞらネット銀行の公式の案内）。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '法人口座の即日開設' }, datePublished: '2026-12-03T22:00:00+09:00', dateModified: '2026-12-03T22:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: '法人口座を即日・最短で作れる銀行', item: `${SITE_URL}${PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

export default function Page() {
  const hasExit = !!HOUJIN_PARTNERS.raksulBank.href;
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LpHeader />
      <LpViewTracker lpId={LP_ID} version="v2-2026-12-13" />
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
          <span>即日・最短で作れる銀行</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">7つの銀行と1つの支店の公式の記載と、3つの銀行に申し込んだ記録</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">法人口座を<br />即日・最短で<br />作れる銀行<br /><span className="text-[19px] text-orange-600">条件と、設立19日で審査に通った実例</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '5つ', s: '公式に最短即日・当日と書く申込先（支店を含む）' },
              { big: '条件つき', s: 'どの銀行も、審査に通った場合の最短' },
              { big: '19日', s: '私たちの設立から審査に通るまで' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            公式に最短即日・最短当日と書いている申込先は5つあります（GMOあおぞらネット銀行とその支店のラクスルバンク・PayPay銀行・三井住友銀行のTrunk・みずほ銀行）。ただし、どれも条件つきで、審査に通った場合の最短です。GMOあおぞらネット銀行とラクスルバンクは、代表者と取引責任者が同じ人であることと、マイナンバーカードなどでの本人確認を求めています。私たちは3つの銀行に申し込み、審査に通ったのは設立から19日後でした。即日を狙うなら、条件に合う本人確認を用意し、社名と住所を登記のとおりに入れて、2つ以上の銀行に同時に申し込みます。
          </p>
        </section>

        {hasExit && <HoujinExitMini lpId={LP_ID} partner="raksulBank" />}

        <section className={SECTION} aria-labelledby="ichiran">
          <h2 id="ichiran" className={H2}>銀行ごとの最短と条件</h2>
          <div className="grid gap-2">
            {GINKO.map((g) => (
              <div key={g.bank} className="flex flex-col gap-1.5 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <div className="flex items-center justify-between gap-3">
                  {g.href ? (
                    <Link href={g.href} className="flex items-center gap-1 text-[15px] font-black text-slate-900 underline-offset-2 hover:underline">{g.bank}<ArrowRight size={14} className="text-sky-700" aria-hidden="true" /></Link>
                  ) : (
                    <span className="text-[15px] font-black text-slate-900">{g.bank}</span>
                  )}
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-black ${g.fast ? 'bg-orange-50 text-orange-700 ring-1 ring-orange-200' : 'bg-slate-100 text-slate-500'}`}>{g.fast || '最短の記載なし'}</span>
                </div>
                {g.cond && <p className="flex items-start gap-1.5 text-[12px] leading-relaxed text-slate-700"><Smartphone size={14} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />{g.cond}</p>}
                {g.usual && <p className="flex items-start gap-1.5 text-[12px] leading-relaxed text-slate-700"><Clock size={14} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />{g.usual}</p>}
                <p className={SRC}>出典：{src(g.src)}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">楽天銀行・りそな銀行は、確かめた公式のページに開設までの日数の記載がありませんでした。銀行ごとに数え始めと終わりが違うので、日数はそのまま比べられません。</p>
          <p className={SRC}>（{CHECKED} 確認）。私たちが申し込んだのはGMOあおぞらネット銀行・ドコモSMTBネット銀行・PayPay銀行の3つで、ほかの銀行には申し込んでいません。</p>
        </section>

        <section className={SECTION} aria-labelledby="henkou">
          <h2 id="henkou" className={H2}>GMOあおぞらネット銀行の12月13日の変更</h2>
          <div className="flex flex-col gap-2 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
            <span className="flex items-center gap-2 text-[14px] font-black text-amber-900"><AlertTriangle size={18} aria-hidden="true" />2026年12月13日からの本人確認の方法</span>
            <ul className="grid gap-1 pl-5 text-[13px] leading-relaxed text-amber-950">
              <li className="list-disc">受付終了：自撮り動画・アップロード・郵送</li>
              <li className="list-disc">使える方法：ICチップの読み取り（マイナンバーカード・運転免許証・在留カード・特別永住者証明書）、マイナンバーカードの読み取り</li>
            </ul>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">ラクスルバンクの口座はGMOあおぞらネット銀行の支店です。ラクスルバンクのよくある質問（12月13日確認）でも、最短当日に開設するための本人確認は、マイナンバーカードの読み取りか、運転免許証などのICチップの読み取りです。</p>
          <p className={SRC}>出典：{src(['gmo', 'raksul30'])}（{CHECKED} 確認）</p>
        </section>

        <section className={SECTION} aria-labelledby="jitsurei">
          <h2 id="jitsurei" className={H2}>設立から審査に通るまでの19日</h2>
          <ol className="relative flex flex-col gap-3 border-l-2 border-slate-200 pl-5">
            {KEIKA.map((k) => (
              <li key={k.d + k.t} className="relative">
                <span className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ${k.tone === 'ok' ? 'bg-emerald-500' : k.tone === 'ng' ? 'bg-rose-500' : 'bg-slate-400'}`} aria-hidden="true" />
                <span className="block text-[12px] font-black text-slate-500">{k.d}</span>
                <span className="block text-[14px] leading-snug text-slate-900">{k.t}</span>
              </li>
            ))}
          </ol>
          <p className={SRC}>運営会社（BlueAdventures合同会社、2026年10月28日設立・本店はバーチャルオフィス）の記録。落ちた2つの銀行は、どちらも理由の説明がありませんでした。</p>
        </section>

        <section className={SECTION} aria-labelledby="kuzushita">
          <h2 id="kuzushita" className={H2}>申込でつまずいた3つのこと</h2>
          <div className="grid gap-2">
            {KUZUSHITA.map((k) => (
              <div key={k.h} className="flex items-start gap-3 rounded-2xl bg-rose-50 p-3.5 ring-1 ring-rose-200">
                <XCircle size={20} className="mt-0.5 shrink-0 text-rose-600" aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
        </section>

        <section className={SECTION} aria-labelledby="hayaku">
          <h2 id="hayaku" className={H2}>即日を狙うときの準備</h2>
          <div className="grid gap-2">
            {HAYAKU.map((k) => (
              <div key={k.h} className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-3.5 ring-1 ring-emerald-200">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <p className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-700"><ListChecks size={18} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" /><span>社名の書き方は<Link href="/guide/houjin/goudou-kouza-meigi" className={A}>口座名義のページ</Link>、出す書類は<Link href="/guide/houjin/kouza-hitsuyou-shorui" className={A}>必要書類のページ</Link>にまとめています。</span></p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="shinsei">
            <h2 id="shinsei" className={H2}>同時に申し込む先の候補</h2>
            <p className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-700"><Info size={18} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" /><span>私たちは1つ目で落ちた2日後に、2つの銀行へ同じ日に申し込み、1つが通りました。</span></p>
            <HoujinExit
              lpId={LP_ID} partner="raksulBank" position="shinsei" lead="最短当日の条件がそろう会社の申込先の候補"
              note="ラクスルバンクの最短当日は、代表者と取引責任者が同じ人で、スマートフォンで本人確認する場合です。銀行の休業日や審査の状況によっては当日になりません。口座はGMOあおぞらネット銀行のラクスルバンク支店で、審査もGMOあおぞらネット銀行が行います。私たちはGMOあおぞらネット銀行に直接申し込んで落ちています。GMOあおぞらネット銀行で落ちたことがある会社は、同じ銀行の審査になると知ったうえで選んでください。"
            />
            <p className={SRC}>出典：{src(['raksul30', 'raksul33'])}（{CHECKED} 確認）</p>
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
          <p className={`${SRC} mt-1`}>出典：{src(['gmo', 'raksul30', 'raksul33', 'paypay', 'docomo', 'trunk', 'mizuho'])}（{CHECKED} 確認）・運営会社の2026年11月の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/kouza-kaisetsu-kikan', title: '法人口座の開設期間', sub: '最短当日が延びる理由と、19日の経過' },
          { href: '/guide/houjin/shinsa-ochita-tsugi', title: '審査に落ちたら次は', sub: '3つの銀行に申し込んで1つ通った実例' },
          { href: '/guide/houjin/kouza-tsukurenai', title: '法人口座が作れない・審査に落ちた', sub: '申込前のチェック表' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote />
        <p className="text-[11px] leading-relaxed text-slate-400">
          銀行の案内は、公式の記載（{CHECKED} 確認）をもとにしています。実例は運営会社（BlueAdventures合同会社）の2026年11月の申込です。銀行は案内を変えることがあり、審査の結果と日数は会社ごとに違います。最終更新：2026年12月3日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
