import getExperience from '../helpers/getExperience'
export default {
  title: 'About',
  subtitle: 'Me',
  bio: [
    `Hi, I’m Yogesh Solanki, a passionate Mobile App Developer based in Junagadh. Over the past ${getExperience()}+ years, I’ve been dedicated to building responsive, user-friendly applications using React, React Native, and TypeScript, blending creativity with robust technology.`,
    'I enjoy leading development teams and collaborating with international clients to deliver high-quality, scalable solutions that drive engagement and meet real-world needs. My curiosity fuels continuous learning — from exploring native mobile technologies like Java and Kotlin to integrating AI-powered features in apps.',
    'I spend time mentoring junior developers, researching emerging digital trends, and refining my skills to create meaningful digital experiences.'
  ],
  details: [
    {label: 'Location', value: 'Based in Rajkot'},
    {label: 'Experience', value: `${getExperience()}+ Years Experience`}
  ],
  qualities: [
    {
      icon: 'Rocket',
      title: 'Problem Solver',
      description:
        'I approach complex challenges with analytical thinking and break them down into manageable solutions.',
      gradient: 'from-emerald-500 to-blue-500'
    },
    {
      icon: 'Code',
      title: 'Clean Code Advocate',
      description:
        'I value maintainable, well-structured code that follows best practices and industry standards.',
      gradient: 'from-blue-500 to-violet-500'
    },
    {
      icon: 'Lightbulb',
      title: 'Innovative Thinker',
      description:
        'I constantly explore new technologies and approaches to solve problems more efficiently.',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      icon: 'BarChart3',
      title: 'User-Focused',
      description:
        'I prioritize creating intuitive, accessible experiences that meet real user needs.',
      gradient: 'from-indigo-500 to-cyan-500'
    }
  ]
}
