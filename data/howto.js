/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'sp:v1:',
  restore: ['last', 'recentPages', 'teachPrefs'],   // tours open Chapter 1 and Teaching mode; put the reader's own place and choices back afterwards
  quick: ['around', 'chapters', 'review', 'library', 'display', 'backup'],
  topics: [
    {
      id: 'chapters', title: 'Study a chapter', summary: 'Study guide, high yield, cards and questions',
      body: [
        'Tap **Chapters** and pick one. Each chapter has a row of tabs at the top:',
        { list: ['**Study guide**: the whole chapter, explained.', '**High yield**: the must-know facts, with a PDF you can print.', '**Mechanisms**, **Drugs** and **Clinical**: flashcards.', '**Board questions** and **Vignettes**: practice questions with explanations.'] },
        'Slide the row sideways to see all the tabs. In the study guide, **Jump to a section** takes you straight to one part.',
        'Home remembers the last chapter you opened, so you can continue from there.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar [data-tab="chapters"]', { sel: ['#sidenav .nav-chapters'], title: 'Pick a chapter', text: 'All 13 chapters are listed in the menu. Click one to open it.' }], title: 'Pick a chapter', text: 'All 13 chapters are here, with your progress in each one.' },
        { quick: true, at: '#/c/ch01/guide', target: '.modes', title: 'Everything for one chapter', text: 'Read the study guide, skim the high yield, then test yourself with cards and board questions. Slide this row sideways for more.' },
        { at: '#/c/ch01/guide', target: ['.toc-mobile summary', '.toc-mobile', '.toc'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },
        { at: '#/c/ch01/high-yield', target: '.modes .is-active', title: 'High yield', text: 'The must-know facts of the chapter. You can also save them as a PDF from this page.' }
      ]
    },
    {
      id: 'review', title: 'Review with flashcards', summary: 'A few cards a day, spaced for you',
      body: [
        'Tap **Review** for today’s cards. Cards that are due come first, then new ones.',
        { steps: ['Read the question and answer it in your head.', 'Tap the card, or **Flip card**, to see the answer.', 'Rate yourself honestly: **Again**, **Hard**, **Good** or **Easy**.'] },
        '**Again** brings the card back in a few cards. **Good** and **Easy** push it further into the future. You can change how many new cards you get each day at the top of the page.',
        'Short on time? **Daily warm-up** on Home has six quick items.'
      ],
      tour: [
        { quick: true, at: '#/review', target: ['#fc', '#flip'], title: 'Today’s cards', text: 'Answer in your head first, then check.', act: 'Tap the card to flip it.', try: true },
        { quick: true, at: '#/review', target: ['.rate', '#fc'], title: 'Rate how well you knew it', text: 'Again brings the card back soon. Good and Easy save it for later, so you spend time on what you don’t know yet.' },
        { at: '#/review', target: '#rv-new', title: 'Set your pace', text: 'Choose how many new cards you get each day.' }
      ]
    },
    {
      id: 'exam', title: 'Practice for boards', summary: 'Timed exams and your mistakes',
      body: [
        'Open **Board-style exam** from Home or the menu. Build an exam from chapters, topics or your own mistakes. Timed exams give you 90 seconds per question.',
        'Questions you miss are collected under **Mistakes**, so you can go back to them.'
      ],
      tour: [
        { at: '#/exam', target: ['main .filters', 'main .seg', 'main .page__head'], title: 'Build your exam', text: 'Choose chapters, topics or your own mistakes, then set the rest of the options below.' },
        { at: '#/mistakes', target: 'main h1', title: 'Your mistakes', text: 'Questions you miss are kept here until you are ready to try them again.' }
      ]
    },
    {
      id: 'library', title: 'Look up a drug or receptor', summary: 'Drug database, comparisons and cheat sheets',
      body: [
        'Tap **Library** to look things up instead of studying in order. You will find every drug in the book, neurotransmitters, receptors, diagrams, monitoring checklists and a glossary.',
        '**Compare drugs** puts two or three agents side by side. **Cheat sheets** give one page per drug type.',
        { note: 'Boxes marked “Post-publication update” come from outside the book. Always check doses against current product labeling.' }
      ],
      tour: [
        { quick: true, at: '#/library', target: 'main a[href="#/drugs"]', title: 'Look something up', text: 'The Library has every drug in the book, plus receptors, comparisons, cheat sheets and a glossary.' },
        { at: '#/library', target: 'main a[href="#/compare"]', title: 'Compare drugs', text: 'Put two or three agents side by side.' }
      ]
    },
    {
      id: 'listen', title: 'Listen to a chapter', summary: 'Hear study guides and high-yield pages',
      body: [
        'Tap **Listen** at the top of any study guide or high-yield page. A small player opens at the bottom, and keeps going while you look at other pages.',
        'In the player you can pause, go back a little, or skip to the next section. Tap the section name to choose another section. Tables and diagrams are not read out; the voice tells you to look at the screen.',
        'To change the voice or speed, tap **Voice** in the player, or open the menu and tap **Read-aloud voice**. **Device voice** works offline. **Isabella** sounds more natural but needs internet, about 0.5 MB for each section.',
        { note: 'Isabella is ready for Chapter 9 only for now. Everywhere else, the device voice reads instead.' }
      ],
      tour: [
        { optional: true, at: '#/c/ch09/guide', target: '.listen-btn', title: 'Listen to the chapter', text: 'Reads this study guide aloud, section by section. High-yield pages have the same button.' }
      ]
    },
    {
      id: 'teach', title: 'Teach with it', summary: 'Teaching mode and printable summaries',
      body: ['**Present**, at the top of every study guide, turns the chapter into slides. Choose the length and the parts to include on the first slide. Tap **Notes** for what to say. On a computer, **Presenter window** puts your notes on the laptop and only the slides on the projector.', 'To present a short topic, tap the small screen button beside a section title. **Save as PowerPoint**, on the first slide, gives you a file you can edit.', '**Teaching mode**, in the menu under For educators, shows cards and questions for a group.', 'Every chapter’s high-yield page can be saved as a PDF. **All high-yield** in the same part of the menu covers several chapters in one file.'],
      tour: [
        { at: '#/c/ch01/guide', target: '.g-present a', title: 'Present a chapter', text: 'Turns this chapter into slides. Choose Short, Standard or Full on the first slide.' },
        { at: '#/teach', target: 'main .page__head', title: 'Teaching mode', text: 'Choose what to show, then present it on a big screen.' }
      ]
    }
  ]
};
