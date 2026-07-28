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
    title: 'RN Video Cache Turbo',
    description: `🚀 Turbo-powered Video Caching for React Native. Seamless online video playback with offline caching using React Native's modern Turbo Modules.`,
    tags: ['React Native', 'Turbo Modules', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/react-native-video-cache-turbo',
    githubLink: 'https://github.com/SolankiYogesh/rn-video-cache',
    installCommand: 'npm install react-native-video-cache-turbo',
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
    title: 'RN Nitro Location Enabler',
    description: `A lightweight library to check and manage the device's location services in React Native! Perfect for apps that rely on geolocation. Quickly detect whether device location services are enabled, and if not, prompt the user to enable them.`,
    tags: ['React Native', 'Nitro Modules', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/rn-nitro-location-enabler',
    githubLink: 'https://github.com/SolankiYogesh/react-native-nitro-location-enabler',
    installCommand: 'npm install rn-nitro-location-enabler',
    type: 'Open Source Package'
  },
  {
    id: 4,
    title: 'React Native Actual Path',
    description: `A utility package to resolve real file paths from content:// URIs on Android in React Native. Designed to help developers convert content:// URIs, commonly used by Android content providers, into actual file system paths.`,
    tags: ['React Native', 'Android', 'TypeScript', 'Utility'],
    npmLink: 'https://www.npmjs.com/package/react-native-actual-path',
    githubLink: 'https://github.com/SolankiYogesh/react-native-real-path',
    installCommand: 'npm install react-native-actual-path',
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
  },
  {
    id: 7,
    title: 'RN Nitro Share Intent',
    description: `A powerful React Native library for handling native share intents on iOS and Android. Built with Nitro Modules for optimal performance — handle text, URL, single-file and multi-file shares coming from any other app.`,
    tags: ['React Native', 'Nitro Modules', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/react-native-nitro-share-intent',
    githubLink: 'https://github.com/SolankiYogesh/react-native-nitro-share-intent',
    installCommand: 'npm install react-native-nitro-share-intent',
    type: 'Open Source Package'
  },
  {
    id: 8,
    title: 'RN Nitro Media Metadata',
    description: `Retrieve rich metadata from any media file — image, video or audio — directly on the native side. Built with Nitro Modules and works with both bare React Native and Expo.`,
    tags: ['React Native', 'Nitro Modules', 'Expo', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/react-native-nitro-media-metadata',
    githubLink: 'https://github.com/SolankiYogesh/react-native-nitro-media-metadata',
    installCommand: 'npm install react-native-nitro-media-metadata',
    type: 'Open Source Package'
  },
  {
    id: 9,
    title: 'RN Nitro Image Colors',
    description: `High-performance library for extracting prominent colors from images. Built with Nitro Modules for native-speed color analysis on iOS and Android, with smart caching and full TypeScript support.`,
    tags: ['React Native', 'Nitro Modules', 'TypeScript', 'iOS', 'Android'],
    npmLink: 'https://www.npmjs.com/package/react-native-nitro-image-colors',
    githubLink: 'https://github.com/SolankiYogesh/react-native-nitro-image-colors',
    installCommand: 'npm install react-native-nitro-image-colors',
    type: 'Open Source Package'
  },
  {
    id: 10,
    title: 'RN Turbo Tracking Transparency',
    description: `A high-performance Turbo Module for iOS App Tracking Transparency (ATT). Built on the New Architecture (JSI) for near-instant native calls, with type-safe status enums and graceful fallbacks on non-iOS platforms.`,
    tags: ['React Native', 'Turbo Modules', 'TypeScript', 'iOS', 'Privacy'],
    npmLink: 'https://www.npmjs.com/package/react-native-turbo-tracking-transparency',
    githubLink: 'https://github.com/SolankiYogesh/react-native-turbo-tracking-transparency',
    installCommand: 'npm install react-native-turbo-tracking-transparency',
    type: 'Open Source Package'
  }
]
