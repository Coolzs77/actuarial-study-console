// 题库来源与讲义页码锚点映射（严格限定第 1–6 章，不含实验与第 7–10 章）

export function stripTrailingPptTag(title: string): string {
  return title
    .replace(/\s*[（(][^()（）]*(?:讲义|课件|p\d|P\d|真题|复习|题库|第\d+章|第\d+周|勘误)[^()（）]*[）)]\s*$/, '')
    .trim();
}

export const RECITATION_PPT_REFS: Record<number, string> = {
  1: '第1章课件 p16–p21',
  2: '第1章课件 p29–p33',
  3: '第1章课件 p34–p35',
  4: '第1章课件 p36–p39',
  5: '第1章课件 p40–p48',
  6: '第1章课件 p53–p63',
  7: '第2章课件 p5–p6',
  8: '第2章课件 p7–p19',
  9: '第2章课件 p22–p37',
  10: '第2章课件 p39–p44',
  11: '第2章课件 p45–p57, p74',
  12: '第2章课件 p62–p78',
  13: '第3章课件 p6–p17',
  14: '第3章课件 p20–p23',
  15: '第3章课件 p24–p28',
  16: '第3章课件 p29–p34',
  17: '第3章课件 p37–p49',
  18: '第3章课件 p52–p72（勘误修正）',
  19: '第4章课件 p7–p13',
  20: '第4章课件 p15–p49（勘误修正）',
  21: '第4章课件 p50–p57（勘误修正）',
  22: '第4章课件 p59–p72',
  23: '第4章课件 p76–p81',
  24: '第4章课件 p84–p96',
  25: '第5章课件 p6–p11',
  26: '第5章课件 p13–p20',
  27: '第5章课件 p25–p33',
  28: '第5章课件 p36–p52',
  29: '第5章课件 p39–p48',
  30: '第5章课件 p54–p65',
  31: '第6章课件 p3–p22',
  32: '第6章课件 p23–p32',
  33: '第6章课件 p39–p48',
  34: '第6章课件 p49–p73（勘误修正）',
  35: '第6章课件 p79–p92（勘误修正）',
  36: '第6章课件 p97–p105',
};

export const HOMEWORK_PPT_REFS: Record<number, string> = {
  1: '第1章课件 例1.4 p46–p47',
  2: '老师题库 第1章第8题（勘误修正）',
  3: '第2章课件 遗产分配例题 p83–p84',
  4: '老师题库 第2章第1题、第5题',
  5: '第3章课件 生命表填空 p49',
  6: '第3章课件 三大假设对比 p72–p73（勘误修正）',
  7: '第4章课件 例4.1、例4.4 p20–p21, p44–p45',
  8: '第4章课件 例4.2、例4.3 p25–p27, p34–p37（勘误修正）',
  9: '第5章课件 例3.3、例3.5 p21–p23, p32–p33',
  10: '第5章课件 p59–p61 及题库第5章第6题',
  11: '第6章课件 例4.5 p89–p92（勘误修正）',
  12: '老师题库 第6章第11题（勘误修正）',
};

export const TERM_PPT_REFS: Record<number, string> = {};
export const FILL_PPT_REFS: Record<number, string> = {};
export const CHOICE_PPT_REFS: Record<number, string> = {};
export const CALC_PPT_REFS: Record<number, string> = {};
export const SHORT_PPT_REFS: Record<number, string> = {};
export const ESSAY_PPT_REFS: Record<number, string> = {};
