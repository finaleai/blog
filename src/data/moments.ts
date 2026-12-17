/**
 * ============================================================
 *  随记数据文件（像手账便签一样的短句与随手拍记录）
 *  新记录使用独立的 id，页面会按日期排序。
 * ============================================================
 */

export interface MomentItem {
  kind?: 'travel' | 'daily'; // 旅行手记或个人日常，未指定时归为日常
  id: string;         // 用于记录链接，发布后保持稳定
  date: string;       // 例如：2026-11-27 16:40
  mood: string;       // 心情或场景标签
  content: string;    // 文字内容（支持换行）
  images?: {
    src: string;
    alt: string;
  }[];
  location?: string;
}

export const MOMENTS: MomentItem[] = [];
