export const repositories = [
  { id: 'chaoxishilian', title: '潮蚀 · 潮汐试炼', category: '游戏', description: '在浏览器里守住潮水边的阵地。切换三种武器，爬上补给箱躲过围攻，试着撑到第八波。', demo: 'https://finaleai.github.io/chaoxishilian/' },
  { id: 'story-without-a-main-text', title: '无正文推理故事', category: '写作', description: '每天一则中英双语短谜案。故事藏在零散的文字记录里，读者自己把线索拼起来。' },
  { id: 'tidytrail', title: 'TidyTrail', category: 'Windows', description: '从一堆子文件夹里找出指定类型的文件，集中整理到一起。整理后还能按记录撤销。' },
  { id: 'LaunchLens', title: 'LaunchLens', category: 'Windows', description: '看看哪些程序在后台运行、占了多少资源，再查查它们是怎么启动的。' },
  { id: 'creative-discovery', title: 'Creative Discovery', category: 'Codex', description: '给 Codex 一个研究问题，让它列出不同解法，再一起检查哪些想法值得做实验。支持中英文。' },
  { id: 'blog', title: '拾光手账', category: '网站', description: '你正在读的这个网站。用 Markdown 写文章，读者可以搜索、收藏，或把长文存到本地慢慢看。' },
];

export const experiments = [
  { id: 'microring', title: '微环滤波器', description: '同一只小环，换个波长，光就换了出口。谐振时光在环里积累，再从另一根波导离开。偏离谐振时，大部分光沿原路直行。', poster: '左右对比谐振与失谐时环内的光场', first: '光刚进入直波导时的场分布', chart: '透射谱上，直通端的低谷对应下载端的峰值。' },
  { id: 'coupler', title: '定向耦合器', description: '两条波导没有接触，光却能从一条转到另一条。把间隙从 100 纳米拉大到 200 纳米，光完成一次转移的距离从约 15 微米变成 38 微米。', poster: '三种波导间隙下光的转移过程', first: '三组平行波导的入射光场', chart: '第二根波导中的功率随距离起伏，间隙越小，第一次峰值来得越早。' },
  { id: 'mmi', title: '多模干涉分束器', description: '让一束光穿过一块较宽的硅波导。不同模式一路叠加，先出现四个亮点，再变成三个、两个，最后又合成一个。', poster: '光在矩形波导内形成多个亮点', first: '一束光从窄波导进入宽波导', chart: '在约 14 微米处接上两根输出波导，就能把光近似平分。' },
  { id: 'grating', title: '光栅耦合器', description: '硅片上的每一道浅槽都会把一小部分光散射出去。它们在特定方向叠加成一束光，波长变化时，出射方向也随之改变。', poster: '光从芯片表面斜向射出，部分能量向下泄漏', first: '光到达第一道光栅之前的入射方向' },
];
