export type Demo = 'colors' | 'ripple' | 'time' | 'metadata'

export type Package = {
  /** How the package is named in the sentence. */
  label: string
  npm: string
  repo: string
  runs: string
  description: string
  demo?: Demo
}

const packages: Package[] = [
  {
    label: 'image colours',
    npm: 'react-native-nitro-image-colors',
    repo: 'react-native-nitro-image-colors',
    runs: 'iOS and Android',
    description:
      'Pulls the prominent colours out of an image at native speed. Built with Nitro Modules, with smart caching and full TypeScript types.',
    demo: 'colors'
  },
  {
    label: 'a ripple button',
    npm: 'rn-ripple-button',
    repo: 'RN-Ripple-Button',
    runs: 'iOS and Android',
    description: 'A button with a smooth ripple that starts exactly where you press.',
    demo: 'ripple'
  },
  {
    label: '12 or 24-hour time',
    npm: 'rn-date-format',
    repo: 'rn-date-format',
    runs: 'iOS and Android',
    description:
      'Reads whether the device is set to 12-hour or 24-hour time, so your app can match it.',
    demo: 'time'
  },
  {
    label: 'media metadata',
    npm: 'react-native-nitro-media-metadata',
    repo: 'react-native-nitro-media-metadata',
    runs: 'iOS and Android, bare or Expo',
    description:
      'Reads rich metadata from any image, video or audio file directly on the native side.',
    demo: 'metadata'
  },
  {
    label: 'share intents',
    npm: 'react-native-nitro-share-intent',
    repo: 'react-native-nitro-share-intent',
    runs: 'iOS and Android',
    description:
      'Receives text, links and one or many files shared from any other app. Built with Nitro Modules.'
  },
  {
    label: 'video caching',
    npm: 'react-native-video-cache-turbo',
    repo: 'rn-video-cache',
    runs: 'iOS and Android',
    description:
      'Plays online video and keeps an offline copy as it goes, using React Native Turbo Modules.'
  },
  {
    label: 'tracking permission',
    npm: 'react-native-turbo-tracking-transparency',
    repo: 'react-native-turbo-tracking-transparency',
    runs: 'iOS',
    description:
      'App Tracking Transparency as a Turbo Module, with typed status values and safe fallbacks on other platforms.'
  },
  {
    label: 'location services',
    npm: 'rn-nitro-location-enabler',
    repo: 'react-native-nitro-location-enabler',
    runs: 'iOS and Android',
    description:
      'Checks whether location services are on and, if not, asks the user to turn them on.'
  },
  {
    label: 'camera roll files',
    npm: 'rn-camera-roll-fetcher-ios',
    repo: 'rn-camera-roll-fetcher-ios',
    runs: 'iOS',
    description:
      'Turns ph:// photo library addresses into file:// paths you can upload, share or process.'
  },
  {
    label: 'real file paths',
    npm: 'react-native-actual-path',
    repo: 'react-native-real-path',
    runs: 'Android',
    description: 'Resolves content:// addresses to the real file path on the device.'
  }
]

export default packages
