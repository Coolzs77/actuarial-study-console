// tests/verifyHomeworkHierarchy.ts
// Verifies 4-tier Markdown hierarchy, exact curated count (12), & keyword coverage for Actuarial Homework Bank

import fs from 'fs';
import path from 'path';
import { homeworkQuestions } from '../src/data/homework';

console.log('====================================================');
console.log('   ACTUARIAL HOMEWORK HIERARCHY AUDIT               ');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function check(cond: boolean, label: string, detail = '') {
  if (cond) {
    console.log(`  [PASS] ${label}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${label}${detail ? ` -> ${detail}` : ''}`);
    failed++;
  }
}

check(homeworkQuestions.length === 12, 'Curated homework count is exactly 12 (2 per chapter across Ch1–Ch6)', `Got ${homeworkQuestions.length}`);
check(
  [1, 2, 3, 4, 5, 6].every((ch) => homeworkQuestions.filter((q) => q.chapterId === ch).length === 2),
  'Every chapter (Ch1–Ch6) has exactly 2 curated homework items',
  [1, 2, 3, 4, 5, 6].map((ch) => `ch${ch}=${homeworkQuestions.filter((q) => q.chapterId === ch).length}`).join(', ')
);

const withSubheadings = homeworkQuestions.filter((q) => /\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.answer));
check(
  withSubheadings.length === 12,
  'All 12 homework questions contain emerald subheadings (*（一）...*)',
  `Found ${withSubheadings.length}/12 (missing IDs: ${homeworkQuestions.filter((q) => !/\*（[一二三四五六七八九十]+）[^*]+\*/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withIndentedList = homeworkQuestions.filter((q) => /\n\s{2,}-\s+/.test(q.answer));
check(
  withIndentedList.length === 12,
  'All 12 homework questions contain indented child unordered bullet lists',
  `Found ${withIndentedList.length}/12 (missing IDs: ${homeworkQuestions.filter((q) => !/\n\s{2,}-\s+/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withLeadBold = homeworkQuestions.filter((q) => /\n\s{2,}-\s+\*\*[^*]+\*\*/.test(q.answer));
check(
  withLeadBold.length === 12,
  'All 12 homework questions contain indigo bold lead phrases (- **...**：)',
  `Found ${withLeadBold.length}/12 (missing IDs: ${homeworkQuestions.filter((q) => !/\n\s{2,}-\s+\*\*[^*]+\*\*/.test(q.answer)).map((q) => q.id).join(',')})`
);

const withKeywords = homeworkQuestions.filter((q) => {
  if (!Array.isArray(q.keywords) || q.keywords.length < 3) return false;
  const matched = q.keywords.filter((kw) => q.answer.includes(kw));
  return matched.length >= 3;
});
check(
  withKeywords.length === 12,
  'All 12 homework questions have >= 3 curated keywords appearing verbatim in answer',
  `Found ${withKeywords.length}/12 (missing IDs: ${homeworkQuestions.filter((q) => !withKeywords.includes(q)).map((q) => q.id).join(',')})`
);

const withKatex = homeworkQuestions.filter((q) => q.answer.includes('$$') || q.answer.includes('\\('));
check(withKatex.length === 12, 'All 12 homework questions render equations with KaTeX delimiters', `Found ${withKatex.length}/12`);

const hwCanvasSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/HomeworkCanvas.tsx'), 'utf-8');
check(
  hwCanvasSrc.includes('maskKeywords={isMasking}') || hwCanvasSrc.includes('maskHeadings'),
  'HomeworkCanvas wires interactive masking props to MarkdownViewer'
);
check(
  hwCanvasSrc.includes('onOpenHandbook') && hwCanvasSrc.includes('直达讲义'),
  'HomeworkCanvas exposes 直达讲义 shortcut to HandbookCanvas'
);
check(
  hwCanvasSrc.includes('StylusOverlay') && !hwCanvasSrc.includes('QuestionNoteModal'),
  'HomeworkCanvas mounts StylusOverlay without legacy QuestionNoteModal'
);

console.log(`\nSummary: ${passed} PASSED, ${failed} FAILED`);
if (failed > 0) process.exit(1);
