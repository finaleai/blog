/** 站点信息与导航。配图和字体规范见《星海版维护说明》。 */
export const SITE_CONFIG = {
  title: '拾光手账',
  brand: 'finaleai',
  subtitle: '在星空与海之间，记录生活、光影与思考。',
  domain: import.meta.env.SITE!,
  language: 'zh-CN',
  cover: '/images/star-coast.webp',
  author: {
    name: 'Finaleai',
    qq: '2741051016',
    avatar: '/images/finale.webp',
    github: 'https://github.com/finaleai',
  },
  nav: [
    { label: '首页', english: 'Home', href: '/' },
    { label: '笔记', english: 'Notes', href: '/kb/' },
    { label: '博客', english: 'Blog', href: '/archive' },
    { label: '项目', english: 'Projects', href: '/projects' },
  ],
} as const;
