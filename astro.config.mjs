import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGithubAlerts from './src/utils/remark-github-alerts.mjs';

export default defineConfig({
  site: 'https://lucas-vasconcelos-pirani-carneiro.github.io',
  base: '/site-pessoal',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkGithubAlerts],
      rehypePlugins: [rehypeKatex],
    }),
  },
});
