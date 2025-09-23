export type Package = {
  id: number
  title: string
  description: string
  tags: string[]
  npmLink: string
  githubLink: string
  installCommand: string
  type: string
}

export default [
  {
    id: 1,
    title: 'RN Video Cache',
    description: `🚀 Turbo-powered Video Caching for React Native. Seamless online video playback with offline caching using React Native's modern Turbo Modules.`,
    tags: ['React Native', 'Turbo Modules', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/rn-video-cache',
    githubLink: 'https://github.com/SolankiYogesh/rn-video-cache',
    installCommand: 'npm install rn-video-cache',
    type: 'Open Source Package'
  },
  {
    id: 2,
    title: 'RN Camera Roll Fetcher',
    description: `A lightweight React Native TurboModule that converts iOS ph:// asset URIs (from the Photos framework) into usable local file URIs (file://). Solves the common problem where iOS photo/video URIs are abstract and unusable for uploads, sharing, or processing.`,
    tags: ['React Native', 'Turbo Modules', 'TypeScript', 'iOS'],
    npmLink: 'https://www.npmjs.com/package/rn-camera-roll-fetcher-ios',
    githubLink: 'https://github.com/SolankiYogesh/rn-camera-roll-fetcher-ios',
    installCommand: 'npm install rn-camera-roll-fetcher-ios',
    type: 'Open Source Package'
  },
  {
    id: 3,
    title: 'RN Turbo Location Enabler',
    description: `A lightweight library to check and manage the device's location services in React Native! Perfect for apps that rely on geolocation. Quickly detect whether device location services are enabled, and if not, prompt the user to enable them.`,
    tags: ['React Native', 'Turbo Modules', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/rn-turbo-location-enabler',
    githubLink: 'https://github.com/SolankiYogesh/rn-turbo-location-enabler',
    installCommand: 'npm install rn-turbo-location-enabler',
    type: 'Open Source Package'
  },
  {
    id: 4,
    title: 'React Native Real Path',
    description: `A utility package to resolve real file paths from content:// URIs on Android in React Native. Designed to help developers convert content:// URIs, commonly used by Android content providers, into actual file system paths.`,
    tags: ['React Native', 'Android', 'TypeScript', 'Utility'],
    npmLink: 'https://www.npmjs.com/package/react-native-real-path',
    githubLink: 'https://github.com/SolankiYogesh/react-native-real-path',
    installCommand: 'npm install react-native-real-path',
    type: 'Open Source Package'
  },
  {
    id: 5,
    title: 'RN Ripple Button',
    description: `A beautiful ripple button press effect component for React Native. Provides smooth, visually appealing ripple animations for buttons that enhance user interaction and experience.`,
    tags: ['React Native', 'UI Component', 'TypeScript', 'Animation'],
    npmLink: 'https://www.npmjs.com/package/rn-ripple-button',
    githubLink: 'https://github.com/SolankiYogesh/RN-Ripple-Button',
    installCommand: 'npm install rn-ripple-button',
    type: 'Open Source Package'
  },
  {
    id: 6,
    title: 'RN Date Format',
    description: `A React Native package to get device settings for time format. Helps developers retrieve and use the device's preferred time format (12-hour or 24-hour) in their applications.`,
    tags: ['React Native', 'Utility', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/rn-date-format',
    githubLink: 'https://github.com/SolankiYogesh/rn-date-format',
    installCommand: 'npm install rn-date-format',
    type: 'Open Source Package'
  }
]
