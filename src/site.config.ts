/**
 * ============================================================
 *  站点总配置文件（个人信息、站名、导航、页脚都在这里修改！）
 * ============================================================
 */

export const SITE_CONFIG = {
  // 网站名称与副标题
  title: '拾光手账',
  subtitle: '温暖记录思考、生活与光影的纸本角落',
  domain: 'https://finaleai.top',
  language: 'zh-CN',

  // 站长个人信息（显示在首页顶部 Hero 区域）
  author: {
    name: 'Finale',
    avatar: '/images/avatar.jpg',
    greeting: '你好，欢迎来到我的手账角落',
    bio: '在这里慢慢写字、存放喜欢的光影、记录读书观影与日常闪念。希望这些温和的文字，能在某个午后陪你片刻。',
    status: '正在慢慢写字与收集生活灵感',
    location: '中国 · 线上书房',
    email: 'hello@finaleai.top',
    // 首页展示的个人小标签
    interests: ['长文随笔', '咖啡与午后', '胶片光影', '慢生活'],
    // 社交/联系链接（不需要的直接删掉对应项即可）
    socials: [
      { label: 'GitHub', href: 'https://github.com', icon: 'github' },
      { label: '写信给我', href: 'mailto:hello@finaleai.top', icon: 'mail' },
    ],
  },

  // 顶部导航栏
  nav: [
    { label: '首页', href: '/' },
    { label: '归档与标签', href: '/archive' },
    { label: '碎碎念', href: '/moments' },
    { label: '书影音 · 友链', href: '/library' },
  ],

  // 页脚文字
  footer: {
    since: 2026,
    note: '用温和的文字，留住流逝的时间。',
  },
} as const;
