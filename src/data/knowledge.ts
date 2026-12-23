export const KNOWLEDGE_SECTIONS = [
  {
    id: 'devices',
    title: '设备记录',
    english: 'Devices',
    description: '型号、配置改动、日常体验和维护记录。',
  },
  {
    id: 'guides',
    title: '使用方法',
    english: 'Guides',
    description: '初次设置、日常操作和故障排查。',
  },
  {
    id: 'references',
    title: '参考资料',
    english: 'References',
    description: '值得回看的教程、手册和原文链接。',
  },
] as const;

export type KnowledgeSection = (typeof KNOWLEDGE_SECTIONS)[number]['id'];
