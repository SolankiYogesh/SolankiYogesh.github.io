const screens = import.meta.glob<string>('../assets/screens/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})
const icons = import.meta.glob<string>('../assets/icons/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})

const screen = (name: string) => screens[`../assets/screens/${name}.webp`]
const icon = (name: string) => icons[`../assets/icons/${name}.webp`]

export type Shot = {src: string; alt: string; wide?: boolean}

export type App = {
  id: string
  name: string
  title: string
  description: string
  tech: string[]
  link?: string
  icon: string
  shots: Shot[]
  /** Behind an icon-only screen. */
  ground: string
  /** Colour of the studio light while this app is in front. */
  light: string
}

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`

const apps: App[] = [
  {
    id: 'alfa-pte',
    name: 'Alfa PTE',
    title: 'Alfa PTE',
    description:
      'Learn, practise and prepare for the Pearson PTE Academic, UKVI, Core and Home exams. AI-powered scoring, mock tests, smart feedback and a personal study plan.',
    tech: ['React Native', 'React', 'Vite', 'TypeScript', 'Kotlin'],
    link: play('com.bitnet.alfapte'),
    icon: icon('alfa'),
    shots: [
      {src: screen('alfa-3'), alt: 'Alfa PTE AI score for a speaking answer'},
      {src: screen('alfa-2'), alt: 'Alfa PTE study plan calendar and tasks for the day'},
      {src: screen('alfa-1'), alt: 'Alfa PTE mock test score with a skill breakdown'}
    ],
    ground: '#00c9c4',
    light: '#12b8b4'
  },
  {
    id: 'klipzy',
    name: 'Klipzy',
    title: 'Klipzy',
    description:
      'An interactive short video app. People react to videos with several emojis, each reaction changes the creator’s score, and a live leaderboard ranks everyone.',
    tech: ['React Native', 'React', 'Vite', 'TypeScript', 'GraphQL', 'Kotlin'],
    link: play('com.klipzy'),
    icon: icon('klipzy'),
    shots: [
      {src: screen('klipzy-1'), alt: 'Klipzy scoreboard with the top three creators'},
      {src: screen('klipzy-2'), alt: 'Klipzy video with a large smiling emoji reaction'}
    ],
    ground: '#f58ac9',
    light: '#e0569f'
  },
  {
    id: 'gam-ni-vato',
    name: 'Gam Ni Vato',
    title: 'Gam Ni Vato',
    description:
      'Built for farmers, in Gujarati. Sell farm products, check the latest market prices and reach nearby dealers from one app.',
    tech: ['React Native', 'TypeScript'],
    link: play('com.gamnivato'),
    icon: icon('gamnivato'),
    shots: [
      {src: screen('gamnivato-1'), alt: 'Gam Ni Vato listings of local services in Gujarati'},
      {src: screen('gamnivato-2'), alt: 'Gam Ni Vato daily market price lists'}
    ],
    ground: '#cfebd6',
    light: '#3f9a5c'
  },
  {
    id: 'kbc',
    name: 'KBC Quiz',
    title: 'KBC - Kab Banega Carorepati',
    description:
      'An Indian general-knowledge game in the hot-seat format. Answer 15 questions and climb the prize ladder. Covers history, geography, science, current affairs, sports and more.',
    tech: ['React Native', 'TypeScript'],
    link: play('com.appattitude.kbc.game'),
    icon: icon('kbc'),
    shots: [
      {src: screen('kbc-1'), alt: 'KBC quiz question, play menu and audience poll'},
      {src: screen('kbc-2'), alt: 'KBC quiz question beside the prize ladder', wide: true}
    ],
    ground: '#0b1b78',
    light: '#e0a81c'
  },
  {
    id: 'battle-beast',
    name: 'Battle Beast',
    title: 'Battle Beast',
    description:
      'Manages student subscriptions, enrolment status and billing cycles, with advanced filtering, real-time sync and subscription analytics.',
    tech: ['React Native', 'TypeScript'],
    icon: icon('battlebeast'),
    shots: [],
    ground: '#4b6870',
    light: '#7f9aa3'
  },
  {
    id: 'velodrop',
    name: 'VeloDrop',
    title: 'VeloDrop',
    description:
      'A status saver and video downloader with a multi-threaded engine. Save WhatsApp statuses, download clips in HD or 4K by pasting a link, and watch them offline in the built-in player.',
    tech: ['React Native', 'TypeScript', 'Kotlin'],
    link: play('com.appattitude.velodroploader'),
    icon: icon('velodrop'),
    shots: [{src: screen('velodrop-1'), alt: 'VeloDrop recent downloads in a photo grid'}],
    ground: '#4f43e0',
    light: '#5b4df0'
  },
  {
    id: 'handyman',
    name: 'Handy Man',
    title: 'Handy Man',
    description:
      'Find a plumber, electrician, mechanic or anyone who can fix the problem, then call or message them. Tradespeople can register and offer their own services.',
    tech: ['React', 'Vite', 'TypeScript', 'Kotlin'],
    link: play('com.sy.handyman'),
    icon: icon('handyman'),
    shots: [
      {src: screen('handyman-1'), alt: 'Handy Man listing for an air conditioner technician'},
      {src: screen('handyman-2'), alt: 'Handy Man listing for a solar specialist in dark mode'}
    ],
    ground: '#f4553f',
    light: '#f0533a'
  },
  {
    id: 'brainshield',
    name: 'BrainShield',
    title: 'BrainShield',
    description:
      'A digital-wellbeing app that blocks Instagram Reels, YouTube Shorts, TikTok and adult content as they appear. On-device accessibility detection and a local VPN DNS engine mean nothing leaves the phone.',
    tech: ['React Native', 'TypeScript', 'Kotlin', 'Accessibility APIs', 'VPN'],
    link: play('com.ciertolab.focusguard'),
    icon: icon('brainshield'),
    shots: [
      {src: screen('brainshield-1'), alt: 'BrainShield home with focus modules and XP level'},
      {src: screen('brainshield-2'), alt: 'BrainShield protection status showing an active shield'},
      {src: screen('brainshield-3'), alt: 'BrainShield pomodoro timer at 25 minutes'},
      {src: screen('brainshield-4'), alt: 'BrainShield calendar of daily progress rings'}
    ],
    ground: '#1b1527',
    light: '#8d6bf2'
  },
  {
    id: 'share-app',
    name: 'Share App',
    title: 'Share App',
    description:
      'Over a million installs. Send APK files directly, back apps up to the SD card, move them between phones, and launch, manage or reinstall them from one small utility.',
    tech: ['React Native', 'TypeScript'],
    link: play('com.appattitude.shareapp'),
    icon: icon('shareapp'),
    shots: [
      {src: screen('shareapp-1'), alt: 'Share App list of installed apps with two selected'},
      {src: screen('shareapp-2'), alt: 'Share App list of saved APK files and their sizes'}
    ],
    ground: '#3d86ff',
    light: '#2f78f5'
  }
]

export default apps
