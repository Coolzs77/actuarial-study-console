// tests/verifyData.ts
// Comprehensive Data Validation, Scope Hygiene & KaTeX Assertions for Actuarial Study Console

import katex from 'katex';
import {
  chaptersMeta,
  HANDBOOK_SECTIONS,
  recitationQuestions,
  homeworkQuestions,
  terminologyList,
  fillInQuestions,
  singleChoiceQuestions,
  multiChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
  generateMockExamPaper,
  ACTUARIAL_KEYWORDS,
} from '../src/data/index';

console.log('====================================================');
console.log('   ACTUARIAL STUDY CONSOLE - DATA & KATEX AUDIT     ');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, details?: string) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${testName}`);
    if (details) console.error(`       Details: ${details}`);
    failCount++;
  }
}

function checkKatexAndDelimiters(label: string, texts: { id: number; field: string; text: string }[]) {
  let mathCount = 0;
  const errors: string[] = [];
  const singleDollarHits: string[] = [];

  for (const item of texts) {
    const s = item.text || '';
    const displayMatches = s.match(/\$\$/g) || [];
    if (displayMatches.length % 2 !== 0) {
      errors.push(`${label} #${item.id}.${item.field}: odd number of $$ (${displayMatches.length})`);
      continue;
    }

    let stripped = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => {
      mathCount++;
      try {
        katex.renderToString(tex.trim(), { displayMode: true, throwOnError: true });
      } catch (e: unknown) {
        errors.push(`${label} #${item.id}.${item.field} display error: ${(e as Error).message}`);
      }
      return ' ';
    });

    const openParen = (stripped.match(/\\\(/g) || []).length;
    const closeParen = (stripped.match(/\\\)/g) || []).length;
    if (openParen !== closeParen) {
      errors.push(`${label} #${item.id}.${item.field}: unbalanced \\( (${openParen}) vs \\) (${closeParen})`);
    }
    stripped = stripped.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex: string) => {
      mathCount++;
      try {
        katex.renderToString(tex.trim(), { displayMode: false, throwOnError: true });
      } catch (e: unknown) {
        errors.push(`${label} #${item.id}.${item.field} inline error: ${(e as Error).message}`);
      }
      return ' ';
    });

    // Exclude literal currency like $1000 / $1.50 / US$100
    const residual = stripped.replace(/\\\$/g, '').replace(/(?:US)?\$\d[\d.,]*/g, '');
    if (residual.includes('$')) {
      const idx = residual.indexOf('$');
      singleDollarHits.push(
        `${label} #${item.id}.${item.field}: "${residual.slice(Math.max(0, idx - 12), idx + 18)}"`
      );
    }
    if (stripped.includes('\\(') || stripped.includes('\\)')) {
      errors.push(`${label} #${item.id}.${item.field}: leftover \\( or \\)`);
    }
  }

  assert(
    errors.length === 0,
    `${label}: KaTeX throwOnError:true & delimiter balance (${mathCount} formulas)`,
    errors.slice(0, 8).join(' | ')
  );
  assert(
    singleDollarHits.length === 0,
    `${label}: zero stray single $ math delimiters`,
    singleDollarHits.slice(0, 8).join(' | ')
  );
}

// 1. Chapters, Handbook Sections & Recitation Assertions
assert(chaptersMeta.length === 6, 'Chapters count is strictly 6 (Ch1–Ch6)', `Got ${chaptersMeta.length}`);
assert(HANDBOOK_SECTIONS.length === 7, 'HANDBOOK_SECTIONS count is strictly 7 (ch1..ch6 + formula-sheet)', `Got ${HANDBOOK_SECTIONS.length}`);
assert(recitationQuestions.length >= 28 && recitationQuestions.length <= 42, `Recitation question count in 28–42 range (got ${recitationQuestions.length})`);
assert(recitationQuestions.every((q, i) => q.id === i + 1), `Recitation IDs strictly continuous 1..${recitationQuestions.length}`);
assert(
  recitationQuestions.every((q) => q.chapterId >= 1 && q.chapterId <= 6),
  'All recitation questions belong to Ch1–Ch6'
);

const totalPts = recitationQuestions.reduce((s, q) => s + q.points, 0);
assert(
  chaptersMeta.reduce((s, c) => s + c.totalQuestions, 0) === recitationQuestions.length,
  'chaptersMeta totalQuestions sums strictly to recitationQuestions.length',
  `Meta sum=${chaptersMeta.reduce((s, c) => s + c.totalQuestions, 0)}, actual=${recitationQuestions.length}`
);
assert(
  chaptersMeta.every((c) => c.totalQuestions === recitationQuestions.filter((q) => q.chapterId === c.id).length),
  'Every chapterMeta.totalQuestions matches actual recitation count per chapter',
  chaptersMeta
    .map((c) => `ch${c.id}:${c.totalQuestions}/${recitationQuestions.filter((q) => q.chapterId === c.id).length}`)
    .join(', ')
);
assert(
  chaptersMeta.every((c) => c.totalPoints === recitationQuestions.filter((q) => q.chapterId === c.id).reduce((s, q) => s + q.points, 0)),
  'Every chapterMeta.totalPoints matches actual recitation points per chapter',
  chaptersMeta
    .map((c) => `ch${c.id}:${c.totalPoints}/${recitationQuestions.filter((q) => q.chapterId === c.id).reduce((s, q) => s + q.points, 0)}`)
    .join(', ')
);
assert(
  chaptersMeta.reduce((s, c) => s + c.totalPoints, 0) === totalPts,
  'Chapter totalPoints matches recitation sum',
  `Meta sum=${chaptersMeta.reduce((s, c) => s + c.totalPoints, 0)}, actual=${totalPts}`
);
assert(
  recitationQuestions.every((q) => Array.isArray(q.keywords) && q.keywords.length >= 4 && q.keywords.filter((k) => q.content.includes(k)).length >= 3),
  'All recitation cards have >= 4 keywords with >= 3 appearing verbatim in content',
  recitationQuestions
    .filter((q) => !Array.isArray(q.keywords) || q.keywords.length < 4 || q.keywords.filter((k) => q.content.includes(k)).length < 3)
    .map((q) => `#${q.id}`)
    .join(', ')
);
assert(
  recitationQuestions.every((q) => /\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.content) && /\n\s{2,}-\s+\*\*/.test(q.content)),
  'All recitation cards follow 4-tier hierarchy (*（一）...* + indented - **...**)',
  recitationQuestions
    .filter((q) => !/\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.content) || !/\n\s{2,}-\s+\*\*/.test(q.content))
    .map((q) => `#${q.id}`)
    .join(', ')
);
assert(Array.isArray(ACTUARIAL_KEYWORDS) && ACTUARIAL_KEYWORDS.length >= 60, `ACTUARIAL_KEYWORDS >= 60 terms (got ${ACTUARIAL_KEYWORDS?.length})`);

// 2. Homework Assertions
assert(homeworkQuestions.length === 12, 'Curated homework count is strictly 12', `Got ${homeworkQuestions.length}`);
assert(homeworkQuestions.every((q, i) => q.id === i + 1), 'Homework IDs strictly continuous 1..12');
assert(
  [1, 2, 3, 4, 5, 6].every((ch) => homeworkQuestions.filter((q) => q.chapterId === ch).length === 2),
  'Homework has exactly 2 exemplary problems per chapter (Ch1–Ch6)'
);
assert(homeworkQuestions.every((q) => Array.isArray(q.keywords) && q.keywords.length >= 3), 'All homework questions have >= 3 keywords');

// 3. Practice Banks Assertions
assert(terminologyList.length >= 18, `Terminology count >= 18 (got ${terminologyList.length})`);
assert(terminologyList.every((q, i) => q.id === i + 1), `Terminology IDs strictly continuous 1..${terminologyList.length}`);
assert(terminologyList.every((q) => q.chapterId >= 1 && q.chapterId <= 6), 'All terminology items belong to Ch1–Ch6');

assert(fillInQuestions.length >= 18, `Fill-in count >= 18 (got ${fillInQuestions.length})`);
assert(fillInQuestions.every((q, i) => q.id === i + 1), `Fill-in IDs strictly continuous 1..${fillInQuestions.length}`);
assert(fillInQuestions.every((q) => Array.isArray(q.answers) && q.answers.length >= 1), 'All fill-in questions have answers');
assert(fillInQuestions.every((q) => q.chapterId >= 1 && q.chapterId <= 6), 'All fill-in items belong to Ch1–Ch6');

assert(singleChoiceQuestions.length >= 30, `Single-choice count >= 30 (got ${singleChoiceQuestions.length})`);
assert(singleChoiceQuestions.every((q, i) => q.id === i + 1), `Single-choice IDs strictly continuous 1..${singleChoiceQuestions.length}`);
assert(
  singleChoiceQuestions.every(
    (q) => q.options?.A && q.options?.B && q.options?.C && q.options?.D && ['A', 'B', 'C', 'D'].includes(q.correctKey)
  ),
  'All single-choice questions have A/B/C/D options & valid correctKey'
);
assert(singleChoiceQuestions.every((q) => q.chapterId >= 1 && q.chapterId <= 6), 'All single-choice items belong to Ch1–Ch6');

// Multi-choice optional (may be empty if professor bank has none)
assert(Array.isArray(multiChoiceQuestions), `multiChoiceQuestions exported cleanly as array (len=${multiChoiceQuestions.length})`);
if (multiChoiceQuestions.length > 0) {
  assert(multiChoiceQuestions.every((q, i) => q.id === i + 1), `Multi-choice IDs strictly continuous 1..${multiChoiceQuestions.length}`);
  assert(
    multiChoiceQuestions.every((q) => q.options?.A && q.options?.B && q.options?.C && q.options?.D && q.correctKeys.length >= 2),
    'All multi-choice questions have valid options & >=2 correctKeys'
  );
}

assert(calculationQuestions.length >= 18, `Calculation count >= 18 (got ${calculationQuestions.length})`);
assert(calculationQuestions.every((q, i) => q.id === i + 1), `Calculation IDs strictly continuous 1..${calculationQuestions.length}`);
assert(
  calculationQuestions.every((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) === q.totalPoints),
  'All calculation rubricPoints sum strictly equals totalPoints',
  calculationQuestions
    .filter((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) !== q.totalPoints)
    .map((q) => `#${q.id}:${q.rubricPoints.reduce((s, r) => s + r.score, 0)}!=${q.totalPoints}`)
    .join(', ')
);
assert(calculationQuestions.every((q) => q.chapterId >= 1 && q.chapterId <= 6), 'All calculation items belong to Ch1–Ch6');

assert(shortAnswerQuestions.length >= 8, `Short-answer count >= 8 (got ${shortAnswerQuestions.length})`);
assert(shortAnswerQuestions.every((q, i) => q.id === i + 1), `Short-answer IDs strictly continuous 1..${shortAnswerQuestions.length}`);
assert(
  shortAnswerQuestions.every((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) === q.totalPoints),
  'All short-answer rubricPoints sum strictly equals totalPoints',
  shortAnswerQuestions
    .filter((q) => q.rubricPoints.reduce((s, r) => s + r.score, 0) !== q.totalPoints)
    .map((q) => `#${q.id}:${q.rubricPoints.reduce((s, r) => s + r.score, 0)}!=${q.totalPoints}`)
    .join(', ')
);
assert(shortAnswerQuestions.every((q) => q.chapterId >= 1 && q.chapterId <= 6), 'All short-answer items belong to Ch1–Ch6');

assert(essayQuestions.length >= 4, `Essay/Comprehensive count >= 4 (got ${essayQuestions.length})`);
assert(essayQuestions.every((q, i) => q.id === i + 1), `Essay IDs strictly continuous 1..${essayQuestions.length}`);
assert(
  essayQuestions.every((q) => {
    const r = q.rubric;
    return r.theory.score + r.mechanism.score + r.practice.score + r.conclusion.score === q.totalPoints;
  }),
  'All essay/comprehensive questions have 4D rubric summing strictly to totalPoints'
);

// 4. Source Tagging & Tag Hygiene across ALL practice banks
const practiceBanks: Array<[string, Array<{ id: number; sourceCategory?: string; sourceLabel?: string; [k: string]: unknown }>, string]> = [
  ['Terminology', terminologyList as never, 'term'],
  ['FillIn', fillInQuestions as never, 'stem'],
  ['SingleChoice', singleChoiceQuestions as never, 'stem'],
  ...(multiChoiceQuestions.length > 0 ? [['MultiChoice', multiChoiceQuestions as never, 'stem'] as [string, Array<{ id: number; sourceCategory?: string; sourceLabel?: string; [k: string]: unknown }>, string]] : []),
  ['Calculation', calculationQuestions as never, 'question'],
  ['ShortAnswer', shortAnswerQuestions as never, 'question'],
  ['Essay', essayQuestions as never, 'question'],
];
const validCats = ['past_exam', 'prof_bank', 'case_study', 'textbook_core'];

for (const [name, arr, field] of practiceBanks) {
  const missing = arr.filter((q) => !validCats.includes(String(q.sourceCategory)) || !q.sourceLabel).map((q) => q.id);
  assert(missing.length === 0, `${name}: 100% questions have valid sourceCategory & sourceLabel`, `Missing IDs: ${missing.join(',')}`);

  const bannedLabel = arr.filter((q) => /速记/.test(String(q.sourceLabel || ''))).map((q) => q.id);
  assert(bannedLabel.length === 0, `${name}: zero "速记" wording in sourceLabel`, `IDs: ${bannedLabel.join(',')}`);

  const truncated = arr.filter((q) => /第\s*$/.test(String(q.sourceLabel || ''))).map((q) => q.id);
  assert(truncated.length === 0, `${name}: zero sourceLabel truncated at "第"`, `IDs: ${truncated.join(',')}`);

  const leadNum = arr.filter((q) => /^\s*\d+\s*[\.、．]\s*/.test(String(q[field] || ''))).map((q) => q.id);
  assert(leadNum.length === 0, `${name}: zero duplicated leading question numbers in ${field}`, `IDs: ${leadNum.join(',')}`);

  const leakedTags = arr
    .filter((q) => /【(?:总题库|勘误修正|来源|真题|源自)/.test(`${String(q.title || '')} ${String(q[field] || '')}`))
    .map((q) => q.id);
  assert(leakedTags.length === 0, `${name}: zero leaked bracketed source/errata tags in title/${field}`, `IDs: ${leakedTags.join(',')}`);
}

// 5. Strict Scope Guardrail: 0 Experiment/MATLAB mentions & 0 Ch7–10 mentions across ALL data
const expMatlabPattern = /\bMATLAB\b|上机实验|实验指导|实验报告|实验[一二三四五六七八九十\d]|EViews/i;
const ch7to10Pattern = /第[789]\s*章|第10\s*章|第[七八九十]\s*章|责任准备金|现金价值|多减因模型|联合生命状态|联立方程/;

const allCorpus: { bank: string; id: number; text: string }[] = [
  ...recitationQuestions.map((q) => ({ bank: 'Recitation', id: q.id, text: `${q.title}\n${q.content}` })),
  ...homeworkQuestions.map((q) => ({ bank: 'Homework', id: q.id, text: `${q.question}\n${q.answer}` })),
  ...terminologyList.map((q) => ({ bank: 'Terminology', id: q.id, text: `${q.term}\n${q.definition}\n${q.nature || ''}\n${q.functionOrFeature || ''}` })),
  ...fillInQuestions.map((q) => ({ bank: 'FillIn', id: q.id, text: `${q.stem}\n${q.answers.join(' ')}\n${q.explanation || ''}` })),
  ...singleChoiceQuestions.map((q) => ({ bank: 'SingleChoice', id: q.id, text: `${q.stem}\n${q.options.A}\n${q.options.B}\n${q.options.C}\n${q.options.D}\n${q.rationale}` })),
  ...multiChoiceQuestions.map((q) => ({ bank: 'MultiChoice', id: q.id, text: `${q.stem}\n${q.options.A}\n${q.options.B}\n${q.options.C}\n${q.options.D}\n${q.options.E || ''}\n${q.rationale}` })),
  ...calculationQuestions.map((q) => ({ bank: 'Calculation', id: q.id, text: `${q.title || ''}\n${q.question}\n${q.sampleAnswer}` })),
  ...shortAnswerQuestions.map((q) => ({ bank: 'ShortAnswer', id: q.id, text: `${q.title || ''}\n${q.question}\n${q.sampleAnswer}` })),
  ...essayQuestions.map((q) => ({ bank: 'Essay', id: q.id, text: `${q.title || ''}\n${q.question}\n${q.sampleAnswer}` })),
];

const expHits = allCorpus.filter((x) => expMatlabPattern.test(x.text)).map((x) => `${x.bank}#${x.id}`);
assert(expHits.length === 0, 'Zero experiment / MATLAB / EViews mentions across all data banks', expHits.slice(0, 10).join(', '));

const ch710Hits = allCorpus.filter((x) => ch7to10Pattern.test(x.text)).map((x) => `${x.bank}#${x.id}`);
assert(ch710Hits.length === 0, 'Zero Chapter 7–10 out-of-syllabus mentions across all data banks', ch710Hits.slice(0, 10).join(', '));

// 6. 100-Point Mock Exam Blueprint Assertion
const paper = generateMockExamPaper();
assert(paper.durationMinutes === 120, `Mock exam durationMinutes is 120 (got ${paper.durationMinutes})`);
const termPts = paper.terms.reduce((s, q) => s + (q.totalPoints ?? 3), 0);
const fillPts = paper.fillIns.reduce((s, q) => s + q.points, 0);
const choicePts = paper.singleChoices.reduce((s, q) => s + q.points, 0);
const calcPts = paper.calculations.reduce((s, q) => s + q.totalPoints, 0);
const shortPts = paper.shortAnswers.reduce((s, q) => s + q.totalPoints, 0);
const essayPts = paper.essay ? paper.essay.totalPoints : 0;
const examTotal = termPts + fillPts + choicePts + calcPts + shortPts + essayPts;
assert(
  examTotal === 100 && paper.totalPoints === 100,
  `Mock exam total score strictly equals 100 (${termPts}+${fillPts}+${choicePts}+${calcPts}+${shortPts}+${essayPts})`,
  `Got sum=${examTotal}, paper.totalPoints=${paper.totalPoints}`
);

// 7. Full KaTeX throwOnError:true & Delimiter Verification across ALL banks
checkKatexAndDelimiters('Recitation', recitationQuestions.flatMap((q) => [
  { id: q.id, field: 'title', text: q.title },
  { id: q.id, field: 'content', text: q.content },
]));
checkKatexAndDelimiters('Homework', homeworkQuestions.flatMap((q) => [
  { id: q.id, field: 'question', text: q.question },
  { id: q.id, field: 'answer', text: q.answer },
]));
checkKatexAndDelimiters('Terminology', terminologyList.flatMap((q) => [
  { id: q.id, field: 'term', text: q.term },
  { id: q.id, field: 'definition', text: q.definition },
]));
checkKatexAndDelimiters('FillIn', fillInQuestions.flatMap((q) => [
  { id: q.id, field: 'stem', text: q.stem },
  ...q.answers.map((a, idx) => ({ id: q.id, field: `ans[${idx}]`, text: a })),
  { id: q.id, field: 'explanation', text: q.explanation || '' },
]));
checkKatexAndDelimiters('SingleChoice', singleChoiceQuestions.flatMap((q) => [
  { id: q.id, field: 'stem', text: q.stem },
  { id: q.id, field: 'A', text: q.options.A },
  { id: q.id, field: 'B', text: q.options.B },
  { id: q.id, field: 'C', text: q.options.C },
  { id: q.id, field: 'D', text: q.options.D },
  { id: q.id, field: 'rationale', text: q.rationale },
]));
if (multiChoiceQuestions.length > 0) {
  checkKatexAndDelimiters('MultiChoice', multiChoiceQuestions.flatMap((q) => [
    { id: q.id, field: 'stem', text: q.stem },
    { id: q.id, field: 'A', text: q.options.A },
    { id: q.id, field: 'B', text: q.options.B },
    { id: q.id, field: 'C', text: q.options.C },
    { id: q.id, field: 'D', text: q.options.D },
    ...(q.options.E ? [{ id: q.id, field: 'E', text: q.options.E }] : []),
    { id: q.id, field: 'rationale', text: q.rationale },
  ]));
}
checkKatexAndDelimiters('Calculation', calculationQuestions.flatMap((q) => [
  { id: q.id, field: 'question', text: q.question },
  { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer },
]));
checkKatexAndDelimiters('ShortAnswer', shortAnswerQuestions.flatMap((q) => [
  { id: q.id, field: 'question', text: q.question },
  { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer },
]));
checkKatexAndDelimiters('Essay', essayQuestions.flatMap((q) => [
  { id: q.id, field: 'question', text: q.question },
  { id: q.id, field: 'sampleAnswer', text: q.sampleAnswer },
]));

console.log(`\nSummary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);
