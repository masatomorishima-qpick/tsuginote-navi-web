import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Briefcase, CheckCircle2, FileText, Globe, Landmark, Layers, UserCheck, Wallet, XCircle } from 'lucide-react';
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
 * 合同会社の法人口座開設（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら1人の合同会社を作った人。設立した次の行動が法人口座の申込。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 13時）：合同会社 口座開設 70（高）／合同会社 銀行口座 70（中）／
 *   合同会社 法人口座 30（高）／合同会社 法人口座 おすすめ 20（高）／合同会社 口座開設 必要書類 20（高）。
 *   合同会社 口座名義 170（低）は /guide/houjin/goudou-kouza-meigi が受ける（ここからはリンクだけ）。
 * サーチコンソール（28日、12/9）：「合同会社」を含む言葉で口座開設に当たるページはない。
 * 上位（12/9）：創業手帳・みずほ銀行の解説・お名前.com など。みずほ銀行の記事は「法人形態で申込方法と審査の流れは変わらない」。
 *   合同会社が実際にネット銀行3つに申し込んだ日付つきの記録はない。
 * 決まりは銀行の公式の記載だけ（みずほ銀行 12/9 確認）。体験は houjin-plan.md「実体験の事実」だけ。
 * 出口：銀行の口座（BANK_EXIT）。
 */
const LP_ID = 'guide-houjin-goudou-houjin-kouza';
const PATH = '/guide/houjin/goudou-houjin-kouza';
const CHECKED = '2026/12/09';
const TITLE = '合同会社の法人口座開設｜審査の流れは株式会社と同じ、ネット銀行3つに申し込んだ記録';
const DESCRIPTION = '合同会社の法人口座開設は、みずほ銀行の案内では申込方法と審査の流れが株式会社と変わらず、合同会社であることだけで通りにくくはならない。ただし合同会社だとネットで申し込めない銀行もある。設立直後の合同会社がネット銀行3つに申し込み、1つ通った記録と、社名・住所・口座名義で気をつける所。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  mizuho: { name: 'みずほ銀行「合同会社も法人口座を作れる！審査のポイントや口座開設のメリットを解説」', url: 'https://www.mizuhobank.co.jp/corporate/account/tips/topic_96.html' },
} as const;
type K = keyof typeof S;

/** みずほ銀行の案内（12/9 確認） */
const KOUSHIKI = [
  { icon: Landmark, h: '審査の流れは株式会社と同じ', s: '法人口座の申込方法や審査の流れに、法人の形態による違いはない' },
  { icon: CheckCircle2, h: '合同会社というだけで不利にならない', s: '「合同会社であること」だけの理由で、審査に通りにくいことはない' },
  { icon: Globe, h: 'ただし、ネットで申し込めない銀行も', s: '金融機関によっては、合同会社だとネットで申し込めない場合がある。先に確かめる' },
] as const;

/** 合同会社の口座開設の必要書類（みずほ銀行の記載だけ） */
const SHORUI = [
  { icon: FileText, h: '登記事項証明書', s: '履歴事項全部証明書など。多くの銀行で出す' },
  { icon: UserCheck, h: '実質的支配者が確かめられる書類', s: '多くの銀行で出す' },
  { icon: Briefcase, h: '事業の実態が分かる資料', s: '発注書・業務委託契約書・許認可の書類。ホームページやパンフレットも効果的' },
  { icon: Wallet, h: '資本金の出どころが分かる書類', s: '通帳のコピー、振込明細書など' },
] as const;

const GINKO = [
  { href: '/guide/houjin/gmo-aozora-shinsa', bank: 'GMOあおぞらネット銀行', when: '11/7 申込 → 11/10 見合わせ（審査に通らず）', ok: false },
  { href: '/guide/houjin/docomo-smtb-shinsa', bank: 'ドコモSMTBネット銀行（旧 住信SBIネット銀行）', when: '11/12 申込 → 11/16 見合わせ（審査に通らず）。申込の社名の英字が1文字抜けていた（理由は知らされていない）', ok: false },
  { href: '/guide/houjin/paypay-houjin-kouza', bank: 'PayPay銀行', when: '11/12 申込 → 会社の住所に自宅を入れて止まり、申し込み直し → 11/16 通過（設立から19日後）', ok: true },
] as const;

const FAQS = [
  { q: '合同会社でも法人口座は作れますか？', a: '作れます。みずほ銀行の案内では、法人口座の申込方法や審査の流れに、法人の形態による違いはありません。私たちの合同会社は、ネット銀行3つに申し込み、PayPay銀行の審査に設立から19日後に通りました。' },
  { q: '合同会社は審査に通りにくいですか？', a: 'みずほ銀行の案内では、「合同会社であること」だけの理由で審査に通りにくいことはありません。審査の項目は多く、法人の形態や資本金だけでは判断せず、事業の実態や代表者の信用情報などをまとめて見るとしています。' },
  { q: '合同会社におすすめの法人口座はどこですか？', a: '会社によって合う銀行は違うため、1つには決められません。選ぶときは、合同会社でもネットから申し込めるかを公式の案内で先に確かめ（みずほ銀行は、合同会社だとネットで申し込めない銀行もあるとしています）、2つ以上に同時に申し込むと、結果を待つ日数を減らせます。私たちはネット銀行3つに申し込み、PayPay銀行の審査に通りました。' },
  { q: '合同会社の口座開設に必要な書類は何ですか？', a: 'みずほ銀行は、多くの銀行で登記事項証明書（履歴事項全部証明書など）と、実質的支配者を確かめられる書類が要るとしています。事業の実態を示す資料（発注書・業務委託契約書・許認可の書類、ホームページやパンフレット）や、資本金の出どころが分かる書類（通帳のコピー・振込明細書など）も挙げています。求められる書類は銀行ごとに違い、4つの銀行の一覧は「法人口座の必要書類」のページにまとめています。' },
  { q: '合同会社の口座名義はどう書きますか？', a: 'カナの口座名義では合同会社を「ド」と略し、社名の前なら「ド）」、後ろなら「（ド」です。詳しくは「合同会社の口座名義の書き方」のページにまとめています。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '合同会社の法人口座開設' }, datePublished: '2026-12-09T23:00:00+09:00', dateModified: '2026-12-09T23:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: '合同会社の法人口座開設', item: `${SITE_URL}${PATH}` },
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
          <span>合同会社の法人口座開設</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">銀行の公式の案内と、設立直後の合同会社の申込の記録</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">合同会社の<br />法人口座開設<br /><span className="text-[19px] text-orange-600">ネット銀行3つに申し込んだ記録</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '同じ', s: '審査の流れは株式会社と同じ' },
              { big: '1つ', s: '3つの銀行に申し込み、通った数' },
              { big: '19日', s: '設立から審査に通るまで' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            合同会社でも、会社名義の銀行口座（法人口座）は作れます。みずほ銀行の案内では、申込方法と審査の流れは法人の形態で変わらず、合同会社であることだけで通りにくくはなりません。ただし、合同会社だとネットで申し込めない銀行もあります。私たちの合同会社はネット銀行3つに申し込み、通ったのは1つ、設立から19日後でした。
          </p>
        </section>

        <section className={SECTION} aria-labelledby="koushiki">
          <h2 id="koushiki" className={H2}>合同会社の口座開設と審査</h2>
          <div className="grid gap-2">
            {KOUSHIKI.map((k) => (
              <div key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <k.icon size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">みずほ銀行は、審査では法人の形態や資本金だけで判断せず、事業の実態や代表者の信用情報などをまとめて見るとしています。</p>
          <p className={SRC}>出典：{src(['mizuho'])}（{CHECKED} 確認）</p>
        </section>

        <section className={SECTION} aria-labelledby="shorui">
          <h2 id="shorui" className={H2}>合同会社の口座開設の必要書類</h2>
          <div className="grid gap-2">
            {SHORUI.map((k) => (
              <div key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <k.icon size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">求められる書類は銀行ごとに違います。4つの銀行の比べは<Link href="/guide/houjin/kouza-hitsuyou-shorui" className={A}>「法人口座の必要書類」</Link>のページにまとめています。</p>
          <p className={SRC}>出典：{src(['mizuho'])}（{CHECKED} 確認）</p>
        </section>

        <section className={SECTION} aria-labelledby="kiroku">
          <h2 id="kiroku" className={H2}>合同会社でネット銀行3つに申し込んだ結果</h2>
          <div className="grid gap-2">
            {GINKO.map((g) => (
              <Link key={g.href} href={g.href} className={`flex items-center gap-3 rounded-2xl p-3.5 ring-1 ${g.ok ? 'bg-emerald-50 ring-emerald-200' : 'bg-rose-50 ring-rose-200'}`}>
                {g.ok ? <CheckCircle2 size={22} className="shrink-0 text-emerald-600" aria-hidden="true" /> : <XCircle size={22} className="shrink-0 text-rose-600" aria-hidden="true" />}
                <span className="flex flex-1 flex-col gap-0.5"><span className="text-[15px] font-black text-slate-900">{g.bank}</span><span className="text-[12px] text-slate-600">{g.when}</span></span>
                <ArrowRight size={18} className="shrink-0 text-sky-700" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">3つともネット銀行です。1つ目が見合わせ（審査に通らず）になった2日後に、残りの2つへ同じ日に申し込みました。</p>
          <Link href="/guide/houjin/goudou-kouza-meigi" className="flex items-center gap-1 text-[13px] font-bold text-sky-800 underline underline-offset-2">申込の社名・住所の入れ方と、口座名義のカナ（「ド）」）<ArrowRight size={14} aria-hidden="true" /></Link>
          <p className={SRC}>運営会社（BlueAdventures合同会社、2026年10月28日設立・資本金50万円・本店はバーチャルオフィス）の2026年11月の記録</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="kouza">
            <h2 id="kouza" className={H2}>合同会社の法人口座の選び方</h2>
            <ul className="grid gap-2">
              <li className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200"><Globe size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" /><span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">ネットで申し込めるか</span><span className="text-[12px] leading-relaxed text-slate-600">合同会社だとネットで申し込めない銀行もある（みずほ銀行）。公式の案内で先に確かめる</span></span></li>
              <li className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200"><Layers size={20} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" /><span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">2つ以上に同時に</span><span className="text-[12px] leading-relaxed text-slate-600">振り返ると、1つ目の結果を待った5日間（11/7〜11/12）は、最初から2つ以上に同時に申し込めば要らなかった</span></span></li>
            </ul>
            <HoujinExit
              lpId={LP_ID} partner={BANK_EXIT} position="kouza" lead="ほかの銀行と同時に申し込む先の候補"
              note={BANK_EXIT === 'docomoBank' ? HOUJIN_PARTNERS.docomoBank.exitNote : '口座はGMOあおぞらネット銀行のラクスルバンク支店で、審査も同じ銀行が行います。私たちはGMOあおぞらネット銀行に直接申し込んで通りませんでした。GMOあおぞらネット銀行にまだ申し込んでいない会社が、ほかの銀行と同時に申し込む先の一つとして載せています。'}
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
          <p className={`${SRC} mt-1`}>出典：{src(['mizuho'])}（{CHECKED} 確認）・運営会社の2026年11月の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/goudou-kouza-meigi', title: '合同会社の口座名義の書き方', sub: 'カナは「ド）」、申込は登記どおり' },
          { href: '/guide/houjin/kouza-hitsuyou-shorui', title: '法人口座の必要書類', sub: '銀行4つの比較と、設立直後の事業内容の資料' },
          { href: '/guide/houjin/fukugyou-houjinka', title: '副業の法人化', sub: '会社員のまま合同会社を設立した記録と日数' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="銀行の申込の記録と、みずほ銀行の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          審査の考え方は、みずほ銀行の公式の記載（{CHECKED} 確認）をもとにしています。審査の基準は銀行ごとに違います。実例は運営会社（BlueAdventures合同会社）の2026年11月の申込です。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
