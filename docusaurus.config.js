// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '小葱的个人博客',
  tagline: '我要在我的身上克服整个时代，我不可能把一生荒废在俗套的生活里！',
  url: 'https://your-docusaurus-test-site.com',
  baseUrl: process.env.NODE_ENV === 'development' ? '/' : '/xiaocong-website/build/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: '小葱',
        logo: {
          alt: 'My Site Logo',
          src: '/img/1.jpeg',
        },
        items: [
          // {
          //   type: 'doc',
          //   docId: 'intro',
          //   position: 'left',
          //   label: '推荐电影',
          // },
          // {to: '/blog', label: '推荐电视剧', position: 'left'},
          // {to: '/blog', label: '推荐书籍', position: 'left'},
          {to: '/docs/board-game/recommendation1', label: '推荐桌游', position: 'left'},
          {to: '/docs/reading/', label: '推荐书籍', position: 'left'},
          {to: '/docs/podcast/recommend', label: '推荐播客', position: 'left'},
          // {to: '/blog', label: '推荐博客', position: 'left'},
          // {to: '/blog', label: '推荐音乐', position: 'left'},
          // {to: '/blog', label: '推荐up主', position: 'left'},
          {to: '/docs/movie/', label: '电影推荐', position: 'left'},
          {to: '/docs/my-opinion/to-my-34', label: '我的思考', position: 'left'},
          {to: '/docs/travel/dali', label: '旅行', position: 'left'},
          {to: '/resume', label: '简历', position: 'left'},
          // {to: '/docs/learning/photography', label: '学习', position: 'left'},
          // {to: '/docs/invest/card', label: '投资笔记',  position: 'left'}
          // {
          //   href: 'https://github.com/facebook/docusaurus',
          //   label: 'GitHub',
          //   position: 'right',
          // },

        ],
      },
      footer: {
        style: 'dark',
        logo: {
          src: '/img/1.png'
        }
      },
      //   style: 'dark',
      //   links: [
      //     {
      //       title: 'Docs',
      //       items: [
      //         {
      //           label: 'Tutorial',
      //           to: '/docs/intro',
      //         },
      //       ],
      //     },
      //     {
      //       title: 'Community',
      //       items: [
      //         {
      //           label: 'Stack Overflow',
      //           href: 'https://stackoverflow.com/questions/tagged/docusaurus',
      //         },
      //         {
      //           label: 'Discord',
      //           href: 'https://discordapp.com/invite/docusaurus',
      //         },
      //         {
      //           label: 'Twitter',
      //           href: 'https://twitter.com/docusaurus',
      //         },
      //       ],
      //     },
      //     {
      //       title: 'More',
      //       items: [
      //         {
      //           label: 'Blog',
      //           to: '/blog',
      //         },
      //         {
      //           label: 'GitHub',
      //           href: 'https://github.com/facebook/docusaurus',
      //         },
      //       ],
      //     },
      //   ],
      //   copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
      // },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
