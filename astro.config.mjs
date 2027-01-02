import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import doccArtifacts from './scripts/docc-artifacts.mjs';
import { netlifyHeaders, productionSite, siteHeaders } from './scripts/site-policy.mjs';

export default defineConfig({
  site: productionSite(process.env),
  output: 'static',
  vite: { preview: { headers: siteHeaders } },
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: 'Silicord',
      description: 'Documentation for Silicord, a Swift library for Discord bots on Apple Silicon.',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' } },
      logo: { src: './public/silicord.svg' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/theme.css'],
      components: { Search: './src/components/Search.astro' },
      routeMiddleware: './src/route-metadata.ts',
      expressiveCode: { defaultProps: { wrap: true } },
      head: [
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Silicord' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
      ],
      social: [
        { icon: 'github', label: 'Silicord framework on GitHub', href: 'https://github.com/SilicordHQ/silicord' },
        { icon: 'discord', label: 'Join the Silicord Discord', href: 'https://discord.gg/Pe9BpwgtZr' },
      ],
      editLink: { baseUrl: 'https://github.com/SilicordHQ/website/edit/main/' },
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
            { slug: 'guides/rich-messages' },
            { slug: 'guides/guild-resources' },
            { slug: 'guides/gateway' },
            { slug: 'guides/interactions' },
            { slug: 'guides/interaction-responses' },
          ],
        },
        {
          label: 'API reference',
          items: [{ slug: 'reference', label: 'Reference overview' }, { slug: 'reference-agents' }],
        },
        {
          label: 'Project information',
          items: [{ autogenerate: { directory: 'project' } }],
        },
        {
          label: 'Ecosystem',
          items: [
            { label: 'Standalone examples', link: 'https://github.com/SilicordHQ/examples' },
            { label: 'Bot template', link: 'https://github.com/SilicordHQ/bot-template' },
            { label: 'Community bot', link: 'https://github.com/SilicordHQ/community-bot' },
          ],
        },
      ],
    }),
    doccArtifacts(),
    netlifyHeaders(),
  ],
});
