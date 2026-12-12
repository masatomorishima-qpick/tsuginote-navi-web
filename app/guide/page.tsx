import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import GuideHeader from '@/components/GuideHeader';
import SiteFooter from '@/components/SiteFooter';

const SITE_URL = 'https://www.tsuginotenavi.jp';

export const metadata: Metadata = {
  title: '役立ちガイド｜デジタル整理・パスワード管理・もしもの備え | つぎの手ナビ',
  description:
    'スマホ・パソコンのデジタル整理から、パスワードの安全な管理、もしものときに家族が困らない備えまで。暮らしを整えながら大切な人への準備ができる、つぎの手ナビの役立ちガイドです。',
  alternates: {
    canonical: `${SITE_URL}/guide`,
  },
  openGraph: {
    title: '役立ちガイド｜つぎの手ナビ',
    description:
      'スマホ・パソコンのデジタル整理から、パスワードの安全な管理、もしものときに家族が困らない備えまで。',
    url: `${SITE_URL}/guide`,
    siteName: 'つぎの手ナビ',
    type: 'website',
    locale: 'ja_JP',
    images: [
      {
        url: `${SITE_URL}/images/guide/guide-top-hero.webp`,
        width: 1600,
        height: 900,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '役立ちガイド｜つぎの手ナビ',
    description:
      'スマホ・パソコンのデジタル整理から、パスワードの安全な管理、もしものときに家族が困らない備えまで。',
    images: [`${SITE_URL}/images/guide/guide-top-hero.webp`],
  },
};

// 新着記事（公開日の新しい順。記事を追加したら先頭に足す）
const latestArticles = [
  {
    href: '/guide/column/okane-kanri-kichinto',
    category: 'コラム',
    title: 'お金の管理がきちんとしている人ほど、家族を困らせてしまう3つの理由',
    date: '2026-06-12',
  },
  {
    href: '/guide/digital-seiri/sabusuku-kanri',
    category: 'デジタル整理術',
    title: 'サブスク管理アプリの選び方と使い方｜契約の見える化から“もしもの備え”まで',
    date: '2026-06-11',
  },
  {
    href: '/guide/kazoku-kyoyu/fuufu-joho-kyoyu',
    category: '家族間の情報共有',
    title: '夫婦の情報共有のやり方｜日常のすれ違い解消から“もしも”の備えまで',
    date: '2026-06-10',
  },
  {
    href: '/guide/moshimo-sonae/kyu-nyuin-sonae',
    category: 'もしもの備え',
    title: '急な入院に備えて、家族に伝えておく情報リスト｜持ち物だけでは足りない',
    date: '2026-06-09',
  },
  {
    href: '/guide/digital-seiri/mail-seiri',
    category: 'デジタル整理術',
    title: 'メールの整理術｜あふれた受信トレイをスッキリさせる手順',
    date: '2026-06-09',
  },
  {
    href: '/guide/kazoku-kyoyu/joho-kyoyu-hikaku',
    category: '家族間の情報共有',
    title: 'パスワードや大事な情報、エクセル管理は危険？家族に残す・共有する方法の比較',
    date: '2026-06-07',
  },
  {
    href: '/guide/digital-seiri/sumaho-shashin-seiri',
    category: 'デジタル整理術',
    title: 'スマホの写真整理のやり方｜減らす・分類・バックアップの全手順【iPhone/Android】',
    date: '2026-06-07',
  },
  {
    href: '/guide/shisan-kanri/toshi-kazoku',
    category: '資産・お金の管理',
    title: '投資、家族に知らせる？知らせない？｜内緒のままで大丈夫か、もしものときどうなるか',
    date: '2026-06-07',
  },
  {
    href: '/guide/shisan-kanri/hoken-ichiran-excel',
    category: '資産・お金の管理',
    title: '保険一覧表のテンプレート（エクセル・無料）｜保険契約の一覧表の作り方と書く項目',
    date: '2026-06-06',
  },
  {
    href: '/guide/kazoku-kyoyu/password-account-kyoyu',
    category: '家族間の情報共有',
    title: '家族とのパスワード・アカウント共有｜どこまで共有する？安全なやり方と線引き',
    date: '2026-06-06',
  },
  {
    href: '/guide/password-kanri/sumaho-password',
    category: 'パスワード・認証管理',
    title: 'パスワードをメモ帳で管理するのは危険？スマホでも忘れず安全に管理する方法【iPhone/Android】',
    date: '2026-06-05',
  },
  {
    href: '/guide/digital-seiri/sumaho-kakin-seiri',
    category: 'デジタル整理術',
    title: 'スマホの有料サービス・課金を整理する方法｜確認から解約までの全手順',
    date: '2026-06-05',
  },
  {
    href: '/guide/digital-seiri/account-seiri',
    category: 'デジタル整理術',
    title: 'スマホの会員登録・アカウント整理のやり方｜不要な登録の探し方と退会の全手順',
    date: '2026-06-05',
  },
  {
    href: '/guide/digital-seiri/digital-dansyari',
    category: 'デジタル整理術',
    title: 'デジタル断捨離のやり方｜スマホ・アカウント・サブスクをスッキリ整理する全手順',
    date: '2026-06-05',
  },
];

// カテゴリ（ジャンル）。記事が増えたカテゴリを追加していく
const categories = [
  // 2026-11-13 追加：給湯器（住まいの設備）。役立ちガイドから給湯器のページへの道がなかったため
  {
    href: '/kyutoki',
    name: '給湯器',
    description: 'お湯が出ない・エラー番号・水漏れのときにまず確かめること、交換費用の目安と見積もりの見方、号数の選び方。',
    articles: [
      { href: '/kyutoki/oyu-ga-denai', title: 'お湯が出ないときの30秒診断｜修理か交換か' },
      { href: '/kyutoki/error', title: '給湯器のエラー番号の早見' },
      { href: '/kyutoki/kokan-hiyou', title: '給湯器の値段と交換費用の相場' },
      { href: '/kyutoki/mitsumori-mikata', title: '給湯器の見積もりの見方' },
      { href: '/kyutoki/nensu', title: '給湯器の寿命と、修理か交換か' },
    ],
  },
  // 2026-11-16 追加：法人成り（運営会社の法人口座の審査の実例）
  {
    href: '/guide/houjin',
    name: '法人成り',
    description: '設立直後の法人口座の開設を、運営会社がネット銀行3つに申し込んだ記録で。流れ・準備・銀行の違い。',
    articles: [
      { href: '/guide/houjin/gmo-virtual-office', title: 'GMOバーチャルオフィスの評判（運営 GMOオフィスサポート）｜会社員の1人会社で使う記録と2027年1月の値上げ' },
      { href: '/guide/houjin/goudou-houjin-kouza', title: '合同会社の法人口座開設｜審査の流れは株式会社と同じ、ネット銀行3つに申し込んだ記録' },
      { href: '/guide/houjin/fukugyou-houjinka', title: '副業の法人化｜サラリーマンのまま合同会社（マイクロ法人）を設立した記録と日数' },
      { href: '/guide/houjin/yakuin-housyu-zero-shakaihoken', title: '役員報酬0円の社会保険はどうなる？｜会社員のまま合同会社を作った実例と、払い始めたときの届出' },
      { href: '/guide/houjin/affiliate-houjinka', title: 'アフィリエイト・ブログを法人化したらやること｜名義変更と法人口座、印鑑でつまずいた実例' },
      { href: '/guide/houjin/goudou-setsuritsu-jibunde', title: '合同会社を自分で設立する流れと費用｜会社員が1人で電子申請した実例とつまずいた所' },
      { href: '/guide/houjin/setsuritsu-go-yarukoto', title: '会社設立後にやること｜役員報酬0円の合同会社の届出と期限' },
      { href: '/guide/houjin/kouza-tsukurenai', title: '法人口座が作れない・審査に落ちた理由と対策｜3行に申し込み、1行で審査に通った実例' },
      { href: '/guide/houjin/gmo-aozora-shinsa', title: 'GMOあおぞらネット銀行の法人口座、審査に落ちた｜設立直後に出した書類と結果' },
      { href: '/guide/houjin/docomo-smtb-shinsa', title: 'ドコモSMTBネット銀行（旧住信SBIネット銀行）の法人口座、審査に落ちた｜申込から4日の実例' },
      { href: '/guide/houjin/yucho-shinsa', title: 'ゆうちょ銀行の法人口座の審査に落ちたら｜公式の必要書類11項目と見直す点' },
      { href: '/guide/houjin/shinsa-ochita-tsugi', title: '法人口座の審査に落ちたら次は？3つの銀行に申し込んで1つ通った実例' },
      { href: '/guide/houjin/goudou-kouza-meigi', title: '合同会社の口座名義の書き方｜カナは「ド）」、申込は登記どおり' },
      { href: '/guide/houjin/smbc-shinsa', title: '三井住友銀行の法人口座の審査落ち｜ネット申込（Trunk）の必要書類と見直す点' },
      { href: '/guide/houjin/shinsa-yurui', title: '法人口座の審査がゆるい銀行はある？作りやすいと言われる銀行で2つ落ちた実例' },
      { href: '/guide/houjin/kouza-sokujitsu', title: '法人口座を即日・最短で作れる銀行と条件｜設立19日で審査に通った実例つき' },
      { href: '/guide/houjin/shoken-houjin-kouza', title: 'SBI証券・楽天証券の法人口座の開設｜必要書類を比較、設立直後は銀行口座が先' },
      { href: '/guide/houjin/shahoryo-kouza-furikae', title: '社会保険料の口座振替ができるネット銀行は3つ｜PayPay銀行・楽天銀行は使える？法人の申込手順' },
      { href: '/guide/houjin/mufg-shinsa', title: '三菱UFJ銀行の法人口座の開設は難しい？審査で聞かれる3つと開設までの期間' },
      { href: '/guide/houjin/resona-shinsa', title: 'りそな銀行の法人口座の審査に落ちたら｜ネットの再申込はできず店頭へ' },
      { href: '/guide/houjin/mizuho-shinsa', title: 'みずほ銀行の法人口座の審査に落ちたら｜公式が挙げる4つの確認点と申込の流れ' },
      { href: '/guide/houjin/rakuten-shinsa', title: '楽天銀行の法人口座の審査落ち｜設立6か月以内の事業実態の資料と受け付けない書類' },
      { href: '/guide/houjin/aoiro-shinsei-houjin', title: '青色申告の承認申請書（法人）の期限と書き方｜設立1期目の日付の計算' },
      { href: '/guide/houjin/kouza-virtual-office', title: '法人口座とバーチャルオフィス｜3行に申し込み、通ったのは1行の実例' },
      { href: '/guide/houjin/houjin-setsuritsu-todokedesho', title: '法人設立届出書の書き方｜合同会社の記入例と期限・添付書類' },
      { href: '/guide/houjin/kouza-hitsuyou-shorui', title: '法人口座の開設に必要な書類一覧｜銀行4つの比較と、請求書がまだない会社が出せる資料' },
      { href: '/guide/houjin/paypay-houjin-kouza', title: 'PayPay銀行の法人口座開設と審査｜必要書類と、申込から4日で通った実例' },
      { href: '/guide/houjin/kouza-kaisetsu-kikan', title: '法人口座の開設期間は？設立から審査通過まで19日の実例' },
      { href: '/guide/houjin/rireki-jikou-shoumeisho', title: '履歴事項全部証明書の取得方法｜2026年4月からの手数料と、法人口座の申込で必要な銀行' },
    ],
  },
  {
    href: '/guide/digital-seiri',
    name: 'デジタル整理術',
    description:
      'スマホ・パソコンのデータ、アプリ、サブスク、アカウントをスッキリ整理する手順。',
    articles: [
      {
        href: '/guide/digital-seiri/digital-dansyari',
        title: 'デジタル断捨離のやり方｜スッキリ整理する全手順',
      },
      {
        href: '/guide/digital-seiri/account-seiri',
        title: '会員登録・アカウント整理のやり方｜探し方と退会の全手順',
      },
      {
        href: '/guide/digital-seiri/sumaho-kakin-seiri',
        title: 'スマホの有料サービス・課金を整理する方法',
      },
      {
        href: '/guide/digital-seiri/sumaho-shashin-seiri',
        title: 'スマホの写真整理のやり方｜減らす・分類・バックアップの全手順',
      },
      {
        href: '/guide/digital-seiri/mail-seiri',
        title: 'メールの整理術｜あふれた受信トレイをスッキリさせる手順',
      },
      {
        href: '/guide/digital-seiri/sabusuku-kanri',
        title: 'サブスク管理アプリの選び方と使い方｜見える化からもしもの備えまで',
      },
    ],
  },
  {
    href: '/guide/password-kanri',
    name: 'パスワード・認証管理',
    description: 'パスワードを「覚えない仕組み」で安全に管理する方法。二段階認証・パスキーまで。',
    articles: [
      {
        href: '/guide/password-kanri/sumaho-password',
        title: 'スマホのパスワード管理｜忘れっぽい人でも安全な方法',
      },
    ],
  },
  {
    href: '/guide/kazoku-kyoyu',
    name: '家族間の情報共有',
    description:
      '家族とのパスワード・アカウント共有の安全なやり方と「どこまで共有するか」の線引き。',
    articles: [
      {
        href: '/guide/kazoku-kyoyu/fuufu-joho-kyoyu',
        title: '夫婦の情報共有のやり方｜日常のすれ違い解消からもしもの備えまで',
      },
      {
        href: '/guide/kazoku-kyoyu/password-account-kyoyu',
        title: '家族とのパスワード・アカウント共有｜安全なやり方と線引き',
      },
      {
        href: '/guide/kazoku-kyoyu/joho-kyoyu-hikaku',
        title: 'パスワード・情報管理の方法の比較｜エクセル管理は危険？',
      },
    ],
  },
  {
    href: '/guide/shisan-kanri',
    name: '資産・お金の管理',
    description: '保険・口座・契約・投資など、家庭のお金まわりを「把握できている状態」にする整理術。',
    articles: [
      {
        href: '/guide/shisan-kanri/hoken-ichiran-excel',
        title: '保険一覧表のテンプレート（エクセル・無料）',
      },
      {
        href: '/guide/shisan-kanri/hoken-hikaku-excel',
        title: '保険の比較表（無料・エクセル）｜払う総額を自動計算',
      },
      {
        href: '/guide/shisan-kanri/hoken-minaoshi-checklist',
        title: '生命保険の見直しチェックリスト｜節目・証券の6項目・更新の時期',
      },
      {
        href: '/guide/shisan-kanri/hoken-shoken-mikata',
        title: '保険証券の見方｜欄ごとの意味と書き写し表',
      },
      {
        href: '/guide/shisan-kanri/toshi-kazoku',
        title: '投資、家族に知らせる？知らせない？｜もしものときどうなるか',
      },
    ],
  },
  {
    href: '/guide/souzoku',
    name: '相続',
    description: '亡くなった後の手続きの期限、相続税の計算、申告の必要書類、遺産分割協議書などのひな形。',
    articles: [
      {
        href: '/guide/souzoku/tetsuzuki-checklist',
        title: '相続の手続きチェックリスト｜亡くなった後の期限を日付で一覧に',
      },
      {
        href: '/guide/souzoku/souzokuzei-keisan',
        title: '相続税の計算シミュレーション｜いくらからかかるか',
      },
      {
        href: '/guide/souzoku/shibou-hokenkin-hikazei',
        title: '死亡保険金の相続税の非課税｜受取人ごとの額を自動計算',
      },
      {
        href: '/guide/souzoku/shinkoku-shorui-checklist',
        title: '相続税の申告の必要書類チェックリスト',
      },
      {
        href: '/guide/souzoku/zaisan-mokuroku',
        title: '財産目録のテンプレート（無料・エクセル）',
      },
    ],
  },
  {
    href: '/guide/moshimo-sonae',
    name: 'もしもの備え',
    description: '急な入院やもしものときに、家族が困らないための前向きな備え。',
    articles: [
      {
        href: '/guide/moshimo-sonae/kyu-nyuin-sonae',
        title: '急な入院に備えて、家族に伝えておく情報リスト',
      },
    ],
  },
  {
    href: '/guide/column',
    name: 'コラム',
    description: '暮らしを支えるデジタルの仕組みに隠れた、知られていない性質を解き明かす読み物。',
    articles: [
      {
        href: '/guide/column/okane-kanri-kichinto',
        title: 'お金の管理がきちんとしている人ほど、家族を困らせてしまう3つの理由',
      },
    ],
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '役立ちガイド｜つぎの手ナビ',
  description:
    'スマホ・パソコンのデジタル整理から、パスワードの安全な管理、もしものときに家族が困らない備えまで。',
  url: `${SITE_URL}/guide`,
  inLanguage: 'ja',
};

export default function GuideTopPage() {
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuideHeader />

      <div className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-8">
        <nav className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="text-blue-600 hover:underline">
                ホーム
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-700">役立ちガイド</li>
          </ol>
        </nav>

        <h1 className="mt-8 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
          役立ちガイド
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
          スマホ・パソコンのデジタル整理から、パスワードの安全な管理、もしものときに大切な人が困らない備えまで。暮らしを整えながら、前向きに準備できる記事をお届けします。
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl">
          <Image
            src="/images/guide/guide-top-hero.webp"
            alt="明るいリビングで、家族が穏やかに暮らしの準備について話している様子"
            width={1600}
            height={900}
            priority
            className="h-auto w-full"
          />
        </div>

        {/* ピラー：デジタル資産の基本 */}
        <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            まずはここから
          </p>
          <h2 className="mt-2 text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
            <Link href="/guide/digital-shisan" className="text-blue-600 hover:underline">
              デジタル資産の整理と引き継ぎ｜種類の一覧と、家族が困らない備え方
            </Link>
          </h2>
          <p className="mt-2 text-[15px] leading-7 text-slate-600">
            「デジタル資産」とは何か、種類の一覧、整理のやり方、もしものときの引き継ぎまでをまとめた基本ガイドです。各テーマの記事への入口にもなっています。
          </p>
        </section>

        {/* 新着記事 */}
        <section className="mt-14">
          <h2 className="border-b border-slate-200 pb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            新着記事
          </h2>
          <ul className="divide-y divide-slate-200">
            {latestArticles.map((article) => (
              <li key={article.href} className="py-6">
                <div className="flex items-baseline gap-3">
                  <span className="shrink-0 text-xs font-medium text-slate-500">
                    {article.category}
                  </span>
                  <time className="shrink-0 text-xs text-slate-400">{article.date}</time>
                </div>
                <h3 className="mt-2 text-lg font-semibold leading-snug">
                  <Link href={article.href} className="text-blue-600 hover:underline">
                    {article.title}
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </section>

        {/* カテゴリ別 */}
        <section className="mt-16">
          <h2 className="border-b border-slate-200 pb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            カテゴリから探す
          </h2>
          <div className="mt-6 space-y-10">
            {categories.map((cat) => (
              <div key={cat.href}>
                <h3 className="text-xl font-semibold text-slate-900">
                  <Link href={cat.href} className="text-blue-600 hover:underline">
                    {cat.name}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{cat.description}</p>
                <ul className="mt-4 space-y-2.5">
                  {cat.articles.map((a) => (
                    <li key={a.href} className="flex items-start gap-3 text-[15px] leading-7">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <Link href={a.href} className="text-blue-600 hover:underline">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-3">
                  <Link
                    href={cat.href}
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    {cat.name}の記事一覧 &rsaquo;
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 調査データ */}
        <section className="mt-16">
          <h2 className="border-b border-slate-200 pb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            調査データ
          </h2>
          <p className="mt-5 text-[15px] leading-8 text-slate-700">
            記事で引用している自社調査の一次データは
            <Link href="/guide/research" className="text-blue-600 hover:underline">
              デジタル遺品に関する意識調査（2026年4月・BlueAdventures調べ）
            </Link>
            にまとめています。困った経験60.9%、最多の困りごとは「スマホ・パソコンのパスワードが分からない」。出典明記のうえ自由に引用いただけます。
          </p>
        </section>

        {/* CTA */}
      </div>

      <SiteFooter />
    </main>
  );
}
