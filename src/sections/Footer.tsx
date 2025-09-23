const Footer = () => {
  const copyright = `© ${new Date().getFullYear()} Yogesh Solanki. All rights reserved.`
  const tagline = 'Designed and built with ❤️'
  return (
    <footer className="py-8 px-4 border-t border-slate-700">
      <div className="container mx-auto text-center">
        <p className="text-slate-300 text-sm">{copyright}</p>
        <p className="text-slate-400 text-xs mt-2">{tagline}</p>
      </div>
    </footer>
  )
}

export default Footer
