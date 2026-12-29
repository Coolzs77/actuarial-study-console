export interface HandbookSectionMeta {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  group: '核心章节（第1–6章）' | '附录速查';
}

export const HANDBOOK_GROUPS: HandbookSectionMeta['group'][] = [
  '核心章节（第1–6章）',
  '附录速查',
];

export const HANDBOOK_SECTIONS: HandbookSectionMeta[] = [
  {
    id: 'ch1',
    label: '第一章 利息理论基础',
    shortLabel: '第1章 利息理论',
    badge: '01',
    group: '核心章节（第1–6章）',
  },
  {
    id: 'ch2',
    label: '第二章 确定年金',
    shortLabel: '第2章 确定年金',
    badge: '02',
    group: '核心章节（第1–6章）',
  },
  {
    id: 'ch3',
    label: '第三章 生命表基础',
    shortLabel: '第3章 生命表',
    badge: '03',
    group: '核心章节（第1–6章）',
  },
  {
    id: 'ch4',
    label: '第四章 趸缴纯保费',
    shortLabel: '第4章 趸缴纯保费',
    badge: '04',
    group: '核心章节（第1–6章）',
  },
  {
    id: 'ch5',
    label: '第五章 年金的精算现值',
    shortLabel: '第5章 生存年金',
    badge: '05',
    group: '核心章节（第1–6章）',
  },
  {
    id: 'ch6',
    label: '第六章 期缴均衡保费与毛保费',
    shortLabel: '第6章 期缴与毛保费',
    badge: '06',
    group: '核心章节（第1–6章）',
  },
  {
    id: 'formula-sheet',
    label: '附录：精算符号、换算函数与恒等式速查',
    shortLabel: '附录 符号速查',
    badge: '附',
    group: '附录速查',
  },
];

const SECTION_ID_SET = new Set(HANDBOOK_SECTIONS.map((s) => s.id));

/**
 * 将任意讲义锚点（如 ch1..ch6 / sec4_2 / formula / commutation / appendix）解析为独立章节文件 ID 与内部 hash。
 */
export function resolveHandbookTarget(anchor?: string): { sectionId: string; hash: string } {
  const raw = (anchor || '').replace(/^#/, '').trim();
  if (!raw) return { sectionId: 'ch1', hash: '' };
  if (SECTION_ID_SET.has(raw)) return { sectionId: raw, hash: '' };
  const secMatch = raw.match(/^sec([1-6])_\d+$/);
  if (secMatch) {
    return { sectionId: `ch${secMatch[1]}`, hash: raw };
  }
  if (
    raw === 'formula' ||
    raw === 'formulas' ||
    raw === 'appendix' ||
    raw === 'commutation' ||
    raw === 'symbols' ||
    raw === 'identities'
  ) {
    return { sectionId: 'formula-sheet', hash: raw === 'formula' || raw === 'appendix' ? '' : raw };
  }
  return { sectionId: 'ch1', hash: '' };
}
