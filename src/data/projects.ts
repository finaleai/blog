import { translate } from '../utils/locale';

export function projectsFor(en: boolean) {
  const t = translate(en);
  const repositories = [
    { id: 'chaoxishilian', title: t('潮蚀 · 潮汐试炼', 'Tide Trials'), category: t('游戏', 'Game'), description: t('在浏览器里守住潮水边的阵地。切换三种武器，爬上补给箱躲过围攻，试着撑到第八波。', 'Defend your patch of shoreline in the browser. Switch between three weapons and climb supply crates to escape the swarm. Can you survive eight waves?'), demo: 'https://finaleai.github.io/chaoxishilian/' },
    { id: 'story-without-a-main-text', title: t('无正文推理故事', 'A Story Without a Main Text'), category: t('写作', 'Writing'), description: t('每天一则中英双语短谜案。故事藏在零散的文字记录里，读者自己把线索拼起来。', 'A daily mystery in English and Chinese. Piece the story together from scattered written records.') },
    { id: 'tidytrail', title: 'TidyTrail', category: 'Windows', description: t('从一堆子文件夹里找出指定类型的文件，集中整理到一起。整理后还能按记录撤销。', 'Find files of a chosen type across many subfolders, collect them in one place and use the log to undo the move.') },
    { id: 'LaunchLens', title: 'LaunchLens', category: 'Windows', description: t('看看哪些程序在后台运行、占了多少资源，再查查它们是怎么启动的。', 'See what’s running in the background, how much of your system it uses and what launched each program.') },
    { id: 'creative-discovery', title: 'Creative Discovery', category: 'Codex', description: t('给 Codex 一个研究问题，让它列出不同解法，再一起检查哪些想法值得做实验。支持中英文。', 'Give Codex a research question, explore different approaches and decide which ideas are worth testing. Available in English and Chinese.') },
  ];

  const experiments = [
    { id: 'microring', title: t('微环滤波器', 'Microring filter'), description: t('同一只小环，换个波长，光就换了出口。谐振时光在环里积累，再从另一根波导离开。偏离谐振时，大部分光沿原路直行。', 'Change the wavelength and light leaves the same ring through a different port. At resonance, light builds up in the ring and exits through a second waveguide. Off resonance, most of it travels straight through.'), poster: t('左右对比谐振与失谐时环内的光场', 'Fields in the ring on and off resonance'), first: t('光刚进入直波导时的场分布', 'The field as light enters the straight waveguide'), chart: t('透射谱上，直通端的低谷对应下载端的峰值。', 'Each dip in transmission at the through port lines up with a peak at the drop port.') },
    { id: 'coupler', title: t('定向耦合器', 'Directional coupler'), description: t('两条波导没有接触，光却能从一条转到另一条。把间隙从 100 纳米拉大到 200 纳米，光完成一次转移的距离从约 15 微米变成 38 微米。', 'Light can travel from one waveguide to another across a gap. Widen the gap from 100 to 200 nm and the distance required for a full transfer increases from about 15 to 38 μm.'), poster: t('三种波导间隙下光的转移过程', 'Light transfer across three different gaps'), first: t('三组平行波导的入射光场', 'Input fields in three pairs of parallel waveguides'), chart: t('第二根波导中的功率随距离起伏，间隙越小，第一次峰值来得越早。', 'Power in the second waveguide oscillates with distance. A narrower gap brings the first peak closer to the input.') },
    { id: 'mmi', title: t('多模干涉分束器', 'Multimode interference splitter'), description: t('让一束光穿过一块较宽的硅波导。不同模式一路叠加，先出现四个亮点，再变成三个、两个，最后又合成一个。', 'A beam enters a wider silicon waveguide. As its modes interfere, four bright spots give way to three, then two, then one.'), poster: t('光在矩形波导内形成多个亮点', 'Multiple bright spots in a rectangular waveguide'), first: t('一束光从窄波导进入宽波导', 'A beam entering the wider section'), chart: t('在约 14 微米处接上两根输出波导，就能把光近似平分。', 'Placing two output waveguides at about 14 μm splits the light into roughly equal parts.') },
    { id: 'grating', title: t('光栅耦合器', 'Grating coupler'), description: t('硅片上的每一道浅槽都会把一小部分光散射出去。它们在特定方向叠加成一束光，波长变化时，出射方向也随之改变。', 'Each shallow groove in the silicon scatters a little light. The scattered waves add up to a beam whose angle changes with wavelength.'), poster: t('光从芯片表面斜向射出，部分能量向下泄漏', 'Light emerging from the chip at an angle, with some power leaking downward'), first: t('光到达第一道光栅之前的入射方向', 'The incoming beam before the first groove') },
  ];
  return { repositories, experiments };
}
