import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, Building2, Info, Landmark, Mail, Stamp } from 'lucide-react';
import LpHeader from '@/components/lp/LpHeader';
import LpFooter from '@/components/lp/LpFooter';
import LpViewTracker from '@/components/lp/LpViewTracker';
import { KakiteLine, KakiteNote, KAKITE_LD } from '@/components/houjin/Kakite';
import HoujinExit from '@/components/houjin/HoujinExit';
import HoujinExitMini from '@/components/houjin/HoujinExitMini';
import HoujinLinks from '@/components/houjin/HoujinLinks';
import HoujinPartnerSrc from '@/components/houjin/HoujinPartnerSrc';
import { SITE_URL, SITE_NAME, ogImageUrl } from '@/components/loan/LoanArticle';
import { HOUJIN_PARTNERS, BANK_EXIT } from '@/lib/houjin/partners';

/**
 * SBI証券・楽天証券の法人口座の開設（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら1人の会社を作った人（X では「マイクロ法人」）。
 *   設立備忘録で、銀行の口座のあとに証券の法人口座を開く流れがよく出てくる。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 確認）：SBI証券 法人口座 880（競合性 低）・楽天証券 法人口座 880（低）・法人 証券口座 開設 90。
 * 上位（12/9）：SBI証券の自社の案内が大半、ほかに投資の比較サイトと税理士事務所のコラム。
 *   上位に欠けている点：設立直後の会社が「出金先の会社名義の銀行口座」を先に作る必要があること、そこで日数がかかること。
 * 運営会社は証券会社の法人口座に申し込んでいない（最初の画面で明記）。証券の記載は公式だけ（12/9 確認）。
 * 出口：銀行の口座（BANK_EXIT。ドコモSMTBのリンクが入るまではラクスルバンク）。
 */
const LP_ID = 'guide-houjin-shoken-kouza';
const PATH = '/guide/houjin/shoken-houjin-kouza';
const CHECKED = '2026/12/09';
const TITLE = 'SBI証券・楽天証券の法人口座の開設｜必要書類を比較、設立直後は銀行口座が先';
const DESCRIPTION = 'SBI証券と楽天証券の法人口座の必要書類を、公式の案内で比べました。どちらも出金先は会社名義の口座なので、設立直後の会社は銀行の法人口座が先です。SBI証券は会社の実印と印鑑証明書（原本）も必要です。私たちは銀行の口座に、設立から19日かかりました。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  sbiMono: { name: 'SBI証券「口座開設のお申し込みの際にご用意いただくもの（法人のお客さま）」', url: 'https://www.sbisec.co.jp/ETGate/WPLETmgR001Control?OutSide=on&getFlg=on&burl=search_home&cat1=home&cat2=service&dir=service&file=home_sogoaccountmake_hojin.html' },
  sbiJoken: { name: 'SBI証券 よくあるご質問「法人口座の開設条件は何ですか？」', url: 'https://faq.sbisec.co.jp/answer/5ec24967d31ea500111ec1ae/' },
  rakutenMono: { name: '楽天証券「法人口座開設お申込みの際にご用意いただくもの」', url: 'https://www.rakuten-sec.co.jp/web/corporate/account-flow/item.html' },
  rakutenShukkin: { name: '楽天証券「通常出金（円貨出金）」', url: 'https://www.rakuten-sec.co.jp/web/service/pay/disbursement.html' },
  rakutenFlow: { name: '楽天証券「取引をはじめるには（法人口座開設）」', url: 'https://www.rakuten-sec.co.jp/web/corporate/account-flow/' },
  moj: { name: '法務省「商業登記規則が改正され，オンライン申請がより便利になりました（令和３年２月１５日から）」', url: 'https://www.moj.go.jp/MINJI/minji06_00070.html' },
  houmukyoku: { name: '法務局「会社・法人代表者の印鑑証明書を取得したい方」', url: 'https://houmukyoku.moj.go.jp/homu/shomeisho_000003.html' },
} as const;
type K = keyof typeof S;

/** 公式の記載（12/9 確認）。sbi・rakuten が空なら「記載を見つけられなかった」 */
const HIKAKU: { h: string; icon: typeof Landmark; sbi: string; rakuten: string; src: K[] }[] = [
  { h: '出金先の銀行口座', icon: Landmark, sbi: '法人名義の口座を必ず指定', rakuten: '本人名義の口座にだけ出金できる', src: ['sbiMono', 'rakutenShukkin'] },
  { h: '会社の書類', icon: Building2, sbi: '商業登記簿謄本（原本）と、法人の印鑑証明書（原本。SBI証券に届いた時点で発行から6か月以内）', rakuten: '履歴事項全部証明書（＝商業登記簿謄本）の原本。発行から6か月以内', src: ['sbiMono', 'rakutenMono'] },
  { h: '代表者などの本人確認書類', icon: Info, sbi: '代表者の本人確認書類2種類（コピー可・今の住所が載っているもの）', rakuten: '取引責任者の本人確認書類1点（コピー可）', src: ['sbiMono', 'rakutenMono'] },
  { h: '印鑑', icon: Stamp, sbi: '代表印鑑（実印）と届出印（証券会社に届ける印鑑）。シャチハタ印・縁なし印は不可', rakuten: '届出印（実印も可）。スタンプ印・ゴム印は不可。紙の申込書に押して郵送する', src: ['sbiMono', 'rakutenMono'] },
  { h: 'そのほかの条件', icon: Mail, sbi: '登記の本店で郵便を受け取れること。会社の固定電話（ない場合は、会社名義か代表者名義の携帯電話など直通の電話）。1つの会社に1口座', rakuten: '日本で商業登記をした法人（株式会社・有限会社など。合同会社の名前は挙がっていない）。法人番号と実質的支配者を届ける。審査で決算書を求められることがある。審査は1〜2週間ほど。登記の住所で業務の確認が難しいと、取引が制限されることがある', src: ['sbiJoken', 'rakutenFlow'] },
];

/** 設立直後の会社がつまずきやすい順番（公式の記載から） */
const JUNBAN = [
  { h: '会社名義の銀行口座が先', s: 'どちらの証券会社も、出金先は会社名義の口座です。銀行の法人口座は審査があり、日数がかかることがあります。', tone: 'warn' },
  { h: '会社の実印と印鑑証明書（SBI証券）', s: 'SBI証券は、代表印鑑（実印）と法人の印鑑証明書（原本）を求めています。印鑑証明書は、法務局に会社の印鑑を出した人が取るものです。オンラインで登記した会社は印鑑の提出が任意なので、出していない場合は、先に印鑑を作って法務局に届け出ます。', tone: 'warn' },
  { h: '本店がバーチャルオフィスなら郵便に注意', s: 'SBI証券は、登記の本店で郵便を受け取れることを条件にしています。楽天証券は申込書とログインの案内を郵便で送り、登記の住所で業務の確認が難しいと取引が制限されることがあるとしています。転送の回数や、受け取れる郵便の種類を確かめます。', tone: 'info' },
] as const;

/** 私たちの銀行の申込（houjin-plan.md「実体験の事実」） */
const KEIKA = [
  { d: '10/28', t: '会社を設立', tone: 'base' },
  { d: '11/7', t: 'GMOあおぞらネット銀行に申込 → 11/10 見合わせ', tone: 'ng' },
  { d: '11/12', t: 'ドコモSMTBネット銀行とPayPay銀行に申込', tone: 'base' },
  { d: '11/13', t: 'PayPay銀行：法人の住所が登記と違い止まる → 申し込み直し', tone: 'ng' },
  { d: '11/16', t: 'ドコモSMTBは見合わせ、PayPay銀行は審査に通る（設立から19日）', tone: 'ok' },
] as const;

const FAQS = [
  { q: 'SBI証券の法人口座を開くのに必要な書類は何ですか？', a: 'SBI証券の公式の案内では、代表印鑑（実印）、届出印、出金先の法人名義の銀行口座、法人の印鑑証明書（原本。SBI証券に届いた時点で発行から6か月以内）、商業登記簿謄本（原本）、代表者個人の本人確認書類2種類（コピー可・今の住所が載っているもの）です（2026年12月9日 確認）。' },
  { q: '楽天証券の法人口座を開くのに必要な書類は何ですか？', a: '楽天証券の公式の案内では、郵送で届く法人口座開設申込書に記入・捺印し、届出印、入金と出金に使う銀行口座、履歴事項全部証明書（原本・発行から6か月以内）、取引責任者の本人確認書類1点（コピー可）を用意します。出金は本人名義の口座にだけできます。審査で決算書を求められることがあります（2026年12月9日 確認）。' },
  { q: '代表者個人の銀行口座を出金先にできますか？', a: 'できません。SBI証券は法人名義の口座を指定するよう求めています。楽天証券も出金は本人名義の口座だけで、法人口座の本人は会社です。会社の口座を先に作る必要があります。' },
  { q: 'このページを書いた会社は、証券の法人口座を開いていますか？', a: '開いていません。私たちはSBI証券・楽天証券の法人口座には申し込んでいません。このページの証券会社の記載は、公式の案内だけです。銀行の法人口座は、設立から19日でPayPay銀行の審査に通りました。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '証券会社の法人口座' }, mentions: ['SBI証券', '楽天証券'], datePublished: '2026-12-09T13:00:00+09:00', dateModified: '2026-12-09T13:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: 'SBI証券・楽天証券の法人口座', item: `${SITE_URL}${PATH}` },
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
          <span>証券会社の法人口座</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">2社の公式の記載を比べました</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">SBI証券・楽天証券の<br />法人口座の開設<br /><span className="text-[19px] text-orange-600">必要書類を比較<br />設立直後は銀行口座が先</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '会社名義', s: '2社とも、出金先は会社の口座' },
              { big: '原本', s: '登記簿謄本はコピー不可' },
              { big: '実印', s: 'SBI証券は会社の実印と印鑑証明書も' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            SBI証券は出金先に法人名義の口座を指定するよう求め、楽天証券も出金は口座の名義人（法人口座なら会社）の口座にだけとしています。銀行の法人口座がまだない会社は、銀行が先です。SBI証券は、会社の実印と印鑑証明書（原本）も求めています。
          </p>
          <p className="flex items-start gap-2 rounded-2xl bg-slate-100 p-3.5 text-[12px] leading-relaxed text-slate-600">
            <Info size={16} className="mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span>私たちはSBI証券・楽天証券の法人口座には申し込んでいません。証券会社の記載は、公式の案内だけです。銀行の法人口座は、3つの銀行に申し込み、審査に通ったのは1つでした。</span>
          </p>
        </section>

        <section className={SECTION} aria-labelledby="shorui">
          <h2 id="shorui" className={H2}>必要書類と条件（2社の比較）</h2>
          <div className="grid gap-2">
            {HIKAKU.map((r) => (
              <div key={r.h} className="flex flex-col gap-2 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <span className="flex items-center gap-2 text-[15px] font-black text-slate-900"><r.icon size={18} className="text-sky-700" aria-hidden="true" />{r.h}</span>
                <dl className="grid grid-cols-[4.5em_1fr] gap-x-2 gap-y-1.5 text-[13px] leading-relaxed">
                  <dt className="font-bold text-slate-500">SBI証券</dt><dd className="text-slate-800">{r.sbi}</dd>
                  <dt className="font-bold text-slate-500">楽天証券</dt><dd className="text-slate-800">{r.rakuten}</dd>
                </dl>
                <p className={SRC}>出典：{src(r.src)}</p>
              </div>
            ))}
          </div>
          <p className={SRC}>（{CHECKED} 確認）。証券会社は案内を変えることがあります。申し込む前に、公式のページで確かめてください。</p>
        </section>

        {hasExit && (
          <div className="flex flex-col gap-10">
            <p className="text-[13px] font-bold text-slate-700">銀行の法人口座がまだの会社へ（証券口座の出金先になる口座）</p>
            <HoujinExitMini lpId={LP_ID} partner={BANK_EXIT} />
          </div>
        )}

        <section className={SECTION} aria-labelledby="junban">
          <h2 id="junban" className={H2}>設立直後につまずきやすい所</h2>
          <div className="grid gap-2">
            {JUNBAN.map((k, i) => (
              <div key={k.h} className={`flex items-start gap-3 rounded-2xl p-3.5 ring-1 ${k.tone === 'warn' ? 'bg-amber-50 ring-amber-200' : 'bg-white ring-slate-200'}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-black text-white">{i + 1}</span>
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <p className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-700"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" /><span>バーチャルオフィスの郵便の注意は、<Link href="/guide/houjin/kouza-virtual-office" className={A}>法人口座とバーチャルオフィスのページ</Link>にまとめています。</span></p>
          <p className={SRC}>出典：{src(['sbiMono', 'sbiJoken', 'rakutenMono', 'rakutenFlow', 'rakutenShukkin', 'moj', 'houmukyoku'])}（{CHECKED} 確認）</p>
        </section>

        <section className={SECTION} aria-labelledby="ginko">
          <h2 id="ginko" className={H2}>銀行の法人口座がまだの会社へ</h2>
          <p className="text-[14px] leading-relaxed text-slate-700">私たちの会社は、設立から銀行の審査に通るまで19日かかりました。1つ目の結果を待ってから次に申し込んだので、その分も延びています。</p>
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
          <Link href="/guide/houjin/kouza-sokujitsu" className="flex items-center gap-1 text-[13px] font-bold text-sky-800 underline underline-offset-2">法人口座を即日・最短で作れる銀行と条件<ArrowRight size={14} aria-hidden="true" /></Link>
          {hasExit && (
            <>
              <HoujinExit
                lpId={LP_ID} partner={BANK_EXIT} position="ginko" lead="証券口座の出金先にする、会社の銀行口座"
                note={BANK_EXIT === 'docomoBank' ? HOUJIN_PARTNERS.docomoBank.exitNote : '口座はGMOあおぞらネット銀行のラクスルバンク支店で、審査も同じ銀行が行います。私たちはGMOあおぞらネット銀行に直接申し込んで落ちました。そこで落ちたことがある会社は、同じ審査になると知ったうえで選んでください。'}
              />
              <HoujinPartnerSrc partner={BANK_EXIT} className={SRC} linkClassName={A} />
            </>
          )}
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
          <p className={`${SRC} mt-1`}>出典：{src(['sbiMono', 'sbiJoken', 'rakutenMono', 'rakutenFlow', 'rakutenShukkin'])}（{CHECKED} 確認）・運営会社の2026年11月の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/kouza-hitsuyou-shorui', title: '法人口座の開設に必要な書類一覧', sub: '銀行4つの比較' },
          { href: '/guide/houjin/kouza-sokujitsu', title: '法人口座を即日・最短で作れる銀行', sub: '銀行ごとの公式の最短日数と条件' },
          { href: '/guide/houjin/rireki-jikou-shoumeisho', title: '履歴事項全部証明書の取り方', sub: '2026年4月からの手数料と、法人口座の申込で必要な銀行' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="銀行の申込の記録と、証券会社・法務局の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          証券会社の案内は、公式の記載（{CHECKED} 確認）をもとにしています。運営会社は証券会社の法人口座に申し込んでいません。銀行の実例は運営会社（BlueAdventures合同会社）の2026年11月の申込です。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
