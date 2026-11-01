import type {ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import useBaseUrl from '@docusaurus/useBaseUrl';

type Props = {
  // static/img/screenshots/ に置く画像のファイル名（拡張子なし）。SCREENSHOTS.md の ID と同じ。
  id: string;
  alt: string;
};

const extensions = ['png', 'jpg', 'jpeg', 'webp'];

// 言語別のフォルダ（例: screenshots/en/）にあればそれを、無ければ日本語の画像を使う
function findFile(files: string[], id: string, locale: string, defaultLocale: string): string | undefined {
  const dirs = locale === defaultLocale ? [''] : [`${locale}/`, ''];
  for (const dir of dirs) {
    const found = extensions.map((ext) => `${dir}${id}.${ext}`).find((name) => files.includes(name));
    if (found) {
      return found;
    }
  }
  return undefined;
}

export default function Screenshot({id, alt}: Props): ReactNode {
  const {i18n} = useDocusaurusContext();
  const {files} = usePluginData('screenshots') as {files: string[]};
  const file = findFile(files, id, i18n.currentLocale, i18n.defaultLocale);
  const src = useBaseUrl(`/img/screenshots/${file ?? ''}`);

  if (!file) {
    return (
      <div className="screenshot-placeholder" role="img" aria-label={alt}>
        <Translate id="screenshot.placeholder" values={{alt, id}}>
          {'画像準備中：{alt}（{id}）'}
        </Translate>
      </div>
    );
  }
  return (
    <figure className="screenshot">
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
