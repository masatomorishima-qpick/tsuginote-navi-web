import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, FileStack, Network, Users } from 'lucide-react';
import { SITE_URL, SITE_NAME, ogImageUrl } from '@/components/loan/LoanArticle';
import SouzokuArticle, { A, H2, NumberedCards, SECTION, SOUZOKU_FILES, SRC, SouzokuDownload, jsonLdFor } from '@/components/souzoku/SouzokuArticle';
import DATA from '@/lib/souzoku/haifu-data.json';

/**
 * 相続関係説明図のひな形（2026-11-05 新設）。
 * 受ける言葉：相続関係説明図 テンプレート（1,000回/月、前年比+48%）・書き方・エクセル。
 * 2026-12-09 v3：図で数えた相続人の数から、相続税の申告の目安（基礎控除）へつなぐ節を、出口のすぐ上に足す。
 * 出口：相続アシスト（2026-11-24 v2。いい相続は申請中でボタンが出ず、出口のないページだったため替えた）。文言の元：法務局の記載例。
 */
const LP_ID = 'guide-souzoku-setsumeizu';
const PATH = '/guide/souzoku/souzoku-kankei-setsumeizu';
const TITLE = '相続関係説明図のひな形（無料）｜書き方と、戸籍の原本を返してもらう使い方【エクセル・PDF】';
const DESCRIPTION = '相続関係説明図の無料のひな形（エクセル・PDF、登録不要）。法務局の記載例と同じ欄で、亡くなった人と相続人の書き方、「（分割）」の書き方、戸籍の原本を返してもらう使い方まで。';

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, siteName: SITE_NAME, type: 'article', locale: 'ja_JP', images: [{ url: ogImageUrl(TITLE), width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl(TITLE)] },
};

const FAQS = [
  { q: '相続関係説明図は何に使いますか？', a: '相続登記の申請で出すと、添付した戸籍の原本を、登記の調べが終わったあとに返してもらえます（原本還付。法務局の記載例）。相続人のつながりを1枚で見せる書類です。' },
  { q: '法定相続情報一覧図とは違いますか？', a: '別のものです。法定相続情報一覧図は法務局に申し出て、写しを交付してもらうものです。写しがあれば、相続登記で戸籍の代わりに出せます。' },
  { q: '「（分割）」とは何ですか？', a: '遺産分割の話し合いで、その不動産を受け継がなかった相続人の名前の横に書く言葉です（法務局の記載例）。' },
];

export default function Page() {
  const S = DATA.sources;
  const K = DATA.zei.kiso;
  const man = (v: number) => `${(v / 10000).toLocaleString('ja-JP')}万円`;
  const jsonLd = jsonLdFor({ url: `${SITE_URL}${PATH}`, title: TITLE, description: DESCRIPTION, crumb: '相続関係説明図のひな形', faqs: FAQS, date: '2026-11-05' });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SouzokuArticle
        lpId={LP_ID} version="v3-2026-12-09" path={PATH} eyebrow="相続の手続き"
        title={<>相続関係説明図<br />のひな形</>}
        download={<SouzokuDownload icon={Network} h="相続関係説明図のひな形" s="配偶者と子3人まで。行を足して使える" files={SOUZOKU_FILES.setsumeizu} />}
        partner="souzokuAssist" exitLead="戸籍集めから相続税の申告まで、まとめて頼む" faqs={FAQS} updated="2026年12月9日"
      >
        <section className={SECTION} aria-labelledby="zu">
          <h2 id="zu" className={H2}>図の形</h2>
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="rounded-xl border-2 border-slate-700 px-3 py-2 text-center text-[13px] font-bold">亡くなった人<span className="block text-[11px] font-normal text-slate-500">最後の住所・亡くなった日</span></div>
              <span className="text-[18px] font-black text-slate-500">＝</span>
              <div className="rounded-xl border-2 border-slate-400 px-3 py-2 text-center text-[13px] font-bold">配偶者<span className="block text-[11px] font-normal text-slate-500">住所・生年月日</span></div>
            </div>
            <ArrowDown size={18} className="text-slate-400" aria-hidden="true" />
            <div className="grid w-full grid-cols-2 gap-2">
              <div className="rounded-xl border-2 border-slate-400 px-3 py-2 text-center text-[13px] font-bold">子<span className="block text-[11px] font-normal text-slate-500">住所・生年月日</span></div>
              <div className="rounded-xl border-2 border-dashed border-slate-400 px-3 py-2 text-center text-[13px] font-bold">子（分割）<span className="block text-[11px] font-normal text-slate-500">受け継がない人</span></div>
            </div>
          </div>
        </section>

        <section className={SECTION} aria-labelledby="kaku">
          <h2 id="kaku" className={H2}>書く4つのこと</h2>
          <NumberedCards items={DATA.setsumeizu.points} />
        </section>

        <section className={SECTION} aria-labelledby="genpon">
          <h2 id="genpon" className={H2}>戸籍の原本を返してもらう</h2>
          <ul className="flex flex-col gap-2">
            {DATA.setsumeizu.notes.map((t) => (
              <li key={t} className="flex items-start gap-2 rounded-2xl bg-white p-4 text-[14px] text-slate-700 ring-1 ring-slate-200"><FileStack size={18} className="mt-0.5 shrink-0 text-sky-700" aria-hidden="true" />{t}</li>
            ))}
          </ul>
          <p className={SRC}>出典：<a href={S.houmuKisai.url} target="_blank" rel="noopener noreferrer" className={A}>{S.houmuKisai.name}</a>（{DATA.checkedAt.split('-').join('/')} 確認）</p>
          <Link href="/guide/souzoku/koseki-atsumekata" className="rounded-xl bg-white p-3 text-[13px] font-bold text-sky-800 ring-1 ring-slate-200 hover:ring-slate-300">戸籍をまだ集めていないとき：相続の戸籍の集め方（要る戸籍と広域交付）</Link>
        </section>

        <section className={SECTION} aria-labelledby="kiso">
          <h2 id="kiso" className={H2}>相続人の数と、相続税の申告の目安</h2>
          <p className="text-[14px] leading-relaxed text-slate-700">図に書いた相続人の数で、相続税の基礎控除が決まります。遺産の合計が基礎控除を超えると、相続税の申告が要ります。</p>
          <ul className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex flex-col items-center gap-0.5 rounded-2xl bg-white px-2 py-3 text-center ring-1 ring-slate-200">
                <span className="flex items-center gap-1 text-[12px] text-slate-500"><Users size={13} aria-hidden="true" />相続人{n}人</span>
                <span className="text-[16px] font-black text-orange-600">{man(K.base + K.per * n)}</span>
              </li>
            ))}
          </ul>
          <p className="text-[13px] leading-relaxed text-slate-600">基礎控除は{man(K.base)}＋{man(K.per)}×相続人の数。相続を放棄した人も数に入れます。養子は、実の子がいれば1人まで、いなければ2人までです。特例で基礎控除以下になるときも、申告が要ることがあります。</p>
          <Link href="/guide/souzoku/souzokuzei-keisan" className="rounded-xl bg-white p-3 text-[13px] font-bold text-sky-800 ring-1 ring-slate-200 hover:ring-slate-300">基礎控除を超えそうなとき：相続税がいくらになるかの目安（無料の計算）</Link>
          <p className={SRC}>出典：<a href={S.nta4152.url} target="_blank" rel="noopener noreferrer" className={A}>{S.nta4152.name}</a>・<a href={S.nta4205.url} target="_blank" rel="noopener noreferrer" className={A}>{S.nta4205.name}</a>（{DATA.zei.checkedAt.split('-').join('/')} 確認）</p>
        </section>
      </SouzokuArticle>
    </>
  );
}
