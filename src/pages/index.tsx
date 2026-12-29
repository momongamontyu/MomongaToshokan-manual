import {useEffect, useRef, type ReactNode} from 'react';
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

// アプリの画面の動画。OS で「アニメーション効果」を切っている人には自動で再生せず、静止画と再生ボタンを出す。
function TopMovie() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
      return;
    }
    video.muted = true; // 音が出る扱いだと自動再生を止められる
    video.play().catch(() => {
      video.controls = true;
    });
  }, []);
  return (
    <video
      ref={ref}
      className={styles.movie}
      width={1280}
      height={720}
      poster={useBaseUrl('/video/top_movie.webp')}
      preload="none"
      muted
      loop
      playsInline
      aria-label={translate({id: 'homepage.movie', message: 'ももんが図書館の画面の動画'})}>
      <source src={useBaseUrl('/video/top_movie.webm')} type="video/webm" />
      <source src={useBaseUrl('/video/top_movie.mp4')} type="video/mp4" />
    </video>
  );
}

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          <Translate id="homepage.title">ももんが図書館</Translate>
        </Heading>
        <p className="hero__subtitle">
          <Translate id="homepage.tagline">読みたい本をさっと探して、ぱっと読める漫画ビューア</Translate>
        </p>
        <TopMovie />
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
