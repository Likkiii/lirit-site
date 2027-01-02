// ============================================================
//  EVERYTHING YOU CAN EDIT LIVES IN THIS FILE.
//  Change words between the quotes, save, run:  npm run build
//
//  null  means "Lirit hasn't sent this yet". That block stays
//  hidden on the site and shows up in the to-do list the build prints.
//
//  HEADINGS: *stars* make words bold. ~waves~ make them bold with a
//  hand-drawn line underneath.
//
//  PHOTOS: drop a .jpg, .png or .webp into /images using the slot name
//  (for example main.jpg) and build again. No code to touch.
// ============================================================

export const site = {
  background: 'dark', // Home and Achievements: 'white' or 'dark'. Fitness Coaching always stays black and red.
  name: 'Lirit Ajeesh',
  url: 'https://lirit16.github.io', // the web address
  postsFrom: 'https://lirit-preview.likhitajeesh20.workers.dev/api/posts', // where My Writing gets the newest Medium posts (src/worker.mjs)
  hidden: false, // true = ask Google not to list the site
  // What Google and shared links show for each page
  search: {
    index: { title: 'Lirit Ajeesh - Content Creator', about: 'Hey, I’m Lirit Ajeesh. I make stuff about fitness, football and just lifestyle. Reels, YouTube and writing, all in one place.' },
    coaching: { title: 'Fitness Coaching - Lirit Ajeesh', about: 'Want to get faster or build a lean physique? Lean is law. See my journey and DM me to start.' },
    writing: { title: 'My Writing - Lirit Ajeesh', about: 'Things I’ve thought about for too long. Essays by Lirit Ajeesh, fresh from Medium.' },
    achievements: { title: 'Achievements - Lirit Ajeesh', about: 'School, college, football, fashion. Captain of MIC’s men’s football team, TEDxMAHE crew, AM Plus editor and more.' },
  },
};

export const links = {
  instagram: 'https://www.instagram.com/lirit.16/',
  dm: 'https://ig.me/m/lirit.16', // opens a chat with you on Instagram
  youtube: 'https://www.youtube.com/@lirit.16',
  medium: 'https://medium.com/@liritajeesh14',
  substack: 'https://substack.com/@lirit',
  linkedin: 'https://www.linkedin.com/in/lirit-ajeesh-619475374/',
  email: 'liritajeesh28@gmail.com', // 'you@example.com'. The email icon appears once this is filled in.
};

// Every photo slot. The shape is fixed, so any photo gets cropped to fit.
export const photos = {
  main:     { label: 'Main photo',        shape: '1/1',  alt: 'Lirit Ajeesh from behind, in a number 10 shirt with the captain’s armband' },
  'reel-1': { icon: 'play', label: 'Reel 1 thumbnail',  shape: '9/16', alt: 'Still from the Dripped out football reel' },
  'reel-2': { icon: 'play', label: 'Reel 2 thumbnail',  shape: '9/16', alt: 'Still from the first modelling shoot reel' },
  'reel-3': { icon: 'play', label: 'Reel 3 thumbnail',  shape: '9/16', alt: 'Still from the reel with Daniel J Samuel' },
  youtube:  { icon: 'play', label: 'YouTube thumbnail', shape: '16/9', alt: 'Doodle of Lirit with a tangle of thoughts straightening out into a play button. It says: stuff i’ve learnt (so far)' },
  fitness:  { icon: 'coaching', label: 'Fitness photo',     shape: '4/5',  alt: 'Lirit’s chest and abs from the front, lit from above in a dark red room', width: 2400, quality: 90 },
  'fitness-thumb': { label: 'Small physique photo for the Home card', shape: '1/1', alt: '', quality: 90 },
  revels:   { label: 'Revels photo',      shape: '4/3',  alt: 'Lirit on stage with Fanatics at Revels 2026' },
  // blog covers. Without a photo, the card shows a line drawing instead.
  'blog-chase':     { label: 'Cover for the chase essay',     shape: '16/10', alt: 'Two people facing each other, tinted pink and blue', optional: true },
  'blog-curiosity': { label: 'Cover for the curiosity essay', shape: '16/10', alt: 'A kid decorating a Christmas tree', optional: true },
  'blog-substack':  { label: 'Cover for the Substack card',   shape: '16/10', alt: 'A cat looking out of a window', optional: true },
  captain:        { label: 'Captain photo',  shape: '4/3', alt: 'Lirit from behind on the pitch at night, number 10 on the shirt and the captain’s armband on' },
  'physique-1':   { label: 'Physique photo 1', shape: '4/5', alt: 'Lirit from the side, flexing one arm', optional: true },
  'reel-lean':    { label: 'Lean is law reel cover', shape: '4/5', alt: 'Lirit flexing his back under the words Lean is law', optional: true },
  'physique-2':   { label: 'Physique photo 2', shape: '4/5', alt: 'Lirit showing his back, one arm raised', optional: true },
};

export const home = {
  hero: {
    hello: 'Hey, I’m',
    words: ['baller', 'lifter', 'writer', 'editor'],
    what: 'I make stuff about fitness, football and just lifestyle.',
    sub: 'Trying to capture the passion as I go.',
    note: 'your football punk ⚽️',
    dm: 'DM for collabs',
    now: { line: 'Been working on', what: 'Fitness coaching', go: 'Know more' }, // opens the coaching page
    see: 'See what I’ve been making',
  },

  reelsTitle: 'Stuff I *actually* ~made.~',
  reelsNote: 'my best 3, and the story behind them',
  reels: [
    {
      photo: 'reel-1', title: 'Dripped out football',
      story: 'Fashion, football and vibes. All in one reel, because why pick?',
      role: null, url: 'https://www.instagram.com/reel/DhSvAvFTmAP/',
    },
    {
      photo: 'reel-2', title: 'My first actual shoot',
      story: 'A collab with a videographer, and the first real modelling shoot I worked on.',
      role: 'Model', url: 'https://www.instagram.com/reel/DgVcm1NTjh5/',
    },
    {
      photo: 'reel-3', title: 'The time I met Daniel J Samuel',
      story: 'He’s the fitness creator I look up to. So yeah, I filmed it.',
      role: null, url: 'https://www.instagram.com/reel/DfcpNYfhFxj/',
    },
  ],

  moreTitle: 'More from my Instagram',
  moreAside: '(you may ignore this)',
  more: [
    { kind: 'Advice',   caption: 'off your phones buddy. live your life', url: 'https://www.instagram.com/reel/DhcnnicsH2c/' },
    { kind: 'Talking',  caption: 'i hate self improvement creators', url: 'https://www.instagram.com/reel/DhEHJOKyAH8/' },
    { kind: 'Football', caption: 'someone sponsor futsal shoes pls', url: 'https://www.instagram.com/reel/DgrhgM7vMvg/' },
  ],

  youtube: { title: 'There’s *more to the story.*', line: 'Reels are short. YouTube is where I actually talk. My journey, life advice, stuff I’ve learnt and how I do what I do.', button: 'Watch on YouTube' },

  coaching: {
    title: 'Want to be the fastest one on your team? *Want to build a lean physique like mine?*',
    line: 'Routines and training guidance, straight from my DMs.',
    button: 'Start your transformation',
  },

  winsTitle: 'Also, I’ve *done some things*',
  wins: [
    { big: 'Captain', small: 'Manipal Institute of Communication, Men’s Team Football' },
    { big: 'Head Boy', small: 'Sree Gokulam Public School, Grade 12' },
    { big: 'Third place', small: 'with Fanatics, MIC’s fashion club, at Revels 2026' },
  ],
  winsButton: 'See all my achievements',

  // A NOTE FROM ME. To swap, delete the // in front of the one you want and add // to the other.
  noteTitle: 'before you go',
  // Version A
  note: 'I do a lot of things spontaneously, and I have SO MANY interests. Football, fashion, fitness and so on, and I’m trying to do all of it together.\nSome of it works, some of it really doesn’t. I just want to build a life I find interesting, and I have a feeling I can do more.',
  // Version B
  // note: 'As a kid you did things because you felt like it. I’m trying to get some of that back. So if this site looks like too many things at once, yeah. That’s the point.',
  // Version C
  // note: 'I’m not here to tell you how to live. I’m trying stuff, messing up, learning and showing you the parts worth showing. Stick around if that sounds fun.',

  contact: 'Don’t be weird. ~Say hi.~',
  contactLine: 'Collabs, routines, or you just want to argue about an essay.',
  thanks: 'thanks to my brother likhit for helping me make this website',
};

// To add an essay, copy one { ... } block. photo is a slot name from
// the photo list above. cover is the backup drawing: 'chase', 'buried' or 'plain'.
export const writing = {
  title: 'Read my ~writing~ *here.*',
  line: 'Things I’ve thought about for too long.',
  // the My Writing tab: cards come from Medium by themselves, nothing to edit here when a new post goes up
  page: { title: 'My ~writing.~', note: 'fresh from my Medium', all: 'See all my writing', follow: 'Follow me on Medium' },
  essays: [
    {
      title: 'Why do you lose interest after the chase?',
      teaser: 'Maybe it isn’t the thrill wearing off. Maybe it’s about respect.',
      url: 'https://medium.com/@liritajeesh14/why-do-you-lose-interest-after-the-chase-53f31c5f1d33',
      cover: 'chase', photo: 'blog-chase',
    },
    {
      title: 'Can we ever get our Childhood Curiosity back?',
      teaser: 'What if it never left, and just got buried?',
      url: 'https://medium.com/@liritajeesh14/why-did-we-lose-our-childhood-curiosity-and-can-we-get-it-back-f3fe6cf11598',
      cover: 'buried', photo: 'blog-curiosity',
    },
  ],
  substack: { photo: 'blog-substack', title: 'Longer, looser and more personal.', teaser: 'The stuff that doesn’t fit in a caption.' },
};

export const coaching = {
  fonts: 'personal',          // 'personal' = light words + handwriting. 'bold' = all capitals, big numbers
  journeyPhotos: ['physique-2'], // physique-1 is the side photo, physique-2 is the back photo
  journeyMarker: true,        // the yellow marker line around the back photo. false hides it
  journeyLook: 'bw',          // 'bw' = black and white. 'colour' = the red version

  title: 'Start your ~transformation.~',
  topLine: 'I personally don’t believe in keeping things for later, and I’ll make sure you won’t either. If you truly want to transform, stop overthinking it for a minute further.',
  start: { big: 'JUST START.', line: 'And the way opens to you by itself. Discipline does the rest.' },
  button: 'DM to elevate yourself',

  journeyTitle: 'My personal *journey*',
  journey: 'I’m a winger, so being fast matters to me. I also lift, and I take my physique seriously. Then I went back to school for annual day and people said',
  quote: 'i couldn’t even tell it was you',
  quoteReel: 'https://www.instagram.com/reel/DhNr-N-MLOh/',
  physiqueReel: 'https://www.instagram.com/reel/DgsdR4gsRlc/',
  speedStory: null, // your own speed story, a few sentences
  proof: null,      // { text: 'What this shows', url: 'link to the sprint video' }

  // Lirit's philosophy, next to the reel
  philosophy: {
    title: 'My philosophy? ~Lean is law.~',
    text: [
      'I don’t bulk up just to look big. I’d rather be strong, light and quick.',
      'It’s worked for me. Some of the teachers and my friends from my old school couldn’t even recognise me. I play on the wing, and I took gold in the 200m and 400m at college.',
      'It can help you too. Feel lighter, move quicker, and look like you actually train.',
    ],
    more: 'Want to know how I do it? DM me.',
    word: 'LEAN',
    photo: 'reel-lean', reel: 'https://www.instagram.com/reel/DgsdR4gsRlc/',
  },

  helpTitle: 'What do *you want?*',
  faster: {
    title: 'Get FASTER.',
    line: 'For the guy who keeps losing the race to the ball. Not a footballer? Doesn’t matter. Any sport, any level.',
    list: ['First steps', 'Top speed', 'Changing direction', 'Strength for speed', 'Recovery and consistency'],
    word: 'FASTER',
  },
  build: {
    title: 'Build yourself.',
    line: 'Consistency over motivation. A routine you can actually stick to, that fits your level.', // Lirit: edit so it matches what you believe
    list: ['Gym routines', 'Home workouts', 'Getting leaner', 'Training guidance'],
    word: 'BUILD',
  },
  drills: null,          // [{ name: 'Drill name', line: 'How to do it' }, ...] three you actually use
  homeWorkoutReel: null, // link to the home workouts reel

  howTitle: 'How it *works*',
  how: ['DM me on Instagram.', 'Tell me your sport, level, goal and any old injuries.', 'I suggest a routine.', 'You train and we check progress.', 'You transform yourself. Like I PROMISED.'],

  faq: [
    { q: 'Do I need a gym?', a: 'Nope. I help with home workouts too.' },
    { q: 'Am I too much of a beginner?', a: 'No. We start from wherever you are.' },
    { q: 'What happens after I DM?', a: 'I ask about your level, your goal and any injuries. Then I suggest a routine, you train, and we check how it’s going.' },
    { q: 'I’ve been injured. Can you help?', a: 'I don’t treat injuries. But I tore my hamstring once and came back to football and athletics in full form, so I get it. I can share basic advice and help you train from there. If it still hurts, get it checked first.' },
    { q: 'What does it cost?', a: 'DM for details.' },
  ],
  disclaimer: 'This is guidance from my own training. I am not a certified coach or a medical professional. If you have pain, an injury or a health condition, see a professional first. Under 18? Loop in a parent.',
  testimonials: null, // REAL ones only: [{ text: '...', name: '...' }]
};

export const achievements = {
  short: true, // true = the short lines. false = all the full text comes back. Both are kept below.

  title: 'How I *got* ~here.~',
  line: 'School, college, football, fashion. All of it.',
  college: {
    half: 'Second half', name: 'Manipal Institute of Communication', what: 'BA Media and Communications, 2025 to now',
    captain: { title: 'Captain', where: 'Manipal Institute of Communication, Men’s Team Football', when: '2026 to 2028' },
    revels: { title: 'Third place at Revels 2026', text: 'I modelled with Fanatics, MIC’s fashion club. I’m a member too.', short: 'Modelled with Fanatics, MIC’s fashion club.' },
    items: [
      // hook is the big line people read first. text is the detail under it.
      { title: 'TEDxMAHE', hook: 'Helped bring Daniel J Samuel to Manipal.', text: 'Senior crew for Public Relations and Curation, October 11, 2026. I helped the team bring Daniel J Samuel to the Manipal campus. I also shot some reel videos for Daniel at the event and posted a few clips on my account.', look: 'tedx',
        role: 'Senior crew, Public Relations and Curation', short: 'October 11, 2026. I also shot some reels for Daniel at the event and posted a few clips on my account.',
        person: { name: 'Daniel J Samuel', handle: '@danieljsamuel_', url: 'https://www.instagram.com/danieljsamuel_/' }, // his name in the hook becomes this link
        more: { text: 'More on @tedxmahe_', url: 'https://www.instagram.com/tedxmahe_/' } },
      { title: 'AM Plus', hook: 'Sub-editor to EDITOR in three editions.', text: 'Our English student newspaper. I worked on three editions: sub-editor on the first, reporter on the second, EDITOR of the third. We got an advertisement for all three, and sold copies at schools and colleges across Manipal and Udupi. I also wrote campus, environment and film pieces, plus a feature on Vishranthi Dhama, an old age home.', look: 'paper',
        short: 'Our English student newspaper.',
        steps: [['Sub-editor', 'First edition'], ['Reporter', 'Second edition'], ['EDITOR', 'Third edition']],
        highlights: ['Got an advertisement for all three editions', 'Sold copies at schools and colleges across Manipal and Udupi', 'Wrote campus, environment and film pieces', 'Wrote a feature on Vishranthi Dhama, an old age home'] },
      { title: 'Article 19', hook: 'Volunteer to sub-head in a year.', text: 'Sub-head for Hospitality and Delegations in 2026. In 2025, my first semester, I volunteered across Hospitality and Delegations, Logistics, and Publicity and Promotions.', short: 'Hospitality and Delegations, 2026.' },
      { title: 'The Think Tank, Manipal', hook: 'Content writer', text: 'Since January 2026. I write the captions and copy for Instagram posts and carousels, for events and promotions.', short: 'I write the words on the posts. Captions and copy for Instagram, since January 2026.' },
    ],
    // rows: every sport uses the same layout. Each win is ['big words', 'small words'], plus an optional third line.
    rows: [
      { title: 'Athletics', note: 'College Sports Day, January 2026', wins: [['200m', 'Gold'], ['400m', 'Gold'], ['100m', 'Bronze']] }, // confirmed
    ],
  },
  school: {
    half: 'First half', name: 'Sree Gokulam Public School', what: 'Where it started',
    headboy: { title: 'Head Boy', text: 'Grade 12. Vice Head Boy the year before, in Grade 11.', short: 'Grade 12. Vice Head Boy in Grade 11.' },
    rows: [
      { title: 'Football', note: 'Won Sahodaya in my age category all three years. I was captain of the U-17 team in 2023-24.', short: 'Sahodaya, my age category. U-17 captain, 2023-24.', wins: [['Winner', 'Grade 10'], ['Winner', 'Grade 11'], ['Winner', 'Grade 12']] },
      { title: 'Athletics', note: 'Gold in the 100m and the 100m relay, three years in a row.', short: '100m and 100m relay gold, three years in a row.', wins: [['100m', 'Gold', 'Grades 10 to 12'], ['Relay', 'Gold', 'Grades 10 to 12'], ['Long jump', 'Bronze', 'Grade 12']] },
      { title: 'Board exams', note: 'CBSE. Science stream in Grade 12, with Computer Science (Python).', wins: [['90.6%', 'Grade 10'], ['86.6%', 'Grade 12']] },
    ],
  },
  certificates: 'Also picked up a few English communication certificates from Georgia Institute of Technology.', // from LinkedIn
  linkedin: 'The serious version is on LinkedIn',
};
