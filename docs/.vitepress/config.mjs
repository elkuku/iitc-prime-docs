import { defineConfig } from 'vitepress';

// Dead internal links fail the build (VitePress default), so only finished pages are listed here.
export default defineConfig({
  title: 'IITC Prime Docs',
  description: 'User and developer guide for IITC Prime, the IITC app for Android and iOS',
  lang: 'en',
  // GitHub Pages serves the site below the repository name
  base: '/iitc-prime-docs/',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'User guide', link: '/user/', activeMatch: '/user/' },
      { text: 'Plugin guide', link: '/develop/', activeMatch: '^/develop/(?!app/)' },
      { text: 'App guide', link: '/develop/app/', activeMatch: '^/develop/app/' },
      { text: 'Download', link: 'https://iitc.app/download#iitc-prime' },
    ],
    sidebar: {
      '/user/': [
        {
          text: 'Get started',
          items: [
            { text: 'Overview', link: '/user/' },
            { text: 'Install', link: '/user/install' },
            { text: 'First start', link: '/user/first-start' },
            { text: 'The screen at a glance', link: '/user/screen' },
            { text: 'Move from IITC Mobile', link: '/user/from-iitc-mobile' },
          ],
        },
        {
          text: 'Use the map',
          items: [
            { text: 'Map and portals', link: '/user/map' },
            { text: 'Layers and highlighters', link: '/user/layers' },
            { text: 'Search and chat', link: '/user/search-chat' },
            { text: 'Location', link: '/user/location' },
            { text: 'Share and open links', link: '/user/share' },
          ],
        },
        {
          text: 'Set up the app',
          items: [
            { text: 'Plugins', link: '/user/plugins' },
            { text: 'Plugin catalogue', link: '/user/plugin-catalogue' },
            { text: 'Updates and channels', link: '/user/updates' },
            { text: 'Backup and restore', link: '/user/backup' },
            { text: 'Settings reference', link: '/user/settings' },
          ],
        },
        {
          text: 'Help',
          items: [
            { text: 'Troubleshooting', link: '/user/troubleshooting' },
            { text: 'Questions and privacy', link: '/user/faq' },
            { text: 'Report a bug', link: '/user/report-bug' },
          ],
        },
      ],
      '/develop/app/': [
        {
          text: 'Get started',
          items: [
            { text: 'Overview', link: '/develop/app/' },
            { text: 'Set up and build', link: '/develop/app/setup' },
          ],
        },
        {
          text: 'Understand the code',
          items: [
            { text: 'How the app works', link: '/develop/app/architecture' },
            { text: 'Plugins and updates', link: '/develop/app/plugin-loading' },
            { text: 'Native code and patches', link: '/develop/app/native-code' },
          ],
        },
        {
          text: 'Contribute',
          items: [
            { text: 'Common changes', link: '/develop/app/common-changes' },
            { text: 'Test your change', link: '/develop/app/tests' },
            { text: 'Pull requests and releases', link: '/develop/app/releases' },
          ],
        },
      ],
      '/develop/': [
        {
          text: 'Get started',
          items: [
            { text: 'Overview', link: '/develop/' },
            { text: 'How plugins run in Prime', link: '/develop/how-plugins-run' },
            { text: 'Example plugin', link: '/develop/example' },
            { text: 'Test on a device', link: '/develop/testing' },
          ],
        },
        {
          text: 'Build your plugin',
          items: [
            { text: 'Mobile interface', link: '/develop/mobile-interface' },
            { text: 'Files, sharing and logins', link: '/develop/files-sharing-logins' },
            { text: 'Storage and GM functions', link: '/develop/storage-gm' },
            { text: 'window.app reference', link: '/develop/window-app' },
          ],
        },
        {
          text: 'Share it',
          items: [
            { text: 'Publish a plugin', link: '/develop/publish' },
          ],
        },
      ],
    },
    outline: [2, 3],
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/IITC-CE/IITC-Prime' }],
    footer: {
      message: 'Unofficial draft. Not affiliated with Niantic Spatial, Inc.',
    },
  },
});
