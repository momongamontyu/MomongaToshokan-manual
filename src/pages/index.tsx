import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import ThemedImage from '@theme/ThemedImage';

import styles from './index.module.css';

// Microsoft 公式のバッジの画像。公式のスクリプトは Windows の配色しか見ず、
// サイトの明暗の切り替えに追従しないので使わない。暗い背景には明るいバッジを出す(公式の auto と同じ)。
function StoreBadge() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const lang = i18n.currentLocale === 'en' ? 'en-us' : 'ja';
  const image = (color: 'dark' | 'light') => `https://get.microsoft.com/images/${lang}%20${color}.svg`;
  return (
    <Link className={styles.storeBadge} href={siteConfig.customFields?.storeUrl as string}>
      <ThemedImage
        sources={{light: image('dark'), dark: image('light')}}
        alt={translate({id: 'homepage.storeBadge', message: 'Microsoft Store からダウンロード'})}
      />
    </Link>
  );
}

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <img className={styles.logo} src={useBaseUrl('/img/logo.png')} alt="" width={160} height={160} />
        <Heading as="h1" className="hero__title">
          <Translate id="homepage.title">ももんが図書館</Translate>
        </Heading>
        <p className="hero__subtitle">
          <Translate id="homepage.tagline">読みたい本をさっと探して、ぱっと読める漫画ビューア</Translate>
        </p>
        <StoreBadge />
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs/getting-started">
            <Translate id="homepage.getStarted">はじめかた</Translate>
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            <Translate id="homepage.readManual">説明書を読む</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      description={translate({
        id: 'homepage.description',
        message: 'ももんが図書館は、自炊した漫画や同人誌の書庫を本棚のように整理して読める、Windows 向けのビューアです。',
      })}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
