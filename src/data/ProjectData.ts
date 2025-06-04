export default [
  {
    id: 1,
    title: 'Shortly',
    description:
      'A comprehensive, modern URL shortener featuring user accounts, link management, and an analytics dashboard.',
    tags: ['Go', 'PostgreSQL'],
    githubLink: 'https://github.com/SolankiYogesh/Shortly',
    liveLink: 'https://shortly-go.vercel.app/',
    type: 'Backend',
    thumbnail: new URL('../assets/Images/gnvt0.png', import.meta.url).href,
    carouselImages: [
      new URL('../assets/Images/gnvt1.png', import.meta.url).href,
      new URL('../assets/Images/gnvt2.png', import.meta.url).href,
      new URL('../assets/Images/gnvt3.png', import.meta.url).href
    ],
    carouselConfig: {
      interval: 2000,
      infinite: true
    }
  }
]
