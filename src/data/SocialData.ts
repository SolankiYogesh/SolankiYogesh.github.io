export type Social = {
  name: string
  icon: 'github' | 'linkedin' | 'mail' | 'instagram'
  url: string
  color: string
  handle: string
}

export default [
  {
    name: 'GitHub',
    icon: 'github',
    url: 'https://github.com/SolankiYogesh',
    color: '#f2f2f5',
    handle: '@SolankiYogesh'
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    url: 'https://www.linkedin.com/in/solanki-yogesh-06104a209/',
    color: '#0A66C2',
    handle: 'solanki-yogesh'
  },
  {
    name: 'Email',
    icon: 'mail',
    url: 'mailto:solankiyogesh3500@gmail.com',
    color: '#D14836',
    handle: 'solankiyogesh3500'
  },
  {
    name: 'Instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/ll__yogesh_6098_ll',
    color: '#E1306C',
    handle: 'll__yogesh_6098_ll'
  }
] satisfies Social[]
