import type {ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type ReaderItem = {
  id: string;
  who: ReactNode;
  catchphrase: ReactNode;
  text: ReactNode;
};

// 本の帯をまねた「こんな人におすすめ」。翻訳の文は i18n/en/code.json の reader.* にある。
const ReaderList: ReaderItem[] = [
  {
    id: 'modern',
    who: <Translate id="reader.modern.who">モダンなデザインが好きな人</Translate>,
    catchphrase: <Translate id="reader.modern.catch">Fluent デザインに、遊び心をプラス。</Translate>,
    text: (
      <Translate id="reader.modern.text">
        カードの見た目は、シンプルからタロット、トレーディングカードまで4種類。スクロールもページめくりも、なめらかに動くようにカリカリにチューニングしました。
      </Translate>
    ),
  },
  {
    id: 'tablet',
    who: <Translate id="reader.tablet.who">タブレットPCで読む人</Translate>,
    catchphrase: <Translate id="reader.tablet.catch">絶滅危惧種？ 見捨てません。</Translate>,
    text: (
      <Translate id="reader.tablet.text">
        タブレットPCのために生まれ、タブレットPCと一緒に育ったアプリです。タップでめくって、2本の指で拡大。キーボードは外して、ソファでも布団でもどうぞ。
      </Translate>
    ),
  },
  {
    id: 'messy',
    who: <Translate id="reader.messy.who">本の整理をしていない人</Translate>,
    catchphrase: <Translate id="reader.messy.catch">ぐちゃぐちゃのフォルダ、大歓迎。</Translate>,
    text: (
      <Translate id="reader.messy.text">
        ファイル名から著者・シリーズ・巻数を読み取って、きれいに並べて表示します。フォルダを追加したら、あとはアプリの仕事です。片付けなくても大丈夫。
      </Translate>
    ),
  },
  {
    id: 'curator',
    who: <Translate id="reader.curator.who">本の整理をしたい人</Translate>,
    catchphrase: <Translate id="reader.curator.catch">本棚は、育てるものです。</Translate>,
    text: (
      <Translate id="reader.curator.text">
        ★の評価、7色のラベル、自分だけの選書リスト。手をかけるほど、自分好みの本棚に育ちます。ファイルを移動しても、評価や栞は自動で付いてくるのでご安心ください。
      </Translate>
    ),
  },
  {
    id: 'nas',
    who: <Translate id="reader.nas.who">NASに本を置いている人</Translate>,
    catchphrase: <Translate id="reader.nas.catch">続きは、となりの部屋で。</Translate>,
    text: (
      <Translate id="reader.nas.text">
        NASの本棚と読書の記録を、複数のパソコンで同期。デスクトップで読んでいた本の続きを、ノートPCやタブレットPCで読むことができます。（同期には OneDrive を使用します）
      </Translate>
    ),
  },
  {
    id: 'huge',
    who: <Translate id="reader.huge.who">本を大量に持っている人</Translate>,
    catchphrase: <Translate id="reader.huge.catch">3万冊？ 一瞬です。</Translate>,
    text: (
      <Translate id="reader.huge.text">
        数万冊の本棚も、さっと開いて、すいすいスクロール。検索と絞込みで、読みたい1冊もすぐに見つかります。動作は重くならないので、安心して増やしてください。
      </Translate>
    ),
  },
  {
    id: 'doujin',
    who: <Translate id="reader.doujin.who">同人誌を自炊している人</Translate>,
    catchphrase: <Translate id="reader.doujin.catch">「C88」だけで、いつの本か分かります。</Translate>,
    text: (
      <Translate id="reader.doujin.text">
        同人イベントカレンダーを内蔵。ファイル名のイベント名と開催回から、発行された年と季節を割り出します。お気に入りの本はリストに入れて、心ゆくまでヘビロテしてください。
      </Translate>
    ),
  },
  {
    id: 'unfinished',
    who: <Translate id="reader.unfinished.who">読みかけの本が多い人</Translate>,
    catchphrase: <Translate id="reader.unfinished.catch">どこまで読んだか、忘れて結構。</Translate>,
    text: (
      <Translate id="reader.unfinished.text">
        起動したら「前回の続きから」を押すだけ。読み終わったら、そのまま次の本へ。「あと1冊だけ」が止まらなくなっても、責任は取りません。
      </Translate>
    ),
  },
  {
    id: 'careful',
    who: <Translate id="reader.careful.who">大切なファイルを守りたい人</Translate>,
    catchphrase: <Translate id="reader.careful.catch">読むだけ。書き換えません。</Translate>,
    text: (
      <Translate id="reader.careful.text">
        ももんが図書館は読み取り専用のアプリです。本のファイルの名前を変更したり、削除したり、書き換えたりすることはありません。苦労して集めた本を、そのままの姿で守ります。
      </Translate>
    ),
  },
];

export default function HomepageReaders(): ReactNode {
  return (
    <section className={styles.readers}>
      <div className="container">
        <Heading as="h2" className={styles.heading}>
          <Translate id="reader.heading">こんな人におすすめ</Translate>
        </Heading>
        <div className={styles.grid}>
          {ReaderList.map(({id, who, catchphrase, text}) => (
            <div key={id} className={styles.card}>
              <Heading as="h3" className={styles.who}>
                {who}
              </Heading>
              <p className={styles.catchphrase}>{catchphrase}</p>
              <p className={styles.text}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
