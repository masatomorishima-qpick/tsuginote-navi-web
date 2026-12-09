import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Bell, Briefcase, Building2, CircleDollarSign, FileText, Scale, ShieldCheck } from 'lucide-react';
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
 * 役員報酬0円と社会保険（2026-12-09 作成）。
 * N1（docs/houjin-plan.md「N1」）：会社員を続けながら1人の会社を作った人。役員報酬0円で始め、社会保険は本業のまま。
 *   気になるのは「0円でも手続きが要るか」「払い始めたら本業の会社に分かるか」。
 * 受ける言葉（キーワードプランナー 2025/11〜2026/10 の月平均、12/9 確認）：役員報酬 0円 社会保険 90（競り合い 低）。
 * 上位（12/9）：人事の相談サイト・税理士ドットコムの相談・freee・創業手帳。相談の答えが中心で、日本年金機構の記載を並べて、
 *   会社員が0円で始めた実例と、払い始めたときの届出（2つの会社で加入、それぞれの会社に通知）を1枚で示したものがない。
 * 既存の設立後にやることのページは、この言葉で表示されていない（サーチコンソール 28日、12/9）。
 * 体験は houjin-plan.md「実体験の事実」だけ（役員報酬0円・本業の社会保険のまま）。決まりは日本年金機構の記載だけ（12/9 確認）。
 * 出口：銀行の口座（BANK_EXIT。役員報酬を払う会社の口座）。
 */
const LP_ID = 'guide-houjin-yakuin-zero-shakaihoken';
const PATH = '/guide/houjin/yakuin-housyu-zero-shakaihoken';
const CHECKED = '2026/12/09';
const TITLE = '役員報酬0円の社会保険はどうなる？｜会社員のまま合同会社を作った実例と、払い始めたときの届出';
const DESCRIPTION = '役員報酬0円の社会保険を、日本年金機構の案内で整理しました。法人は代表1人でも、常に人を使用していれば加入が義務です。被保険者は、働いた対価として給与などを受ける人です。役員報酬を払い始めたら、本業の会社と自分の会社の両方で加入する届出が要り、決まった保険料などは両方の会社に通知されます。会社員のまま0円で始めた実例つき。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const S = {
  hihoken: { name: '日本年金機構「適用事業所と被保険者」', url: 'https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150518.html' },
  shinki: { name: '日本年金機構「新規適用の手続き」', url: 'https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150311.html' },
  niijo: { name: '日本年金機構 年金Q&A（新たに設立した法人事業所の社会保険の加入手続き）', url: 'https://www.nenkin.go.jp/section/faq/kounen/jigyonushi/niijokinmu.html' },
  fukusu: { name: '日本年金機構「複数の事業所に雇用されるようになったときの手続き」', url: 'https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20131022.html' },
} as const;
type K = keyof typeof S;

/** 払い始めたときの届出（日本年金機構） */
const TODOKE = [
  { h: '新規適用届', who: '代表として出す', when: '加入の要件を満たしてから5日以内', s: '自分の会社が社会保険に加入する届出' },
  { h: '資格取得届', who: '代表として出す', when: '期限は年金事務所で確認', s: '代表が自分の会社の被保険者になる届出' },
  { h: '被保険者所属選択・二以上事業所勤務届', who: '個人として出す', when: '2つの会社で加入することになってから10日以内', s: '本業と自分の会社のどちらを主にするかを選ぶ届出' },
] as const;

const FAQS = [
  { q: '役員報酬0円のとき、社会保険の届出はいつ出しますか？', a: '日本年金機構の案内では、常に人を使用する法人は、代表1人だけでも加入が義務です。ここでいう使用は、働いた対価として給与などを受ける関係のことです。役員報酬0円で従業員もいないと、給与などを受ける人がいません。この状態で新規適用届が要るか、いつ出すかは、年金事務所に確かめてください。' },
  { q: '会社員が自分の会社で役員報酬を受けると、どうなりますか？', a: '日本年金機構の年金Q&Aは、ほかの会社で加入している人が新しく会社を設立し、役員報酬を受ける例です。新しい会社の新規適用届と資格取得届が要り、2つの会社の両方で加入します。本人は、主にする会社を選ぶ「被保険者所属選択・二以上事業所勤務届」を、2つの会社で加入することになってから10日以内に出します。' },
  { q: '役員報酬を払うと、本業の会社に分かりますか？', a: '日本年金機構の案内では、2つの会社で加入すると、保険料を計算するもとになる月の報酬額（標準報酬月額）は2つの会社の報酬を合わせて決まり、決まった額と保険料額はそれぞれの会社に通知されます。本業の会社にもこの通知が届きます。通知に自分の会社の名前が載るかは、この案内には書かれていません。役員報酬を払い始める前に、勤め先の就業規則で副業の決まりを確かめてください。' },
  { q: '保険料はどう決まりますか？', a: '2つの会社で受ける報酬月額を合わせて標準報酬月額を決め、その保険料を、それぞれの会社で受ける報酬月額に応じて分けます（日本年金機構の案内）。' },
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
    { '@type': 'Article', author: KAKITE_LD, publisher: { '@id': 'https://www.tsuginotenavi.jp/#organization' }, headline: TITLE, description: DESCRIPTION, inLanguage: 'ja', about: { '@type': 'Thing', name: '役員報酬0円と社会保険' }, datePublished: '2026-12-09T18:00:00+09:00', dateModified: '2026-12-09T18:00:00+09:00', mainEntityOfPage: `${SITE_URL}${PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '法人成り', item: `${SITE_URL}/guide/houjin` },
      { '@type': 'ListItem', position: 3, name: '役員報酬0円の社会保険', item: `${SITE_URL}${PATH}` },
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
          <span>役員報酬0円の社会保険</span>
        </nav>

        <section className="flex flex-col gap-5" aria-labelledby="top">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-bold text-sky-700">日本年金機構の案内と、会社員のまま設立した記録</p>
            <h1 id="top" className="text-[27px] font-black leading-tight text-slate-900">役員報酬0円の<br />社会保険は<br />どうなる？<br /><span className="text-[19px] text-orange-600">会社員のまま始めた実例</span></h1>
            <KakiteLine />
          </div>
          <ul className="grid grid-cols-3 gap-2" aria-label="要点">
            {[
              { big: '5日', s: '払い始めたら、会社の加入の届出の期限' },
              { big: '0円', s: '私たちは本業の社会保険のまま' },
              { big: '10日', s: '2つの会社で加入するとき、本人が出す届出の期限' },
            ].map((k) => (
              <li key={k.s} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3.5 text-center ring-1 ring-slate-200">
                <span className="text-[20px] font-black leading-none text-orange-600">{k.big}</span>
                <span className="text-[11px] leading-snug text-slate-600">{k.s}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-2xl bg-white p-4 text-[14px] leading-relaxed text-slate-800 ring-1 ring-slate-200">
            <span className="mb-1 block text-[12px] font-black text-sky-700">結論</span>
            会社（法人）は、代表1人だけでも、常に人を使用していれば社会保険（健康保険・厚生年金保険）の加入が義務です。ここでいう使用は、働いた対価として給与などを受ける関係のことです。役員報酬0円で従業員もいないと、給与などを受ける人がいません。この状態で手続きが要るか、いつ出すかは、年金事務所に確かめてください。役員報酬を払い始めたら、本業の会社と自分の会社の両方で加入する届出を出します。決まった保険料などは、両方の会社に通知されます。
          </p>
        </section>

        <section className={SECTION} aria-labelledby="junban">
          <h2 id="junban" className={H2}>0円のいまと、払い始める前後</h2>
          <ol className="grid gap-2">
            {[
              { icon: ShieldCheck, h: '0円のいま', s: '年金事務所に「役員報酬0円・従業員なしで、新規適用届は要るか、いつ出すか」を聞く' },
              { icon: Briefcase, h: '払い始める前', s: '勤め先の就業規則で副業の決まりを確かめる。役員報酬を払う会社の口座を用意する' },
              { icon: FileText, h: '払い始めたら', s: '代表として新規適用届と資格取得届、個人として二以上事業所勤務届を出す' },
            ].map((k, i) => (
              <li key={k.h} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-slate-200">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-black text-white">{i + 1}</span>
                <span className="flex flex-col gap-0.5"><span className="flex items-center gap-1.5 text-[14px] font-black text-slate-900"><k.icon size={16} className="text-sky-700" aria-hidden="true" />{k.h}</span><span className="text-[12px] leading-relaxed text-slate-600">{k.s}</span></span>
              </li>
            ))}
          </ol>
        </section>

        <section className={SECTION} aria-labelledby="kurabe">
          <h2 id="kurabe" className={H2}>役員報酬0円と、払い始めたとき</h2>
          <div className="grid gap-3">
            <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <span className="flex items-center gap-2 text-[15px] font-black text-slate-900"><ShieldCheck size={18} className="text-sky-700" aria-hidden="true" />役員報酬0円</span>
              <ul className="flex flex-col gap-1.5 text-[13px] leading-relaxed text-slate-700">
                <li className="flex items-start gap-2"><Building2 size={15} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />法人は、事業主1人だけでも、常に人を使用していれば加入が義務</li>
                <li className="flex items-start gap-2"><CircleDollarSign size={15} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />被保険者は、常に使用され、働いた対価として給与などを受ける70歳未満の人。報酬0円で従業員もいないと、受ける人がいない</li>
                <li className="flex items-start gap-2"><FileText size={15} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />手続きの要否と時期は、年金事務所に確かめる</li>
              </ul>
              <p className={SRC}>出典：{src(['hihoken', 'shinki'])}（{CHECKED} 確認）</p>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 ring-1 ring-orange-200">
              <span className="flex items-center gap-2 text-[15px] font-black text-slate-900"><Briefcase size={18} className="text-orange-600" aria-hidden="true" />役員報酬を払い始めたとき</span>
              <ol className="flex flex-col gap-2">
                {TODOKE.map((t, i) => (
                  <li key={t.h} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[12px] font-black text-white">{i + 1}</span>
                    <span className="flex flex-1 flex-col gap-0.5">
                      <span className="text-[14px] font-black text-slate-900">{t.h}</span>
                      <span className="text-[12px] leading-relaxed text-slate-600">{t.s}</span>
                      <span className="flex flex-wrap gap-1.5 pt-0.5 text-[11px] font-bold"><span className="rounded-full bg-white px-2 py-0.5 text-slate-600 ring-1 ring-slate-200">{t.who}</span><span className="rounded-full bg-orange-50 px-2 py-0.5 text-orange-700">{t.when}</span></span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className={SRC}>出典：{src(['niijo', 'shinki', 'fukusu'])}（{CHECKED} 確認）</p>
            </div>
          </div>
        </section>

        <section className={SECTION} aria-labelledby="tsuchi">
          <h2 id="tsuchi" className={H2}>本業の会社への通知</h2>
          <div className="flex flex-col gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
            <span className="flex items-center gap-2 text-[15px] font-black text-slate-900"><Bell size={18} className="text-amber-600" aria-hidden="true" />2つの会社への通知</span>
            <ul className="flex flex-col gap-1.5 text-[13px] leading-relaxed text-slate-700">
              <li className="flex items-start gap-2"><Scale size={15} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />標準報酬月額（保険料を計算するもとになる月の報酬額）は、2つの会社で受ける報酬月額を合わせて決める</li>
              <li className="flex items-start gap-2"><Scale size={15} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />保険料は、それぞれの会社で受ける報酬月額に応じて分ける</li>
              <li className="flex items-start gap-2"><Bell size={15} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />決まった標準報酬月額と保険料額は、それぞれの会社に通知される</li>
            </ul>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-600">役員報酬を払い始める前に、勤め先の就業規則で副業の決まりを確かめてください。</p>
          <p className={SRC}>出典：{src(['fukusu', 'niijo'])}（{CHECKED} 確認）</p>
        </section>

        <section className={SECTION} aria-labelledby="jitsurei">
          <h2 id="jitsurei" className={H2}>私たちの記録</h2>
          <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
              <dt className="text-slate-500">設立</dt><dd className="font-bold text-slate-900">2026年10月28日・合同会社・資本金50万円</dd>
              <dt className="text-slate-500">代表</dt><dd className="font-bold text-slate-900">会社員を続けている</dd>
              <dt className="text-slate-500">役員報酬</dt><dd className="font-bold text-slate-900">0円で始めた</dd>
              <dt className="text-slate-500">社会保険</dt><dd className="font-bold text-slate-900">本業の会社のまま</dd>
            </dl>
          </div>
          <Link href="/guide/houjin/setsuritsu-go-yarukoto" className="flex items-center gap-1 text-[13px] font-bold text-sky-800 underline underline-offset-2">会社設立後にやること（役員報酬0円の会社の届出と期限）<ArrowRight size={14} aria-hidden="true" /></Link>
          <p className={SRC}>運営会社（BlueAdventures合同会社）の記録。</p>
        </section>

        {hasExit && (
          <section className={SECTION} aria-labelledby="kouza">
            <h2 id="kouza" className={H2}>役員報酬を払う会社の口座</h2>
            <p className="text-[14px] leading-relaxed text-slate-700">役員報酬を払い始める前に、払い出す会社の口座を用意しておきます。私たちは最初の銀行（GMOあおぞらネット銀行）の結果を待ってから次の2つに申し込み、審査に通ったのは設立から19日後でした。1つ目の結果を待たずに申し込めば、その待ち時間は短くできます。</p>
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
          <p className={`${SRC} mt-1`}>出典：{src(['hihoken', 'shinki', 'niijo', 'fukusu'])}（{CHECKED} 確認）</p>
        </section>

        <HoujinLinks items={[
          { href: '/guide/houjin/fukugyou-houjinka', title: '副業の法人化', sub: '会社員のまま合同会社を作った順番と日数' },
          { href: '/guide/houjin/setsuritsu-go-yarukoto', title: '会社設立後にやること', sub: '役員報酬0円の合同会社の届出と期限' },
          { href: '/guide/houjin/kyuyo-shiharai-jimusho-kaisetsu', title: '給与支払事務所等の開設届出書', sub: '役員報酬0円の会社と、納期の特例の計算' },
          { href: '/guide/houjin/shahoryo-kouza-furikae', title: '社会保険料の口座振替ができるネット銀行', sub: '一覧に載る3つと、PayPay銀行・楽天銀行' },
          { href: '/guide/houjin', title: '法人成りのページ一覧', sub: '設立から口座まで、つまずいた所' },
        ]} />

        <KakiteNote basis="日本年金機構の公式の案内" />
        <p className="text-[11px] leading-relaxed text-slate-400">
          社会保険の決まりは、日本年金機構の公式の記載（{CHECKED} 確認）をもとにしています。会社の状況で要る手続きは変わるため、迷うときは年金事務所・社会保険労務士に確かめてください。実例は運営会社（BlueAdventures合同会社）の記録です。最終更新：2026年12月9日
        </p>
      </main>
      <LpFooter />
    </div>
  );
}
