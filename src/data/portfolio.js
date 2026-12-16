import rallypalBg from '../assets/rallypal_bg.png';
import unsendBg from '../assets/unsend_bg.png';

export const PROJECTS = [
  {
    id: 'rallypal',
    title: 'RallyPal',
    description:
      "Organise badminton games, invite friends, track who's playing and chat in real time.",
    tags: ['React', 'TypeScript', 'MySQL', 'Socket.IO'],
    accent: 'mint',
    screenshot: rallypalBg,
    screenshotAlt: 'RallyPal web application live preview',
    liveUrl: 'https://rallypal.aungthetpaing.com',
  },
  {
    id: 'unsend',
    title: 'Unsend',
    description:
      'Keep a private journal with encrypted entries and photos stored in Cloudflare R2.',
    tags: ['React', 'MySQL', 'R2'],
    accent: 'lavender',
    screenshot: unsendBg,
    screenshotAlt: 'Unsend private journal web application live preview',
    liveUrl: 'https://unsends.com',
  },
];

export const CONTACT_CONFIG = {
  location: 'BRISTOL, UK',
  email: 'contact@aungthetpaing.com',
  githubUrl: 'https://github.com/ATPaing',
  linkedinUrl: 'https://www.linkedin.com/in/aungthetpaing21/',
};

export const STARS = Array.from({ length: 88 }, (_, i) => {
  const seed1 = ((i * 73 + 19) % 100) / 100;
  const seed2 = ((i * 41 + 53) % 100) / 100;
  const seed3 = ((i * 29 + 7) % 100) / 100;
  return {
    id: i,
    cx: Math.round(seed1 * 1440),
    cy: Math.round(seed2 * 900),
    r: seed3 > 0.8 ? 1.8 : seed3 > 0.42 ? 1.25 : 0.85,
    dur: `${(1.1 + seed3 * 1.5).toFixed(2)}s`,
    delay: `-${(seed1 * 3.0).toFixed(2)}s`,
    minOp: 0.1 + seed2 * 0.12,
    maxOp: 0.78 + seed3 * 0.22,
  };
});

export const METEORS = [
  { id: 1, top: '6%', left: '42%', width: 135, dur: '6.8s', delay: '0s' },
  { id: 2, top: '14%', left: '78%', width: 160, dur: '7.6s', delay: '-2.4s' },
  { id: 3, top: '8%', left: '92%', width: 145, dur: '6.5s', delay: '-4.8s' },
  { id: 4, top: '24%', left: '86%', width: 150, dur: '8.4s', delay: '-1.2s' },
  { id: 5, top: '18%', left: '58%', width: 125, dur: '7.2s', delay: '-5.6s' },
];
