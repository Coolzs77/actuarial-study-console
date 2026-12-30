import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ClayQuestionNav } from '../src/components/common/ClayQuestionNav';
import { MarkdownViewer, MathText } from '../src/components/common/MarkdownViewer';
import { StylusOverlay } from '../src/components/common/StylusOverlay';
import { PracticeCanvas, PracticeTab } from '../src/components/PracticeCanvas';
import { RecitationCanvas } from '../src/components/RecitationCanvas';
import { HomeworkCanvas } from '../src/components/HomeworkCanvas';
import { MockExamCanvas } from '../src/components/MockExamCanvas';
import { SyncModal } from '../src/components/SyncModal';
import { LeftSidebar } from '../src/components/LeftSidebar';
import { RightSidebar } from '../src/components/RightSidebar';
import { HandbookCanvas } from '../src/components/HandbookCanvas';
import { HANDBOOK_SECTIONS } from '../src/data/handbookSections';
import { DEFAULT_HANDBOOK_THEME, HANDBOOK_THEMES } from '../src/data/handbookThemes';
import { PAPER_THEMES } from '../src/data/appearance';
import { Header } from '../src/components/Header';
import { syncService, encodeSyncCode, decodeSyncCode } from '../src/services/syncService';
import { chaptersMeta } from '../src/data/chapters';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homework';
import { terminologyList } from '../src/data/terminology';
import {
  singleChoiceQuestions,
  multiChoiceQuestions,
  calculationQuestions,
  fillInQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from '../src/data/examData';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, name: string, detail?: string) {
  if (condition) {
    console.log(`  [PASS] ${name}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${name}${detail ? ` -> ${detail}` : ''}`);
    failCount++;
  }
}

console.log('====================================================');
console.log('   ACTUARIAL PRACTICE & UI RUNTIME RENDER AUDIT     ');
console.log('====================================================\n');

// 1. Render ClayQuestionNav directly
const navHtml = renderToStaticMarkup(
  <ClayQuestionNav
    currentIndex={0}
    totalFiltered={recitationQuestions.length}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    allItemIds={[1, 2, 3]}
    completedItemIds={[1]}
    starredItemIds={[2]}
    isMemorized={true}
    onToggleMemorized={() => {}}
    actionLabel="掌握"
    isStarred={false}
    onToggleStar={() => {}}
    revealed={false}
    onToggleRevealed={() => {}}
    toggleLabel="解析"
    onCopy={() => {}}
    isCopied={false}
    modeBadge="单选题"
  />
);
assert(navHtml.includes('单选题'), 'ClayQuestionNav renders modeBadge "单选题"');
assert(navHtml.includes(`1 / ${recitationQuestions.length} ▾`), 'ClayQuestionNav renders jump button');
assert(navHtml.includes('掌握') && navHtml.includes('收藏') && navHtml.includes('复制'), 'ClayQuestionNav renders 掌握/收藏/复制 buttons');

// 2. Render PracticeCanvas for all active actuarial tabs
const activeTabs: Array<{ tab: PracticeTab; toggle: string }> = [
  { tab: 'terms', toggle: '定义' },
  { tab: 'fill', toggle: '答案' },
  { tab: 'choice', toggle: '解析' },
  ...(multiChoiceQuestions.length > 0 ? [{ tab: 'multi' as PracticeTab, toggle: '解析' }] : []),
  { tab: 'calc', toggle: '解答' },
  { tab: 'short', toggle: '答案' },
  { tab: 'essay', toggle: '答案' },
];

for (const { tab, toggle } of activeTabs) {
  const html = renderToStaticMarkup(
    <PracticeCanvas
      terms={terminologyList}
      singleChoices={singleChoiceQuestions}
      multiChoices={multiChoiceQuestions}
      calculations={calculationQuestions}
      fillIns={fillInQuestions}
      shortAnswers={shortAnswerQuestions}
      essays={essayQuestions}
      termMemorized={[1]}
      onToggleTermMemorized={() => {}}
      termStarred={[2]}
      onToggleTermStarred={() => {}}
      choiceMemorized={[1, 2]}
      onToggleChoiceMemorized={() => {}}
      choiceStarred={[3]}
      onToggleChoiceStarred={() => {}}
      multiMemorized={[]}
      onToggleMultiMemorized={() => {}}
      multiStarred={[]}
      onToggleMultiStarred={() => {}}
      calcMemorized={[1]}
      onToggleCalcMemorized={() => {}}
      calcStarred={[2]}
      onToggleCalcStarred={() => {}}
      fillMemorized={[1]}
      onToggleFillMemorized={() => {}}
      fillStarred={[2]}
      onToggleFillStarred={() => {}}
      shortMemorized={[1]}
      onToggleShortMemorized={() => {}}
      shortStarred={[2]}
      onToggleShortStarred={() => {}}
      essayMemorized={[1]}
      onToggleEssayMemorized={() => {}}
      essayStarred={[2]}
      onToggleEssayStarred={() => {}}
      activePracticeTab={tab}
      currentTermIndex={0}
      currentChoiceIndex={0}
      currentMultiIndex={0}
      currentCalcIndex={0}
      currentFillIndex={0}
      currentShortIndex={0}
      currentEssayIndex={0}
      onOpenHandbook={() => {}}
    />
  );

  assert(html.includes(toggle), `PracticeCanvas [${tab}] renders toggle button "${toggle}"`);
  assert(html.includes('掌握') && html.includes('收藏') && html.includes('复制'), `PracticeCanvas [${tab}] renders 掌握/收藏/复制`);
  assert(html.includes('已掌握:') && html.includes('已收藏:'), `PracticeCanvas [${tab}] displays mastered & starred summary counts`);
  assert(html.includes('data-stylus-scope='), `PracticeCanvas [${tab}] mounts StylusOverlay`);
  assert(!html.includes('QuestionNoteModal') && !html.includes('小纸条'), `PracticeCanvas [${tab}] has zero legacy note modal text`);
  assert(!html.includes('全书速记') && !html.includes('速记 #'), `PracticeCanvas [${tab}] has zero 全书速记 / 速记 # references`);
  assert(!html.includes('<select'), `PracticeCanvas [${tab}] has zero native <select>`);
  assert(
    html.includes('paper-t2-tab') &&
      html.includes('paper-btn') &&
      html.includes('paper-link-handbook') &&
      !html.includes('bg-teal-500/10'),
    `PracticeCanvas [${tab}] renders T2 ear tabs, Scheme-1 paper-btn & borderless paper-link-handbook`
  );
  assert(
    html.includes('aria-label="筛选题目来源"') &&
      html.includes('来源') &&
      html.includes('单题') &&
      html.includes('整卷') &&
      html.includes('考场'),
    `PracticeCanvas [${tab}] renders source filter, 单题/整卷 toggle & 考场 switch`
  );
  const firstLabel: Record<string, string | undefined> = {
    terms: terminologyList[0]?.sourceLabel,
    fill: fillInQuestions[0]?.sourceLabel,
    choice: singleChoiceQuestions[0]?.sourceLabel,
    multi: multiChoiceQuestions[0]?.sourceLabel,
    calc: calculationQuestions[0]?.sourceLabel,
    short: shortAnswerQuestions[0]?.sourceLabel,
    essay: essayQuestions[0]?.sourceLabel,
  };
  assert(
    Boolean(firstLabel[tab]) && html.includes(firstLabel[tab] as string),
    `PracticeCanvas [${tab}] renders the question sourceLabel "${firstLabel[tab]}"`
  );
}

// 3. Render MarkdownViewer 4-tier hierarchy & M2 underline mask
const sampleMd = [
  '根据课件第四章第一节内容，终身寿险满足以下净均衡原则：\t==4==',
  '*（一）趸缴纯保费核心公式*',
  '  - **精算现值**：在给定生命表与利息率下，保险给付现值的数学期望。',
].join('\n');

const mdNormalHtml = renderToStaticMarkup(
  <MarkdownViewer content={sampleMd} keywords={['精算现值', '数学期望']} maskKeywords={false} />
);
assert(mdNormalHtml.includes('text-emerald-600'), 'MarkdownViewer Tier 1: subheading renders in emerald green');
assert(mdNormalHtml.includes('text-indigo-700') && mdNormalHtml.includes('精算现值'), 'MarkdownViewer Tier 2: bold lead phrase renders in indigo');
assert(mdNormalHtml.includes('text-rose-600') && mdNormalHtml.includes('数学期望'), 'MarkdownViewer Tier 3: keyword renders in rose-pink');
assert(mdNormalHtml.includes('text-slate-500'), 'MarkdownViewer Tier 4: 根据课件... line renders in slate-500');

const mdMaskedHtml = renderToStaticMarkup(
  <MarkdownViewer content={sampleMd} keywords={['数学期望']} maskKeywords={true} />
);
assert(
  mdMaskedHtml.includes('paper-mask-m2') &&
    mdMaskedHtml.includes('data-masked="true"') &&
    mdMaskedHtml.includes('role="button"') &&
    !mdMaskedHtml.includes('repeating-linear-gradient'),
  'MarkdownViewer Tier 3 masked: M2 exam-blank underline replaces diagonal striped tape'
);

// 4. MathText **bold** + KaTeX math rendering & currency preservation test
const mathBoldHtml = renderToStaticMarkup(
  <MathText text={'由 **等价原理** 可知 \\(\\bar{A}_x = \\frac{i}{\\delta} A_x\\)，保额 $1000 或 US$500。'} />
);
assert(mathBoldHtml.includes('<strong') && mathBoldHtml.includes('等价原理'), 'MathText renders **bold** as <strong>');
assert(mathBoldHtml.includes('class="katex"') || mathBoldHtml.includes('katex-mathml'), 'MathText renders inline \\(...\\) formula with KaTeX');
assert(mathBoldHtml.includes('$1000') && mathBoldHtml.includes('US$500'), 'MathText preserves literal currency $1000 and US$500');

// 4b. Regression check: bold lead phrases containing inline KaTeX & Tier-1 *（二）...：...* headings with colon
const mdBoldMathSample = [
  '*（二）第（1）问：常利息力情形*',
  '  - **第 \\(n\\) 期实际利率**：在期末支付利息的衡量口径，以期初余额为基数。',
].join('\n');
const mdBoldMathHtml = renderToStaticMarkup(
  <MarkdownViewer content={mdBoldMathSample} keywords={['实际利率']} maskKeywords={false} />
);
assert(
  !mdBoldMathHtml.includes('**') &&
    mdBoldMathHtml.includes('text-indigo-700') &&
    mdBoldMathHtml.includes('class="katex"'),
  'MarkdownViewer renders bold lead phrase containing inline KaTeX (**第 \\(n\\) 期实际利率**：) in indigo without raw **'
);
assert(
  mdBoldMathHtml.includes('text-emerald-600') && mdBoldMathHtml.includes('常利息力情形'),
  'MarkdownViewer renders Tier-1 *（二）第（1）问：常利息力情形* (with internal colon) as emerald green heading'
);

// 5. Persisted single-choice answer: Scheme-1 badges, L4 unified header, Eye icon, wrong-count persistence
const firstChoice = singleChoiceQuestions[0];
const wrongKey = (['A', 'B', 'C', 'D'] as const).find((k) => k !== firstChoice.correctKey)!;
const restoredChoiceHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    multiChoices={multiChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceMemorized={[]}
    onToggleChoiceMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: wrongKey }}
    choiceWrongCounts={{ [firstChoice.id]: 2 }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
    onToggleImmersive={() => {}}
  />
);
assert(
  restoredChoiceHtml.includes('data-grade="wrong"') &&
    restoredChoiceHtml.includes('data-grade="correct"') &&
    restoredChoiceHtml.includes('paper-mcq-badge') &&
    !restoredChoiceHtml.includes('bg-emerald-50/80') &&
    !restoredChoiceHtml.includes('bg-rose-50/80'),
  'PracticeCanvas restores Scheme-1 paper-ink MCQ grade markers without rounded AI color boxes'
);
assert(
  restoredChoiceHtml.includes('aria-label="考场模式"') &&
    /aria-label="考场模式"[^>]*>[\s\S]*?lucide-eye[\s\S]*?<\/button>/.test(restoredChoiceHtml) &&
    !/aria-label="考场模式"[^>]*>[\s\S]*?lucide-eye-off[\s\S]*?<\/button>/.test(restoredChoiceHtml),
  'PracticeCanvas examMode=false renders open Eye icon (not EyeOff)'
);
assert(restoredChoiceHtml.includes('正确答案：') && restoredChoiceHtml.includes('重做本题'), 'PracticeCanvas expands rationale and 重做本题 when answered');
assert(!restoredChoiceHtml.includes('book-stage w-full max-w-4xl my-auto'), 'PracticeCanvas avoids my-auto top-clipping');

const choiceToolbarMatch = restoredChoiceHtml.match(/data-stylus-toolbar="true"[\s\S]*?<\/div><div class="relative z-10">/);
assert(
  Boolean(choiceToolbarMatch) &&
    choiceToolbarMatch![0].includes('错 2 次') &&
    choiceToolbarMatch![0].includes('重做本题') &&
    choiceToolbarMatch![0].includes('批注'),
  'PracticeCanvas [choice] L4 unified top toolbar wraps 错 2 次, 重做本题, and 批注 in one row'
);

// Historical wrong count persists after answering correctly on redo
const redoCorrectHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    multiChoices={multiChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: firstChoice.correctKey }}
    choiceWrongCounts={{ [firstChoice.id]: 2 }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
  />
);
assert(
  redoCorrectHtml.includes('错 2 次') &&
    redoCorrectHtml.includes('paper-wrong-inline') &&
    /<span>错题<\/span><span[^>]*>1<\/span>/.test(redoCorrectHtml),
  'PracticeCanvas preserves borderless inline 错 2 次 indicator after correct redo'
);

// 6. RecitationCanvas default unmasked, filterPills ABOVE compactIcons nav, borderless handbook link
const recHtml = renderToStaticMarkup(
  <RecitationCanvas
    questions={recitationQuestions}
    currentIndex={0}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    memorizedList={[]}
    starredList={[]}
    onToggleMemorized={() => {}}
    onToggleStar={() => {}}
    activeFilter="all"
    onSelectFilter={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    onOpenHandbook={() => {}}
  />
);
const recFilterPos = recHtml.indexOf('aria-label="背诵题筛选"');
const recPrevPos = recHtml.indexOf('aria-label="上一题"');
assert(recFilterPos !== -1 && recPrevPos !== -1 && recFilterPos < recPrevPos, 'RecitationCanvas places filterPills ABOVE ClayQuestionNav');
assert(
  !recHtml.includes('data-masked="true"') &&
    !recHtml.includes('repeating-linear-gradient') &&
    recHtml.includes('sr-only') &&
    recHtml.includes('paper-link-handbook') &&
    !recHtml.includes('<select'),
  'RecitationCanvas defaults to unmasked, uses compactIcons (sr-only), borderless paper-link-handbook, and 0 <select>'
);

// 7. HomeworkCanvas filterPills ABOVE compactIcons nav, borderless handbook link
const hwHtml = renderToStaticMarkup(
  <HomeworkCanvas
    questions={homeworkQuestions}
    currentIndex={0}
    onPrev={() => {}}
    onNext={() => {}}
    onJumpToIndex={() => {}}
    completedList={[]}
    onToggleCompleted={() => {}}
    starredList={[]}
    onToggleStar={() => {}}
    activeFilter="all"
    onSelectFilter={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    onOpenHandbook={() => {}}
  />
);
const hwFilterPos = hwHtml.indexOf('aria-label="作业题筛选"');
const hwPrevPos = hwHtml.indexOf('aria-label="上一题"');
assert(hwFilterPos !== -1 && hwPrevPos !== -1 && hwFilterPos < hwPrevPos, 'HomeworkCanvas places filterPills ABOVE ClayQuestionNav');
assert(
  hwHtml.includes('sr-only') && hwHtml.includes('paper-link-handbook') && !hwHtml.includes('<select'),
  'HomeworkCanvas uses compactIcons (sr-only), borderless paper-link-handbook, and 0 <select>'
);

// 8. MockExamCanvas SSR render: 0 native <select>
const mockHtml = renderToStaticMarkup(
  <MockExamCanvas examHistory={[]} onSaveExamRecord={() => {}} />
);
assert(!mockHtml.includes('<select'), 'MockExamCanvas renders zero native <select>');

// 9. HandbookCanvas SSR render (7 sections: ch1..ch6 + formula-sheet)
assert(
  HANDBOOK_SECTIONS.length === 7 && HANDBOOK_SECTIONS.some((s) => s.id === 'formula-sheet'),
  `HANDBOOK_SECTIONS contains exactly 7 sections including formula-sheet (got ${HANDBOOK_SECTIONS.length})`
);
const handbookHtml = renderToStaticMarkup(
  <HandbookCanvas
    anchor="formula-sheet"
    paperTheme="ivory"
    fontTheme="system"
    isImmersive={false}
    onToggleImmersive={() => {}}
  />
);
assert(
  handbookHtml.includes('<iframe') &&
    handbookHtml.includes('handbook/sections/formula-sheet.html') &&
    handbookHtml.includes('aria-haspopup="listbox"') &&
    !handbookHtml.includes('<select') &&
    handbookHtml.includes('上一节') &&
    handbookHtml.includes('下一节') &&
    handbookHtml.includes('批注') &&
    handbookHtml.includes('整本') &&
    handbookHtml.includes('打印') &&
    handbookHtml.includes('新窗口打开') &&
    handbookHtml.includes('aria-label="切换讲义主题"') &&
    handbookHtml.includes('主题 · 手账'),
  'HandbookCanvas renders sectioned iframe (sections/formula-sheet.html), custom dropdown, 0 <select>, 5-theme switcher (default 手账), stylus toggle, prev/next, full-book, print & external link'
);
assert(
  DEFAULT_HANDBOOK_THEME === 'hobonichi' &&
    HANDBOOK_THEMES.length === 5 &&
    ['hobonichi', 'washi', 'minimal', 'mildliner', 'classic10'].every((id) =>
      HANDBOOK_THEMES.some((t) => t.id === id)
    ),
  'HANDBOOK_THEMES exposes all 5 approved themes with hobonichi as default'
);

// 10. LeftSidebar Ch1–Ch6 & 5th mode 全本讲义
const sidebarHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="recitation"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[1]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[1]}
    homeworkQuestions={homeworkQuestions}
  />
);
assert(sidebarHtml.includes('全本讲义') && sidebarHtml.includes('利息理论基础') && sidebarHtml.includes('期缴均衡保费'), 'LeftSidebar renders 全本讲义 and Ch1–Ch6 actuarial chapters');

// 10b. Regression check: term/title inline KaTeX \(...\) must render via MathText (0 raw \( leaks)
const mathTermIdx = terminologyList.findIndex((t) => t.term.includes('\\('));
if (mathTermIdx !== -1) {
  const mathTermPracticeHtml = renderToStaticMarkup(
    <PracticeCanvas
      terms={terminologyList}
      singleChoices={singleChoiceQuestions}
      multiChoices={multiChoiceQuestions}
      calculations={calculationQuestions}
      fillIns={fillInQuestions}
      shortAnswers={shortAnswerQuestions}
      essays={essayQuestions}
      termMemorized={[]}
      onToggleTermMemorized={() => {}}
      activePracticeTab="terms"
      currentTermIndex={mathTermIdx}
    />
  );
  assert(
    !mathTermPracticeHtml.includes('\\(') && mathTermPracticeHtml.includes('class="katex"'),
    `PracticeCanvas [terms #${terminologyList[mathTermIdx].id}] renders inline KaTeX in term via MathText (0 raw \\()`
  );

  const rightSidebarHtml = renderToStaticMarkup(
    <RightSidebar
      currentMode="recitation"
      chapters={chaptersMeta}
      recitationQuestions={recitationQuestions}
      currentRecitationQuestionId={1}
      onSelectRecitationQuestionId={() => {}}
      memorizedList={[]}
      starredList={[]}
      homeworkQuestions={homeworkQuestions}
      currentHomeworkQuestionId={1}
      onSelectHomeworkQuestionId={() => {}}
      homeworkCompletedList={[]}
      selectedHomeworkChapter={null}
      onSelectHomeworkChapter={() => {}}
      terminologyList={terminologyList}
      currentTermId={1}
      onSelectTermId={() => {}}
      termMemorizedList={[]}
    />
  );
  assert(
    !rightSidebarHtml.includes('\\('),
    'RightSidebar renders terminology inline KaTeX via MathText (0 raw \\( leaks)'
  );
}

// 11. StylusOverlay SSR render
const stylusHtml = renderToStaticMarkup(
  <StylusOverlay scopeKey="test:actuarial:1">
    <p>精算测试内容</p>
  </StylusOverlay>
);
assert(
  stylusHtml.includes('data-stylus-scope="test:actuarial:1"') &&
    stylusHtml.includes('aria-label="开启手写批注"') &&
    stylusHtml.includes('<canvas') &&
    stylusHtml.includes('pointer-events-none') &&
    !stylusHtml.includes('小纸条') &&
    !stylusHtml.includes('<textarea'),
  'StylusOverlay renders collapsed toggle, non-blocking canvas overlay, and zero text-note inputs'
);

// 12. SyncModal portal & ACTUARIAL: round-trip + mobile direct URL
const syncModalHtml = renderToStaticMarkup(
  <SyncModal
    isOpen={true}
    onClose={() => {}}
    state={{
      memorized: [],
      starred: [],
      homeworkCompleted: [],
      termMemorized: [],
      examHistory: [],
    }}
    onImportState={() => {}}
  />
);
assert(
  syncModalHtml.includes('data-portal-modal="true"') &&
    syncModalHtml.includes('云端同步') &&
    syncModalHtml.includes('备份到云端') &&
    syncModalHtml.includes('从云端同步') &&
    syncModalHtml.includes('role="switch"'),
  'SyncModal renders portal marker, action buttons, and custom auto-sync switch'
);

let ssrGuardOk = true;
try {
  const _acc = syncService.getAccount();
  const _auto = syncService.isAutoSyncEnabled();
  const _status = syncService.getStatus();
  if (typeof _acc !== 'string' || typeof _auto !== 'boolean' || !_status.statusText) ssrGuardOk = false;
} catch {
  ssrGuardOk = false;
}
assert(ssrGuardOk, 'syncService guards localStorage access cleanly in Node SSR environment');

const sampleState = {
  memorized: [1, 3, 7, 12],
  starred: [2, 8],
  homeworkCompleted: [1, 5, 12],
  termMemorized: [1, 4],
  choiceMemorized: [10],
  multiMemorized: [],
  practiceChoiceAnswers: { 1: 'B' as const, 5: 'D' as const },
  practiceChoiceWrongCounts: { 5: 3 },
  practiceMultiAnswers: {},
  practiceMultiWrongCounts: {},
  practiceAttempted: { terms: [1], fill: [2, 3], choice: [1, 5], multi: [], calc: [4], short: [], essay: [2] },
  examHistory: [{ id: 'ex1', date: 1700000000000, score: 92, total: 100 }],
};
const code = encodeSyncCode(sampleState);
const decoded = decodeSyncCode(code);
const mobileUrl = syncService.generateMobileDirectUrl(sampleState, 'zsz');
assert(
  code.startsWith('ACTUARIAL:') &&
    decoded !== null &&
    JSON.stringify(decoded.memorized) === JSON.stringify(sampleState.memorized) &&
    JSON.stringify(decoded.homeworkCompleted) === JSON.stringify(sampleState.homeworkCompleted) &&
    decoded.practiceChoiceAnswers?.[5] === 'D' &&
    decoded.practiceChoiceWrongCounts?.[5] === 3 &&
    decoded.examHistory?.length === 1 &&
    mobileUrl.includes('actuarial-study-console') &&
    mobileUrl.includes('account=zsz') &&
    mobileUrl.includes('ACTUARIAL'),
  'encodeSyncCode / decodeSyncCode / generateMobileDirectUrl ACTUARIAL: round-trip preserves all mastery & wrong counts'
);

assert(
  PAPER_THEMES.length === 9 &&
    PAPER_THEMES.some((p) => p.id === 'hobonichi-grid' && p.name === 'ほぼ日方格') &&
    PAPER_THEMES.some((p) => p.id === 'warm-lined' && p.name === '暖纸横线'),
  `PAPER_THEMES merges deduplicated warm stationery papers to 9 distinct textures (got ${PAPER_THEMES.length})`
);
const hbFsHtml = renderToStaticMarkup(
  <HandbookCanvas anchor="ch1" paperTheme="hobonichi-grid" fontTheme="system" fontSize={20} />
);
assert(hbFsHtml.includes('切换讲义主题') && hbFsHtml.includes('<iframe'), 'HandbookCanvas accepts fontSize prop and hobonichi-grid paper');
assert(hbFsHtml.includes('aria-label="打开划词批注清单"') && hbFsHtml.includes('划词'), 'HandbookCanvas renders text-annotation drawer button');
const headerMenuCheck = renderToStaticMarkup(
  <Header
    currentMode="handbook"
    onChangeMode={() => {}}
    isDark={false}
    onToggleDark={() => {}}
    onOpenSync={() => {}}
    syncStatus={{ state: 'idle', statusText: '本地', lastSyncedAt: null }}
    onChangePaperTheme={() => {}}
    onChangeFontTheme={() => {}}
    onChangeFontSize={() => {}}
    paperTheme="hobonichi-grid"
    fontTheme="system"
    fontSize={18}
  />
);
assert(headerMenuCheck.includes('纸张与字体设置'), 'Header renders appearance menu trigger');

console.log('\n====================================================');
console.log(`   PRACTICE UI AUDIT: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) process.exit(1);
