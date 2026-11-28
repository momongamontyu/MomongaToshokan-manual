import type {ReactNode} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: ReactNode;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: <Translate id="feature.shelves.title">本棚で整理</Translate>,
    description: (
      <Translate id="feature.shelves.description">
        フォルダを「本棚」として登録して管理できます。クラウド同期で、何台かのパソコンの読書の記録をそろえられます。
      </Translate>
    ),
  },
  {
    title: <Translate id="feature.guess.title">ファイル名から自動で整理</Translate>,
    description: (
      <Translate id="feature.guess.description">
        著者・シリーズ・巻数・発行日をファイル名から読み取って、シリーズや著者ごとにまとめて表示します。
      </Translate>
    ),
  },
  {
    title: <Translate id="feature.search.title">すばやく探せる</Translate>,
    description: (
      <Translate id="feature.search.description">
        ひらがな・カタカナを区別しない検索と、評価・ラベル・読書状態での絞込み、自分だけの選書リスト。
      </Translate>
    ),
  },
  {
    title: <Translate id="feature.viewer.title">読みやすいビューア</Translate>,
    description: (
      <Translate id="feature.viewer.description">
        見開きと単ページを自動で切り替え。スマートズームや、拡大したまま読み進められる九十九折にも対応しています。
      </Translate>
    ),
  },
  {
    title: <Translate id="feature.controls.title">好きな操作で</Translate>,
    description: (
      <Translate id="feature.controls.description">
        マウス・キーボード・タッチに対応。キーや画面のタップ位置の割り当ては自由に変えられます。
      </Translate>
    ),
  },
  {
    title: <Translate id="feature.safe.title">大切な本を傷つけない</Translate>,
    description: (
      <Translate id="feature.safe.description">
        本のファイルは読むだけで、書き換えません。インターネットへの通信もしません。
      </Translate>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4', styles.feature)}>
      <div className={styles.card}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
