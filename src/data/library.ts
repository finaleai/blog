/**
 * ============================================================
 *  书影音记录 & 友情链接数据文件
 *  直接按格式新增或修改即可！
 * ============================================================
 */

export type MediaType = 'book' | 'movie' | 'music';

export interface MediaItem {
  title: string;
  creator: string;   // 作者 / 导演 / 音乐人
  type: MediaType;
  rating: number;    // 1 - 5 星
  date: string;      // 打卡月份或日期
  status: '已完成' | '在看/在读' | '想看';
  note: string;      // 一句话短评
}

export interface FriendLink {
  name: string;
  url: string;
  description: string;
  tag: string;
}

export const MEDIA_ITEMS: MediaItem[] = [
  {
    title: '悉达多',
    creator: '赫尔曼·黑塞',
    type: 'book',
    rating: 5,
    date: '2026.11',
    status: '已完成',
    note: '每隔几年重读都会有不同的回响。人生的答案无法靠说教习得，只能在亲身经历的河流里听见。',
  },
  {
    title: '设计中的设计',
    creator: '原研哉',
    type: 'book',
    rating: 5,
    date: '2026.10',
    status: '已完成',
    note: '关于留白、纸张触感与“日常之美”的温柔启发，也是我想把这个网站做成温暖纸感手账风的灵感来源。',
  },
  {
    title: '完美的日子 (Perfect Days)',
    creator: '维姆·文德斯',
    type: 'movie',
    rating: 5,
    date: '2026.11',
    status: '已完成',
    note: '树影摇曳的木漏日、卡带里的老歌、胶片相机和二手平装书。把平凡的一天过出诗意，本身就是一种了不起的能力。',
  },
  {
    title: '小森林 · 夏秋篇',
    creator: '森淳一',
    type: 'movie',
    rating: 4,
    date: '2026.09',
    status: '已完成',
    note: '每当觉得生活节奏太快时就想翻出来看一遍，食物与四季的秩序最能安抚人心。',
  },
  {
    title: 'In the Morning Light',
    creator: 'Yanni / 午后轻音乐清单',
    type: 'music',
    rating: 4,
    date: '2026.11',
    status: '在看/在读',
    note: '写长文章时循环播放的背景音，清透但不打扰思绪，像清晨刚推开窗的空气。',
  },
];

export const FRIEND_LINKS: FriendLink[] = [
  {
    name: 'Astro 官方文档',
    url: 'https://docs.astro.build/zh-cn/',
    description: '现代轻量静态网站框架，驱动本站的幕后引擎。',
    tag: '技术文档',
  },
  {
    name: 'Cloudflare Pages',
    url: 'https://pages.cloudflare.com/',
    description: '免费、稳定、免备案的静态网站托管平台。',
    tag: '托管工具',
  },
  {
    name: '虚位以待 · 欢迎交换友链',
    url: 'mailto:hello@finaleai.top',
    description: '如果你也有一个认真写字的小站，欢迎写信告诉我你的网址与简介。',
    tag: '友链招募',
  },
];
