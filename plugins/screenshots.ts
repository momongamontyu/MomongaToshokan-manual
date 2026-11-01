import fs from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';

// static/img/screenshots/ にある画像ファイルの一覧（言語別のサブフォルダを含む）を、ビルド時にサイトへ渡す。
// <Screenshot> はこの一覧を見て、画像が無ければ差し替え待ちの枠を表示する。
export default function screenshotsPlugin(context: LoadContext): Plugin<string[]> {
  const dir = path.join(context.siteDir, 'static', 'img', 'screenshots');
  return {
    name: 'screenshots',
    async loadContent() {
      if (!fs.existsSync(dir)) {
        return [];
      }
      return fs
        .readdirSync(dir, {recursive: true, encoding: 'utf8'})
        .map((name) => name.split(path.sep).join('/'))
        .filter((name) => /\.(png|jpe?g|webp)$/i.test(name));
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({files: content});
    },
    getPathsToWatch() {
      return [path.join(dir, '**', '*')];
    },
  };
}
