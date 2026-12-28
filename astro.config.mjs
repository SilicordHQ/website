import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Silicord',
      description: 'Documentation for Silicord, a Swift library for Discord bots on Apple Silicon.',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' } },
      logo: { src: './src/assets/mark.png' },
      favicon: '/favicon.png',
      customCss: ['./src/styles/theme.css'],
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
          label: 'Start here',
          items: [
            { slug: 'docs' },
            { slug: 'installation' },
            { slug: 'concepts' },
          ],
        },
        {
          label: 'Guides',
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        {
          label: 'Reference',
          items: [{ slug: 'reference' }],
        },
        {
          label: 'Project',
          items: [{ autogenerate: { directory: 'project' } }],
        },
      ],
    }),
  ],
});
