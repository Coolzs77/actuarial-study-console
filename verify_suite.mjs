import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();
let passedAssertions = 0;
let failedAssertions = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedAssertions++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failedAssertions++;
  }
}

async function runTests() {
  console.log('====================================================');
  console.log('  Actuarial Study Console - Full QA Suite           ');
  console.log('====================================================\n');

  console.log('--- Phase 1: File Existence & Handbook Verification ---');
  const requiredFiles = [
    'src/data/types.ts',
    'src/data/chapters.ts',
    'src/data/handbookSections.ts',
    'src/data/recitation.ts',
    'src/data/homework.ts',
    'src/data/terminology.ts',
    'src/data/examData.ts',
    'src/data/exam.ts',
    'src/data/keywords.ts',
    'src/data/pptRefs.ts',
    'src/data/index.ts',
    'src/services/syncService.ts',
    'src/services/annotationStorage.ts',
    'src/components/common/MarkdownViewer.tsx',
    'src/components/common/ClayQuestionNav.tsx',
    'src/components/common/ChapterSelect.tsx',
    'src/components/common/SourceSelect.tsx',
    'src/components/common/EViewsTableCard.tsx',
    'src/components/common/StylusOverlay.tsx',
    'src/components/Header.tsx',
    'src/components/LeftSidebar.tsx',
    'src/components/RightSidebar.tsx',
    'src/components/RecitationCanvas.tsx',
    'src/components/HomeworkCanvas.tsx',
    'src/components/PracticeCanvas.tsx',
    'src/components/PracticePaperView.tsx',
    'src/components/MockExamCanvas.tsx',
    'src/components/HandbookCanvas.tsx',
    'src/components/SyncModal.tsx',
    'src/App.tsx',
    'src/index.css',
    'public/handbook/index.html',
    'public/handbook/handbook-section.css',
    'public/handbook/handbook-themes.css',
    'public/handbook/handbook-themes.js',
    'public/handbook/handbook-annotations.css',
    'public/handbook/handbook-annotations.js',
    'src/data/handbookThemes.ts',
    'public/handbook/sections/ch1.html',
    'public/handbook/sections/ch2.html',
    'public/handbook/sections/ch3.html',
    'public/handbook/sections/ch4.html',
    'public/handbook/sections/ch5.html',
    'public/handbook/sections/ch6.html',
    'public/handbook/sections/formula-sheet.html',
    'scripts/export_review_md.ts',
    'docs/保险精算学_期末复习全书汇总.md',
  ];

  for (const file of requiredFiles) {
    const filePath = path.join(ROOT_DIR, file);
    assert(fs.existsSync(filePath), `File exists: ${file}`);
  }

  const sectionsDir = path.join(ROOT_DIR, 'public/handbook/sections');
  const expectedPages = {
    'ch1.html': '1 / 7',
    'ch2.html': '2 / 7',
    'ch3.html': '3 / 7',
    'ch4.html': '4 / 7',
    'ch5.html': '5 / 7',
    'ch6.html': '6 / 7',
    'formula-sheet.html': '7 / 7',
  };
  const sectionFiles = fs.existsSync(sectionsDir)
    ? fs.readdirSync(sectionsDir).filter((f) => f.endsWith('.html')).sort()
    : [];
  assert(
    sectionFiles.length === 7 &&
      Object.keys(expectedPages).every((f) => sectionFiles.includes(f)),
    `public/handbook/sections contains exactly the 7 expected HTML files (got ${sectionFiles.length}: ${sectionFiles.join(', ')})`
  );

  const annoCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-annotations.css'), 'utf-8');
  assert(
    !annoCss.includes('transition: all') &&
      !annoCss.includes('transition:all') &&
      !annoCss.includes('ease-in;') &&
      !annoCss.includes('ease-in ') &&
      !annoCss.includes('scale(0)') &&
      annoCss.includes('cubic-bezier(0.23, 1, 0.32, 1)') &&
      annoCss.includes('cubic-bezier(0.32, 0.72, 0, 1)') &&
      annoCss.includes('@media (hover: hover) and (pointer: fine)') &&
      annoCss.includes('@media (prefers-reduced-motion: reduce)') &&
      annoCss.includes('html[data-dark="true"]') &&
      annoCss.includes('html.dark'),
    'handbook-annotations.css passes /animate audit and supports both data-dark and .dark'
  );
  const annoJs = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-annotations.js'), 'utf-8');
  const idxHtmlAnno = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/index.html'), 'utf-8');
  assert(
    annoJs.includes("COURSE_ID = 'actuarial'") &&
      annoJs.includes("hb_text_anno_v1:") &&
      annoJs.includes('HANDBOOK_ANNO_STATE') &&
      annoJs.includes('HANDBOOK_ANNO_DRAWER_TOGGLE') &&
      idxHtmlAnno.includes('handbook-annotations.css') &&
      idxHtmlAnno.includes('handbook-annotations.js'),
    'handbook-annotations.js scopes storage key to actuarial and index.html wires annotation assets'
  );

  const cdnPattern = /cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com/i;
  const forbiddenScopePattern = /\bMATLAB\b|上机实验|实验指导|实验报告|实验[一二三四五六七八九十\d]|第[789]\s*章|第10\s*章|第[七八九十]\s*章/i;

  const oldBoxPattern = /class="(?:story-box|math-prep|proof-box|example-box|pitfall-box)"/;
  const ch4CommutationPattern = /换算函数|\b[DCMRNS]_\{?x|\b[DCMRNS]x\b/;
  const forbiddenFormulaStyle = /#f2fbf5|#15803d|rgba\(\s*21\s*,\s*128\s*,\s*61|class="formula-card"/i;
  const tenHlClasses = [
    'hl-bg-yellow', 'hl-bg-blue', 'hl-bg-red', 'hl-bg-green', 'hl-bg-purple',
    'hl-fg-blue', 'hl-fg-teal', 'hl-fg-green', 'hl-fg-orange', 'hl-fg-magenta',
  ];

  const sectionErrors = [];
  const seenHlAcrossAll = new Set();
  let totalEqKey = 0;
  let totalEqPlain = 0;
  for (const f of sectionFiles) {
    const html = fs.readFileSync(path.join(sectionsDir, f), 'utf-8');
    if (html.includes('<span class="katex-error"')) sectionErrors.push(`${f}: katex-error`);
    if (oldBoxPattern.test(html)) sectionErrors.push(`${f}: contains legacy box class`);
    if (forbiddenFormulaStyle.test(html)) sectionErrors.push(`${f}: contains legacy green formula-card style`);
    totalEqKey += (html.match(/class="eq-key"/g) || []).length;
    totalEqPlain += (html.match(/class="eq-plain"/g) || []).length;
    if (html.includes('QuestionNoteModal')) sectionErrors.push(`${f}: QuestionNoteModal`);
    if (/<canvas|createElement\(['"]canvas['"]\)/.test(html)) sectionErrors.push(`${f}: contains <canvas>`);
    if (/\.style\.height\s*=.*scrollHeight|canvas\.style\.height/.test(html)) sectionErrors.push(`${f}: locks inline height`);
    if (!html.includes('hb-stylus-svg')) sectionErrors.push(`${f}: missing hb-stylus-svg`);
    if (!html.includes('actuarial_stylus_v1:')) sectionErrors.push(`${f}: missing actuarial_stylus_v1: storage prefix`);
    if (!html.includes('data-hb-theme="hobonichi"')) sectionErrors.push(`${f}: missing data-hb-theme`);
    if (!html.includes('handbook-themes.css')) sectionErrors.push(`${f}: missing handbook-themes.css`);
    if (!html.includes('handbook-themes.js')) sectionErrors.push(`${f}: missing handbook-themes.js`);
    if (!html.includes('handbook-annotations.css')) sectionErrors.push(`${f}: missing handbook-annotations.css`);
    if (!html.includes('handbook-annotations.js')) sectionErrors.push(`${f}: missing handbook-annotations.js`);
    if (cdnPattern.test(html)) sectionErrors.push(`${f}: external CDN dependency found`);
    if (expectedPages[f] && !html.includes(expectedPages[f])) sectionErrors.push(`${f}: missing page number "${expectedPages[f]}"`);
    if (forbiddenScopePattern.test(html)) sectionErrors.push(`${f}: contains forbidden MATLAB/experiment/Ch7-10 content`);
    if (f === 'ch4.html' && ch4CommutationPattern.test(html)) sectionErrors.push('ch4.html: forbidden commutation function mention');
    if (/^ch[1-6]\.html$/.test(f) && !html.includes('examples-section')) sectionErrors.push(`${f}: missing examples-section`);
    // Duplicate ID check per section
    const idMatches = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dupIds = idMatches.filter((id, idx) => idMatches.indexOf(id) !== idx);
    if (dupIds.length > 0) sectionErrors.push(`${f}: duplicate IDs (${[...new Set(dupIds)].join(',')})`);
    for (const cls of tenHlClasses) {
      if (html.includes(cls)) seenHlAcrossAll.add(cls);
    }
  }
  assert(
    sectionErrors.length === 0,
    `All 7 handbook sections pass v1.4.1 Style 1 audit (SVG stylus, 0 <canvas>, 0 katex-error, 0 legacy boxes, 0 green formula-card, 0 Ch4 commutation, examples-section, 0 dup IDs, 0 CDN, 1/7..7/7) (${sectionErrors.join('; ')})`
  );
  assert(
    totalEqKey === 24 && totalEqPlain === 20,
    `All 7 handbook sections use exact two-tier formula split (expected 24 eq-key / 20 eq-plain, got ${totalEqKey} / ${totalEqPlain})`
  );
  assert(
    tenHlClasses.every((c) => seenHlAcrossAll.has(c)),
    `All 10 semantic highlight classes (hl-bg-* & hl-fg-*) are rendered across handbook sections (found ${seenHlAcrossAll.size}/10)`
  );

  const hbCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-section.css'), 'utf-8');
  assert(
    !forbiddenFormulaStyle.test(hbCss) &&
      hbCss.includes('--hb-key-line') &&
      hbCss.includes('.eq-key') &&
      hbCss.includes('.eq-plain') &&
      hbCss.includes('katex-base') &&
      hbCss.includes('data-paper="hobonichi-grid"') &&
      hbCss.includes('data-paper="warm-lined"'),
    'handbook-section.css preserves KaTeX 0.19.1, defines --hb-key-line/.eq-key/.eq-plain, merged papers, and removes green formula-card styles'
  );

  const themesCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-themes.css'), 'utf-8');
  const themesCssNoPrint = themesCss.replace(/@media print\s*\{[\s\S]*$/m, '');
  assert(
    ['hobonichi', 'washi', 'minimal', 'mildliner'].every((t) => themesCss.includes(`data-hb-theme="${t}"`)) &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="hobonichi"]') &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="washi"]') &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="minimal"]') &&
      themesCss.includes('#1d4ed8') && themesCss.includes('#047857') && themesCss.includes('#b91c1c') &&
      themesCss.includes('--hb-user-font-size') &&
      themesCss.includes('hobonichi-grid') &&
      themesCss.includes('warm-lined') &&
      !/--hb-bg\s*:|--hb-page\s*:|--hb-paper-pattern\s*:|--hb-font\s*:|font-family\s*:/.test(themesCssNoPrint),
    'handbook-themes.css defines all themes, dark-mode overrides, RGB minimal inks, font-size scaling, and stays strictly decoupled from paper/font variables'
  );
  const themesJs = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-themes.js'), 'utf-8');
  assert(
    themesJs.includes('applyFontSize') && themesJs.includes('study_handbook_fontsize_v1'),
    'handbook-themes.js wires applyFontSize and persists study_handbook_fontsize_v1'
  );
  const indexHandbookPath = path.join(ROOT_DIR, 'public/handbook/index.html');
  if (fs.existsSync(indexHandbookPath)) {
    const indexHb = fs.readFileSync(indexHandbookPath, 'utf-8');
    assert(
      indexHb.includes('data-hb-theme="hobonichi"') &&
        indexHb.includes('handbook-themes.css') &&
        indexHb.includes('handbook-themes.js'),
      'public/handbook/index.html wires up data-hb-theme, handbook-themes.css, and handbook-themes.js'
    );
    const idxIds = [...indexHb.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const idxDups = [...new Set(idxIds.filter((id, idx) => idxIds.indexOf(id) !== idx))];
    const idxEqKey = (indexHb.match(/class="eq-key"/g) || []).length;
    const idxEqPlain = (indexHb.match(/class="eq-plain"/g) || []).length;
    assert(
      !indexHb.includes('<span class="katex-error"') &&
        !oldBoxPattern.test(indexHb) &&
        !forbiddenFormulaStyle.test(indexHb) &&
        idxEqKey === 24 &&
        idxEqPlain === 20 &&
        !/<canvas|createElement\(['"]canvas['"]\)/.test(indexHb) &&
        !cdnPattern.test(indexHb) &&
        !forbiddenScopePattern.test(indexHb) &&
        idxDups.length === 0,
      `public/handbook/index.html passes v1.4.1 audit (24 eq-key / 20 eq-plain, 0 green formula-card, 0 katex-error, 0 legacy boxes, 0 <canvas>, 0 CDN, 0 dup IDs [${idxDups.join(',')}], 0 out-of-scope)`
    );
  }

  const fontsDir = path.join(ROOT_DIR, 'public/handbook/fonts');
  const woffCount = fs.existsSync(fontsDir)
    ? fs.readdirSync(fontsDir).filter((f) => f.endsWith('.woff2')).length
    : 0;
  assert(woffCount >= 20, `public/handbook/fonts contains >= 20 KaTeX woff2 files (got ${woffCount})`);

  console.log('\n--- Phase 2: Architecture, Localization & Guardrails ---');
  try {
    const readSrc = (rel) => fs.readFileSync(path.join(ROOT_DIR, rel), 'utf-8');

    const headerCode = readSrc('src/components/Header.tsx');
    assert(!headerCode.includes('max-w-[1600px] mx-auto'), 'Header is full width');
    assert(headerCode.includes('保险精算学') && headerCode.includes('全本讲义'), 'Header displays 保险精算学 & 全本讲义');
    assert(headerCode.includes('h-14'), 'Header height is h-14');
    assert(!/<header[^>]*border-b/.test(headerCode), 'Outer <header> has no border-b');
    assert(headerCode.includes('onGoHome'), 'Header logo wired to onGoHome');

    const appCode = readSrc('src/App.tsx');
    assert(!appCode.includes('max-w-[1600px] w-full mx-auto'), 'App is full width layout');
    assert(appCode.includes('<RightSidebar'), 'RightSidebar is mounted');
    assert(appCode.includes('<HandbookCanvas'), 'HandbookCanvas 5th mode is mounted in App');
    assert(!appCode.includes('masteredList') && !appCode.includes('toggleMastered'), 'Clean memorized array (no legacy masteredList)');

    const indexCss = readSrc('src/index.css');
    assert(
      indexCss.includes('.paper-canvas > header') && indexCss.includes('z-index: 40'),
      'index.css enforces .paper-canvas > header { z-index: 40 }'
    );
    assert(
      indexCss.includes(':not(header):not([data-portal-modal])'),
      'index.css excludes [data-portal-modal] from z-index: 1 stacking rule'
    );

    const viteConfig = readSrc('vite.config.ts');
    assert(viteConfig.includes("base: '/actuarial-study-console/'"), "vite.config.ts sets base: '/actuarial-study-console/'");

    const syncCode = readSrc('src/services/syncService.ts');
    assert(
      syncCode.includes('dweet.cc') &&
        syncCode.includes('sha256Hex') &&
        syncCode.includes("CLOUD_NAMESPACE = 'actuarial_v1:'") &&
        syncCode.includes("SYNC_CODE_PREFIX = 'ACTUARIAL:'") &&
        syncCode.includes("typeof localStorage !== 'undefined'") &&
        !syncCode.includes('textdb.online'),
      'SyncService uses dweet.cc + pure-JS sha256Hex + actuarial_v1: + ACTUARIAL: + SSR guard'
    );

    const syncModalCode = readSrc('src/components/SyncModal.tsx');
    assert(syncModalCode.includes('createPortal'), 'SyncModal uses React createPortal');

    const mdViewerCode = readSrc('src/components/common/MarkdownViewer.tsx');
    assert(
      mdViewerCode.includes('maskKeywords') &&
        mdViewerCode.includes('paper-mask-m2') &&
        !mdViewerCode.includes('repeating-linear-gradient'),
      'MarkdownViewer uses M2 exam-blank underline masking without diagonal striped tape'
    );
    assert(
      mdViewerCode.includes('ACTUARIAL_KEYWORDS') && mdViewerCode.includes('text-rose-600 dark:text-rose-400'),
      'MarkdownViewer imports ACTUARIAL_KEYWORDS and uses rose-pink'
    );
    assert(
      mdViewerCode.includes('text-emerald-600') && mdViewerCode.includes('text-indigo-700 dark:text-indigo-300'),
      'MarkdownViewer implements 4-tier hierarchy'
    );
    assert(/\*\*/.test(mdViewerCode) && mdViewerCode.includes('MathText'), 'MarkdownViewer MathText handles **bold**');

    const handbookCode = readSrc('src/components/HandbookCanvas.tsx');
    assert(
      handbookCode.includes('HANDBOOK_THEME_SYNC') &&
        handbookCode.includes('HANDBOOK_NAV') &&
        handbookCode.includes('HANDBOOK_STYLUS_TOGGLE') &&
        handbookCode.includes('HANDBOOK_STYLUS_STATE') &&
        handbookCode.includes('handbook/sections/') &&
        handbookCode.includes('<iframe'),
      'HandbookCanvas uses sectioned HTML + THEME_SYNC + HANDBOOK_NAV + HANDBOOK_STYLUS_TOGGLE/STATE'
    );

    const recCode = readSrc('src/components/RecitationCanvas.tsx');
    const hwCode = readSrc('src/components/HomeworkCanvas.tsx');
    const prCode = readSrc('src/components/PracticeCanvas.tsx');
    assert(recCode.includes('onOpenHandbook') && recCode.includes('直达讲义'), 'RecitationCanvas has 直达讲义 shortcut');
    assert(hwCode.includes('onOpenHandbook') && hwCode.includes('直达讲义'), 'HomeworkCanvas has 直达讲义 shortcut');
    assert(prCode.includes('onOpenHandbook') && prCode.includes('直达讲义'), 'PracticeCanvas has 直达讲义 shortcut');
    assert(prCode.includes('StylusOverlay'), 'PracticeCanvas mounts StylusOverlay');
    assert(!recCode.includes('my-auto') && !hwCode.includes('my-auto') && !prCode.includes('my-auto'), 'No my-auto clipping in main canvases');
    assert(!prCode.includes('源自全书速记') && !prCode.includes('全书速记 #'), 'PracticeCanvas has no 源自全书速记 badge');
    assert(
      prCode.includes('actuarial_practice_view_mode') && prCode.includes('actuarial_practice_exam_mode'),
      'PracticeCanvas persists view mode & exam mode under actuarial_ keys'
    );

    const mockSrc = readSrc('src/components/MockExamCanvas.tsx');
    assert(!mockSrc.includes('<select'), 'MockExamCanvas has zero native <select>');
    assert(mockSrc.includes('返回模考封面'), 'MockExamCanvas has 返回模考封面 button');

    const stylusSrc = readSrc('src/components/common/StylusOverlay.tsx');
    assert(!/canvas\.style\.(width|height)\s*=/.test(stylusSrc), 'StylusOverlay does not hard-write canvas.style.width/height');
    assert(stylusSrc.includes('16384'), 'StylusOverlay caps canvas buffer height at 16384');

    const typesSrc = readSrc('src/data/types.ts');
    assert(
      typesSrc.includes('QuestionSourceCategory') && typesSrc.includes('QUESTION_SOURCE_LABELS'),
      'types.ts exports QuestionSourceCategory & QUESTION_SOURCE_LABELS'
    );

    const indexHtml = readSrc('index.html');
    const studyStateCode = readSrc('src/hooks/useStudyState.ts');
    assert(indexHtml.includes('保险精算学') && indexHtml.includes('actuarial_theme'), 'index.html rebranded with actuarial_theme');
    assert(
      studyStateCode.includes('actuarial_study_console_v1') && studyStateCode.includes('didMountRef'),
      'useStudyState uses actuarial_study_console_v1 & didMountRef guard'
    );

    // Check zero stale legacy course leaks or native <select> across src/
    const walk = (dir) => {
      let res = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) res = res.concat(walk(full));
        else if (/\.(ts|tsx|css)$/.test(entry.name)) res.push(full);
      }
      return res;
    };
    const srcFiles = walk(path.join(ROOT_DIR, 'src'));
    const leaks = [];
    const nativeSelects = [];
    for (const f of srcFiles) {
      const txt = fs.readFileSync(f, 'utf-8');
      const rel = path.relative(ROOT_DIR, f);
      for (const bad of [
        'macro_',
        'IF3:',
        'ECON:',
        'econ_',
        'CENTRAL_BANKING_KEYWORDS',
        'ECONOMETRICS_KEYWORDS',
        '计量经济学',
        '《宏观经济学》',
        '国际金融',
        '中央银行学',
        'QuestionNoteModal',
        'textdb.online',
      ]) {
        if (txt.includes(bad)) leaks.push(`${rel} -> ${bad}`);
      }
      if (/<select[\s>]/.test(txt)) nativeSelects.push(rel);
    }
    assert(leaks.length === 0, `Zero stale legacy tokens or QuestionNoteModal in src/ (${leaks.join(', ')})`);
    assert(nativeSelects.length === 0, `Zero native <select> elements across entire src/ (${nativeSelects.join(', ')})`);

    // Check exported Markdown hygiene
    const mdPath = path.join(ROOT_DIR, 'docs/保险精算学_期末复习全书汇总.md');
    if (fs.existsSync(mdPath)) {
      const md = fs.readFileSync(mdPath, 'utf-8');
      assert(!md.includes('\\('), 'Exported MD has zero leftover \\(');
      assert(!/==\d+==/.test(md), 'Exported MD has zero leftover ==N==');
      // Check odd $ per line after stripping $$...$$ blocks and escaped \$
      const noDisplay = md.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\\\$/g, '');
      const oddLines = noDisplay
        .split('\n')
        .map((line, idx) => ({ idx: idx + 1, cnt: (line.match(/\$/g) || []).length }))
        .filter((x) => x.cnt % 2 !== 0);
      assert(oddLines.length === 0, `Exported MD has zero odd-$ lines (hits: ${oddLines.slice(0, 5).map((x) => 'L' + x.idx).join(', ')})`);
      assert(!forbiddenScopePattern.test(md), 'Exported MD has zero MATLAB/experiment/Ch7-10 mentions');
    }
  } catch (err) {
    console.error('Error checking layout & features:', err.message);
    failedAssertions++;
  }

  console.log('\n====================================================');
  console.log(`   QA Suite Finished: ${passedAssertions} PASSED, ${failedAssertions} FAILED`);
  console.log('====================================================\n');

  if (failedAssertions > 0) {
    process.exit(1);
  }
}

runTests();
