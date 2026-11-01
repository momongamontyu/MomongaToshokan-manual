import MDXComponents from '@theme-original/MDXComponents';
import Screenshot from '@site/src/components/Screenshot';

// 説明書の .md / .mdx から import なしで <Screenshot> を使えるようにする。
export default {
  ...MDXComponents,
  Screenshot,
};
