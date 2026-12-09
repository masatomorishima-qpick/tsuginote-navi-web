import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, Building2, FileSignature, Landmark, RefreshCw, Stamp } from 'lucide-react';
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
 * アフィリエイト・ブログを法人化したあとの手続き（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら、副業のブログ・アフィリエイトを1人の会社にした人。
 *   設立のあと、紹介料の受け取りを会社の名義に変えようとして、会社の口座と会社の印鑑でつまずく。読者の次の行動＝法人口座の申込。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 確認）：アフィリエイト 法人化 70／ブログ 法人化 40。
 *   数字なし：a8 法人 名義変更・法人 印鑑 作らない。
 * 上位（12/9）：マネーフォワード・税理士ドットコムの相談など、法人化の損得（税金）が中心。
 *   名義変更は個人のブログが書いているが、電子で設立して印鑑を作らず、名義変更で印鑑を求められた実例はない。
 * 体験は houjin-plan.md「実体験の事実」だけ（法人印を作っていない・A8 の回答はオーナー 12/9 10:50 了承）。
 * 名義変更と口座の決まりは A8.net ヘルプ・Google アドセンス ヘルプ・法務省の記載だけ（12/9 確認）。
 * 出口：銀行の口座（BANK_EXIT。振込先にする会社の口座）。
 */
const LP_ID = 'guide-houjin-affiliate-houjinka';
const PATH = '/guide/houjin/affiliate-houjinka';
const CHECKED = '2026/12/09';
const TITLE = 'アフィリエイト・ブログを法人化したらやること｜名義変更と法人口座、印鑑でつまずいた実例';
const DESCRIPTION = 'アフィリエイト・ブログを法人化したあとの手続き。A8.net は案内では代表取締役として法人化した場合に名義を変えられ、振込先は本人名義の口座だけ。Google アドセンスは個人用と組織用をあとから変えられず、変えるなら新しいアカウントを作る。電子申請で合同会社を作り、会社の印鑑を作らなかったため、A8.net の名義変更で印鑑が必須と回答された実例も。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  a8Houjin: { name: 'A8.netヘルプ「個人事業を法人化した場合、アカウントを法人登録に変更できますか？」', url: 'https://support.a8.net/a8/as/faq/2013/10/post_169.html' },
  a8Kouza: { name: 'A8.netヘルプ「登録する口座には何か注意が必要ですか？」', url: 'https://support.a8.net/a8/as/faq/2008/09/post_80.html' },
  adsense: { name: 'Google アドセンス ヘルプ「AdSense アカウントの種類を確認する」', url: 'https://support.google.com/adsense/answer/10163?hl=ja' },
  mojInkan: { name: '法務省「商業登記規則が改正され，オンライン申請がより便利になりました（令和３年２月１５日から）」', url: 'https://www.moj.go.jp/MINJI/minji06_00070.html' },
} as const;
type K = keyof typeof S;

/** 法人化したあとの順番 */
const JUNBAN = [
  { icon: Landmark, h: '会社の口座を作る', s: 'A8.net の振込先は本人名義の口座だけ', id: 'kouza' },
  { icon: Stamp, h: '会社の印鑑を用意する', s: '電子申請で設立した人は、作っていないことがある。A8.net では名義変更に必須と回答された', id: 'inkan' },
  { icon: RefreshCw, h: '紹介料の受け取りを会社の名義に変える', s: 'アフィリエイトの会社（A8.net など）ごとに、決まりと手続きが違う', id: 'meigi' },
] as const;

/** 公式の案内（12/9 確認） */
const ASP = [
  {
    name: 'A8.net',
    ok: '条件つき',
    rows: [
      '案内で変更できるとしているのは、登録した本人が「代表取締役として法人化された場合」だけ。それ以外の場合は受け付けていない',
      '合同会社の代表社員が対象かは、案内に書かれていない。私たちは合同会社の代表社員として申し出て、会社の印鑑が必須と回答された（2026年12月8日）',
      '管理画面の「会員情報の修正」から申請用のファイルを取り、書類をそろえてメールで送る',
      '一度会社の名義にしたら、個人に戻せない',
      '振込先は本人名義の口座だけ。家族など、ほかの人の名義の口座は登録できない',
    ],
    src: ['a8Houjin', 'a8Kouza'] as K[],
  },
  {
    name: 'Google アドセンス',
    ok: '変えられない',
    rows: [
      '個人用と組織用（ビジネス用）の種類は、あとから変えられない',
      '変える必要があるときは、今のアカウントの利用を止めて、新しいアカウントを作る',
    ],
    src: ['adsense'] as K[],
  },
];

/** 私たちの記録（houjin-plan.md「実体験の事実」） */
const JITSUREI = [
  { icon: Building2, h: '法人化で決めたこと', s: '会社員を続け、役員報酬0円、資本金50万円。2026年10月28日に合同会社を設立。登記は電子申請で、会社の印鑑は作らなかった' },
  { icon: Landmark, h: '口座は3つの銀行に申し込み、1つ通った', s: 'GMOあおぞらネット銀行には、事業の中身としてアドセンスとアクセストレードの明細（2つとも個人の名義）を出し、審査に通らなかった。理由の説明はなく、明細の名義が理由かは分からない。通ったのは PayPay銀行で、設立から19日後' },
  { icon: Stamp, h: 'A8.net の名義変更で、会社の印鑑を求められた', s: '会社の名義に変える手続きを申し出たところ、会社の印鑑（法人印）が必須と回答された（2026年12月8日）。法務局に届け出た印鑑でなければいけないかなど、詳しい条件は確かめているところ。12月9日の時点では、まだ会社の名義に変わっていない' },
] as const;

const FAQS = [
  { q: 'アフィリエイトの登録を個人から会社の名義に変えられますか？', a: 'A8.net の案内では、登録した本人が「代表取締役として法人化された場合」に変えられます。合同会社の代表社員が対象かは書かれていないので、申し出る前に A8.net に確かめてください（私たちは合同会社で申し出て、会社の印鑑が必須と回答されました）。一度会社の名義にすると、個人に戻せません。ほかのアフィリエイトの会社は、それぞれの案内で確かめてください。' },
  { q: 'ブログのアドセンスは会社の名義に変えられますか？', a: 'Google アドセンス ヘルプでは、個人用と組織用の種類はあとから変えられません。変える必要があるときは、今のアカウントの利用を止めて、新しいアカウントを作る必要があります。' },
  { q: '振込先は個人の口座のままでいいですか？', a: 'A8.net の案内では、振込先は本人名義の口座だけで、家族などほかの人の名義の口座は登録できません。会社の名義に変えるなら、会社の口座を用意しておきます。私たちは設立から19日で口座の審査に通りました。' },
  { q: '会社の印鑑を作らずに法人化できますか？', a: 'オンライン（電子申請）で登記を申請するなら、登記所に印鑑を出さなくても設立できます（法務省の案内では、2021年2月15日から任意）。ただし私たちは、A8.net の名義変更で会社の印鑑が必須と回答されました。法務局に届け出た印鑑でなければいけないかは、確かめているところです。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: 'アフィリエイトの法人化' }, datePublished: '2026-12-09T15:00:00+09:00', dateModified: '2026-12-09T15:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: 'アフィリエイト・ブログを法人化したら', item: `${SITE_URL}${PATH}` },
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
          <span>アフィリエイト・ブログを法人化したら</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">公式の案内と、2026年に法人化した記録</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">アフィリエイト・<br />ブログを<br />法人化したら<br />やること<br /><span className="text-[19px] text-orange-600">名義変更と法人口座、印鑑の実例</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '会社の口座', s: 'A8.net の振込先は本人名義だけ' },
              { big: '変更不可', s: 'アドセンスは種類を変えられない' },
              { big: '印鑑', s: 'A8.net の名義変更で会社の印鑑が必須と回答された' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[19px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            法人化したあとは、紹介料の受け取りを会社の名義に変えます。A8.net の振込先は本人名義の口座だけなので、会社の名義に変えるなら、会社の口座も用意しておきます。Google アドセンスは個人用と組織用をあとから変えられず、変えるなら新しいアカウントを作ります。私たちは電子申請で会社を作り、会社の印鑑は作りませんでした。そのため A8.net の名義変更で印鑑が必須と回答され、手続きが止まっています。
          </p>
        </section>

        <section className={SECTION} aria-labelledby="junban">
          <h2 id="junban" className={H2}>アフィリエイトを法人化したあとの順番</h2>
          <ol className="grid gap-2">
            {JUNBAN.map((k, i) => {
              const body = (
                <>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-black text-white">{i + 1}</span>
                  <span className="flex flex-1 flex-col gap-0.5"><span className="flex items-center gap-1.5 text-[14px] font-black text-slate-900"><k.icon size={16} className="text-sky-700" aria-hidden="true" />{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
                  <ArrowRight size={16} className="mt-1 shrink-0 text-sky-700" aria-hidden="true" />
                </>
              );
              const href = k.id === 'kouza' && !hasExit ? '/guide/houjin/kouza-sokujitsu' : `#${k.id}`;
              return (
                <li key={k.h}>
                  <Link href={href} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200 hover:ring-slate-300">{body}</Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={SECTION} aria-labelledby="meigi">
          <h2 id="meigi" className={H2}>名義変更の決まり</h2>
          <div className="grid gap-3">
            {ASP.map((a) => (
              <div key={a.name} className="flex flex-col gap-2.5 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[15px] font-black text-slate-900"><FileSignature size={18} className="text-sky-700" aria-hidden="true" />{a.name}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-black ${a.ok === '条件つき' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{a.ok}</span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {a.rows.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-700"><span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />{r}</li>
                  ))}
                </ul>
                <p className={SRC}>出典：{src(a.src)}（{CHECKED} 確認）</p>
              </div>
            ))}
          </div>
          <p className="text-[12px] leading-relaxed text-slate-500">ほかのアフィリエイトの会社は、それぞれの案内で確かめてください。</p>
        </section>

        <section className={SECTION} aria-labelledby="jitsurei">
          <h2 id="jitsurei" className={H2}>私たちの記録</h2>
          <p className="text-[13px] leading-relaxed text-slate-600">個人で運営していたホームページ（アドセンスとアフィリエイトの収入）があり、会社員を続けながら合同会社を作りました。</p>
          <div className="grid gap-2">
            {JITSUREI.map((k) => (
              <div key={k.h} className={`flex items-start gap-3 rounded-2xl p-3.5 ring-1 ${k.icon === Stamp ? 'bg-amber-50 ring-amber-200' : 'bg-white ring-slate-200'}`}>
                <k.icon size={20} className={`mt-0.5 shrink-0 ${k.icon === Stamp ? 'text-amber-600' : 'text-sky-700'}`} aria-hidden="true" />
                <span className="flex flex-col gap-0.5"><span className="text-[14px] font-black text-slate-900">{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </div>
            ))}
          </div>
          <p className={SRC}>運営会社（BlueAdventures合同会社）の2026年10〜12月の記録。</p>
        </section>

        <section className={SECTION} aria-labelledby="inkan">
          <h2 id="inkan" className={H2}>会社の印鑑</h2>
          <p className="flex items-start gap-2 text-[14px] leading-relaxed text-slate-700"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" /><span>設立の登記をオンライン（電子申請）で申請するなら、登記所への印鑑の提出は任意です（2021年2月15日から）。私たちは印鑑を出さずに設立し、会社の印鑑を作っていませんでした。そのあと、A8.net の名義変更で会社の印鑑が必須と回答されました。法務局に届け出た印鑑でなければいけないかなど、詳しい条件は確かめているところです。分かりしだい、このページに書き足します。</span></p>
          <p className={SRC}>出典：{src(['mojInkan'])}（{CHECKED} 確認）</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="kouza">
            <h2 id="kouza" className={H2}>振込先にする会社の口座</h2>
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
          <p className={`${SRC} mt-1`}>出典：{src(['a8Houjin', 'a8Kouza', 'adsense', 'mojInkan'])}（{CHECKED} 確認）・運営会社の2026年10〜12月の記録</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/goudou-setsuritsu-jibunde', title: '合同会社を自分で設立する流れと費用', sub: '会社員が1人で電子申請した実例' },
          { href: '/guide/houjin/setsuritsu-go-yarukoto', title: '会社設立後にやること', sub: '役員報酬0円の合同会社の届出と期限' },
          { href: '/guide/houjin/kouza-hitsuyou-shorui', title: '法人口座の必要書類', sub: '銀行4つの比較と、設立直後の事業内容の資料' },
          { href: '/guide/houjin/kouza-sokujitsu', title: '法人口座を即日・最短で作れる銀行', sub: '銀行ごとの公式の最短日数と条件' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="A8.net・Google・法務省の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          名義変更と口座の決まりは、A8.net・Google アドセンス・法務省の公式の記載（{CHECKED} 確認）をもとにしています。実例は運営会社（BlueAdventures合同会社）の2026年10〜12月の記録です。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
