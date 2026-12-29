import { ChapterMeta } from './types';

// 严格对齐《保险精算学》课程教学大纲第 1–6 章（与 recitation.ts 章节/小节题数及知识点精确同步）
export const CHAPTERS: ChapterMeta[] = [
  {
    id: 1,
    title: '第一章 利息理论基础',
    totalQuestions: 6,
    totalPoints: 35,
    sections: [
      { id: '1.1', title: '利息的度量', questionCount: 1, points: 6 },
      { id: '1.2', title: '积累方式对比', questionCount: 1, points: 6 },
      { id: '1.3', title: '利率与贴现率换算', questionCount: 2, points: 12 },
      { id: '1.4', title: '利息力与连续复利', questionCount: 1, points: 6 },
      { id: '1.5', title: '等价方程与求解原则', questionCount: 1, points: 5 },
    ],
  },
  {
    id: 2,
    title: '第二章 确定年金',
    totalQuestions: 6,
    totalPoints: 34,
    sections: [
      { id: '2.1', title: '年金概念与分类', questionCount: 2, points: 11 },
      { id: '2.2', title: '期初付年金', questionCount: 1, points: 6 },
      { id: '2.3', title: '延期年金', questionCount: 1, points: 5 },
      { id: '2.4', title: '高频率与连续年金', questionCount: 1, points: 6 },
      { id: '2.5', title: '变额与永续年金', questionCount: 1, points: 6 },
    ],
  },
  {
    id: 3,
    title: '第三章 生命表基础',
    totalQuestions: 6,
    totalPoints: 34,
    sections: [
      { id: '3.1', title: '寿命分布与剩余寿命', questionCount: 4, points: 22 },
      { id: '3.2', title: '经验生命表的构造', questionCount: 1, points: 6 },
      { id: '3.3', title: '分数年龄假设', questionCount: 1, points: 6 },
    ],
  },
  {
    id: 4,
    title: '第四章 趸缴纯保费',
    totalQuestions: 6,
    totalPoints: 34,
    sections: [
      { id: '4.1', title: '厘定原理与分类', questionCount: 1, points: 5 },
      { id: '4.2', title: '死亡即刻赔付型', questionCount: 2, points: 11 },
      { id: '4.3', title: '死亡年末赔付型', questionCount: 1, points: 6 },
      { id: '4.4', title: 'UDD 下的两种赔付转换', questionCount: 1, points: 6 },
      { id: '4.5', title: '换算函数（计算基数）', questionCount: 1, points: 6 },
    ],
  },
  {
    id: 5,
    title: '第五章 年金的精算现值',
    totalQuestions: 6,
    totalPoints: 34,
    sections: [
      { id: '5.1', title: '生存年金与纯生存险', questionCount: 1, points: 5 },
      { id: '5.2', title: '连续生存年金', questionCount: 2, points: 11 },
      { id: '5.3', title: '离散型生存年金', questionCount: 2, points: 12 },
      { id: '5.4', title: '年付 h 次生存年金', questionCount: 1, points: 6 },
    ],
  },
  {
    id: 6,
    title: '第六章 期缴均衡保费与毛保费',
    totalQuestions: 6,
    totalPoints: 35,
    sections: [
      { id: '6.1', title: '完全连续型均衡纯保费', questionCount: 1, points: 6 },
      { id: '6.2', title: '完全离散型均衡纯保费', questionCount: 1, points: 6 },
      { id: '6.3', title: '半连续型均衡纯保费', questionCount: 1, points: 6 },
      { id: '6.4', title: '年缴 m 次均衡纯保费', questionCount: 1, points: 5 },
      { id: '6.5', title: '均衡毛保费与费用分类', questionCount: 2, points: 12 },
    ],
  },
];

// 兼容组件导入命名
export const chaptersMeta: ChapterMeta[] = CHAPTERS;

export default CHAPTERS;
