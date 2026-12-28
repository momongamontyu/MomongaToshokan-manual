import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// タブの題名などに出るサイト名は翻訳ファイルで変えられないので、ここで言語ごとに切り替える。
const isEn = process.env.DOCUSAURUS_CURRENT_LOCALE === 'en';

// ストアの掲載ページ。トップページのバッジでも使う(customFields)。
const storeUrl = 'https://apps.microsoft.com/detail/9P9TZM51FLZK';

const config: Config = {
  title: isEn ? 'Momonga Toshokan' : 'ももんが図書館',
  tagline: isEn
    ? 'A comic viewer to quickly find and read the book you want'
    : '読みたい本をさっと探して、ぱっと読める漫画ビューア',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://momongamontyu.github.io',
  baseUrl: '/MomongaToshokan-manual/',
  trailingSlash: false,

  organizationName: 'momongamontyu',
  projectName: 'MomongaToshokan-manual',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en'],
    localeConfigs: {
      ja: {label: '日本語', htmlLang: 'ja-JP'},
      en: {label: 'English', htmlLang: 'en-US'},
    },
  },

  customFields: {storeUrl},

  plugins: ['./plugins/screenshots.ts'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/logo.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'ももんが図書館',
      logo: {
        alt: 'ももんが図書館',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'manualSidebar',
          position: 'left',
          label: '説明書',
        },
        {to: '/support', label: 'サポート', position: 'left'},
        {href: storeUrl, label: 'ダウンロード', position: 'left'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'アプリ',
          items: [{label: 'ダウンロード（Microsoft Store）', href: storeUrl}],
        },
        {
          title: '説明書',
          items: [
            {label: 'はじめに', to: '/docs/intro'},
            {label: '動作環境', to: '/docs/requirements'},
            {label: '更新履歴', to: '/docs/changelog'},
          ],
        },
        {
          title: 'このサイトについて',
          items: [
            {label: 'サポート・お問い合わせ', to: '/support'},
            {label: 'プライバシーポリシー', to: '/privacy'},
          ],
        },
      ],
      copyright: 'ももんが図書館 © 2015 Montyu',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
