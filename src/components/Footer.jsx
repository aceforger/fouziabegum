import { authorInfo, navLinks } from '../data'

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Launch Portal */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-outfit font-bold mb-1">Ready to Publish?</h3>
              <p className="text-gray-400 text-sm">Access the go-live portal for your book</p>
            </div>
            <a
              href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-gray-900 font-bold text-sm hover:from-yellow-300 hover:via-yellow-200 hover:to-yellow-400 transition-all shadow-lg overflow-hidden rounded-full"
            >
              <span className="relative z-10 flex items-center gap-2">
                🚀 Launch & Go-Live Portal
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">☀️</span>
              </div>
              <p className="text-lg font-outfit font-bold">{authorInfo.name}</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Green Energy researcher and author making solar energy accessible to everyone.
            </p>
          </div>

          <div>
            <h4 className="font-outfit font-bold text-sm mb-4 text-gray-300">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-gray-400 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-outfit font-bold text-sm mb-4 text-gray-300">Contact</h4>
            <a
              href={`mailto:${authorInfo.email}`}
              className="text-gray-400 hover:text-amber-400 transition-colors text-sm"
            >
              {authorInfo.email}
            </a>
            <p className="text-gray-500 text-xs mt-4 italic">
              "Sun shines for everyone" ☀️
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} {authorInfo.name}
          </p>
        </div>
      </div>
    </footer>
  )
}