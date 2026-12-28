import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import doccArtifacts from './scripts/docc-artifacts.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: 'Silicord',
      description: 'Documentation for Silicord, a Swift library for Discord bots on Apple Silicon.',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' } },
      logo: { src: './src/assets/mark.png' },
      favicon: '/favicon.png',
      customCss: ['./src/styles/theme.css'],
      expressiveCode: { defaultProps: { wrap: true } },
      head: [
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Silicord' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
      ],
      social: [
        { icon: 'github', label: 'Silicord framework on GitHub', href: 'https://github.com/itssuross/silicord' },
      ],
      editLink: { baseUrl: 'https://github.com/itssuross/silicord-website/edit/main/' },
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { slug: 'docs' },
            { slug: 'installation' },
            { slug: 'bot-setup' },
            { slug: 'guides/examples' },
          ],
        },
        {
          label: 'Fundamentals',
          items: [{ slug: 'concepts' }, { slug: 'architecture' }],
        },
        {
          label: 'Guides',
          items: [
            { slug: 'guides/rest' },
            { slug: 'guides/gateway' },
            { slug: 'guides/interactions' },
            { slug: 'guides/interaction-responses' },
          ],
        },
        {
          label: 'API reference',
          items: [{ slug: 'reference', label: 'Reference overview' }],
        },
        {
          label: 'Project information',
          items: [{ autogenerate: { directory: 'project' } }],
        },
      ],
    }),
    doccArtifacts(),
  ],
});
