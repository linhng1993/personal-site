// Case-study content for project pages (/projects/<slug>/). Keyed by cv.json project slug.
export interface CaseStudyData {
  flowTitle: string;
  flow: { step: string; title: string; file: string; note: string }[];
  branch?: { label: string; chain: string[]; fence?: string };
  layersTitle: string;
  layersHint: string;
  layers: { title: string; what: string; why: string }[];
  aiTitle: string;
  ai: string[];
  decisions: { choice: string; over: string; because: string }[];
  timeline: { date: string; text: string }[];
  next: string[];
}

export const caseStudies: Record<string, CaseStudyData> = {
  'this-site': {
    flowTitle: 'The architecture in one picture',
    flow: [
      { step: '01', title: 'Content', file: 'content/cv.json', note: 'Every fact about me lives in one file.' },
      { step: '02', title: 'Check', file: 'JSON schema', note: 'A broken or missing field stops the build.' },
      { step: '03', title: 'Build', file: 'Astro + plain CSS', note: 'Pages are generated from the data. No copy-pasting.' },
      { step: '04', title: 'Test', file: 'npm test', note: 'Every project and job role must appear on its page.' },
      { step: '05', title: 'Publish', file: 'GitHub Pages', note: 'Push to main and the site updates itself.' },
    ],
    branch: {
      label: 'Same source, second route',
      chain: ['content/cv.json', 'Python export script', 'DOCX · PDF · JSON downloads'],
      fence: 'Fenced off, never published: private notes, exam data and exports. They sit in git-ignored folders.',
    },
    layersTitle: 'Layer by layer',
    layersHint: 'Open a layer to see what it does and why I chose it.',
    layers: [
      { title: 'Content layer', what: 'One JSON file holds my CV, projects and skills. A schema defines which fields are allowed.', why: 'I change a fact once and it updates on the site and in the downloads. Nothing drifts out of sync.' },
      { title: 'Design layer', what: 'Plain CSS variables for colour, type and spacing. Bricolage Grotesque for headings, Spectral for text, both self-hosted.', why: 'A small token file keeps the look consistent and fast. No design framework to maintain.' },
      { title: 'Build layer', what: 'Astro generates static pages from the data. Project pages come from a single template.', why: 'Static pages load fast and need no server. A new project is a new entry in the JSON file, not a new page to code.' },
      { title: 'Export layer', what: 'A Python script reads the same JSON file and writes the DOCX, PDF and JSON downloads for the CV page.', why: 'A recruiter gets a file in the format they need, and it always matches the live page.' },
      { title: 'Guardrails', what: 'A schema check, a build and a small test script. Private notes and personal exam data stay in git-ignored folders.', why: 'Mistakes show up on my laptop, not on the public site. Private material never reaches the repo.' },
    ],
    aiTitle: 'How AI helped',
    ai: [
      'I set Claude up as a small team: career coach, UX and UI designer, graphic designer, web developer and personal-brand editor. Each role looks at the same page from a different side.',
      'I kept the work in small milestones. Each one has a short spec, a saved state file and a handoff note. A new chat reads those and starts where the last one stopped.',
      'AI drafts and builds. I choose the words, approve the facts and run the checks. The site is AI-assisted and human-reviewed.',
    ],
    decisions: [
      { choice: 'One JSON source of truth', over: 'editing each page by hand', because: 'The CV, the portfolio and the downloads can never disagree.' },
      { choice: 'Plain CSS and almost no JavaScript', over: 'a UI framework', because: 'The site is faster, easier to keep, and works with a keyboard and on slow phones.' },
      { choice: 'my own cover drawing and open-source fonts', over: 'AI-generated images', because: 'No image on this site is AI-generated. The only artwork is my 3MT cover drawing, and the fonts are open source. AI helps with structure and code, not with my identity.' },
      { choice: 'One small task per chat, with a saved state file', over: 'one long chat for everything', because: 'Each session starts from a short handoff note, so it saves tokens and avoids repeating work.' },
      { choice: 'GitHub Pages under a base path', over: 'a custom domain on day one', because: 'It is free and quick to ship. A custom domain can come later.' },
    ],
    timeline: [
      { date: '1 Nov', text: 'Idea and planning.' },
      { date: '15 Nov', text: 'Locked the design and built Home, Story and Portfolio from one JSON file.' },
      { date: '17 Nov', text: 'Deployed to GitHub Pages. Lighthouse scored 100 in all four categories.' },
      { date: '21 Nov', text: 'Added guardrail tests to keep it safe and predictable.' },
    ],
    next: [
      'Add a custom domain, so search engines read my robots file.',
      'Add a tag filter to the notes once there are six or more.',
      'Add short screen recordings of the build to this page.',
    ],
  },

  'universal-architect': {
    flowTitle: 'One session, step by step',
    flow: [
      { step: '01', title: 'Read state', file: '.ai/memory/state.json', note: 'A short file says which milestone is live and what comes next.' },
      { step: '02', title: 'Read handoff', file: '.ai/handoff/', note: 'The last session left a note, under 40 lines, conclusion first.' },
      { step: '03', title: 'Read the spec', file: '.ai/milestones/', note: 'Goal, the exact files to read, files to skip, tasks and a "done when".' },
      { step: '04', title: 'Do one task', file: 'one milestone', note: 'Stay in scope. Ideas outside it go in the state file, not into the work.' },
      { step: '05', title: 'Close it', file: 'close-milestone skill', note: 'Write the next handoff and spec, update the state, log mistakes.' },
    ],
    branch: {
      label: 'Memory that outlives the chat',
      chain: ['Chat ends', 'State, handoff and decisions saved as files', 'Next chat starts from them'],
      fence: 'Private memory and handoffs stay out of the public repo. The method itself is public.',
    },
    layersTitle: 'The parts of the blueprint',
    layersHint: 'Open a part to see what it does and why it is there.',
    layers: [
      { title: 'Entry file', what: 'A short rule file the AI reads first. It sets the reading order, what must never be opened, and one milestone per chat.', why: 'Rules written once apply every time. I do not repeat them in each chat.' },
      { title: 'Memory', what: 'Three small files: the current state, a log of past mistakes and a log of decisions with their reasons.', why: 'A new chat does not need the old one. It reads three small files and knows where things stand.' },
      { title: 'Milestones', what: 'Each spec has a goal, a Read list, a Do-not-read list, tasks, a "done when" and an end step.', why: 'Reading only the listed files keeps each session cheap, focused and easy to check.' },
      { title: 'Index', what: 'One table says where each file lives and when to open it.', why: 'The AI finds what it needs without opening everything.' },
      { title: 'Skills', what: 'Repeated steps, such as closing a milestone or updating the CV, are written once as reusable skills.', why: 'The same steps run the same way every time, so I do not rewrite instructions.' },
      { title: 'Guardrails', what: 'Private folders are never read. Data is checked against a schema, and tests run before anything goes live.', why: 'Mistakes and private data stay on my laptop.' },
    ],
    aiTitle: 'How it works in practice',
    ai: [
      'Claude does not remember between chats. The files do. That is the whole idea: the project remembers, not the chat.',
      'I use this blueprint to build this site. Each milestone is one chat. I choose the milestone, approve the text and facts, and run the build and checks myself.',
      'The result is less repeating, shorter chats and lower cost.',
    ],
    decisions: [
      { choice: 'One task per chat', over: 'one long chat for everything', because: 'Long chats get expensive and drift. A short chat restarts from a handoff and stays on track.' },
      { choice: 'Saved files', over: 'relying on chat memory', because: 'Files are visible, editable and tracked in git. I can see exactly what the AI knows.' },
      { choice: 'Exact Read and Do-not-read lists', over: 'letting the AI explore the whole repo', because: 'It saves tokens and keeps private data out of reach.' },
      { choice: 'A short handoff note', over: 'carrying the full chat history forward', because: 'The next session gets the point in seconds.' },
      { choice: 'A public method with private memory', over: 'making everything public or everything private', because: 'Others can reuse the method. My notes and handoffs stay mine.' },
    ],
    timeline: [
      { date: 'Before Nov', text: 'I read up on how AI systems are structured.' },
      { date: '1 Nov', text: 'One question started it: how could a project have its own brain?' },
      { date: '1–7 Nov', text: 'Built the foundation and shipped version 1 in a week.' },
      { date: '8 Nov', text: 'First real test.' },
      { date: '17 Nov', text: 'Open-sourced it on GitHub.' },
      { date: '21 Nov', text: 'Added guardrail tests to keep it safe and predictable.' },
    ],
    next: [
      'Measure token use across a few sessions and share the numbers.',
      'Add a starter template to copy for a new project.',
      'Add a worked example with screenshots.',
    ],
  },
};
