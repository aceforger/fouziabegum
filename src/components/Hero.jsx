import { authorInfo, book } from '../data'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-b from-amber-50 via-white to-orange-50 relative overflow-hidden">
      {/* Sun rays */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 animate-sun-rays"
        style={{
          background: 'conic-gradient(from 0deg, #F59E0B 0deg, transparent 30deg, #F59E0B 60deg, transparent 90deg, #F59E0B 120deg, transparent 150deg, #F59E0B 180deg, transparent 210deg, #F59E0B 240deg, transparent 270deg, #F59E0B 300deg, transparent 330deg, #F59E0B 360deg)',
          transformOrigin: 'top right'
        }}>
      </div>

      {/* Big sun */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full opacity-20 blur-3xl animate-sun-pulse"></div>
      <div className="absolute bottom-20 left-10 w-60 h-60 bg-amber-200 rounded-full opacity-15 blur-3xl"></div>

      {/* Solar panel grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(90deg, #D97706 1px, transparent 1px), linear-gradient(0deg, #D97706 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Author Introduction */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full mb-8 text-sm font-semibold">
              <span>☀️</span> Green Energy Author
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-bold text-gray-900 mb-6 leading-tight">
              {authorInfo.name}
            </h1>

            <div className="w-24 h-1.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mb-8 mx-auto md:mx-0"></div>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
              Science teacher turned Green Energy researcher, passionate about making solar energy understandable to everyone.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 justify-center md:justify-start">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-4 py-2 bg-white text-amber-700 text-sm font-medium border border-amber-200 rounded-full shadow-sm">
                  {role}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#about"
                onClick={(e) => handleScroll(e, '#about')}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-amber-400/20 rounded-full text-center"
              >
                About the Author
              </a>
              <a
                href="#book"
                onClick={(e) => handleScroll(e, '#book')}
                className="px-8 py-4 bg-white text-amber-600 font-semibold hover:bg-amber-50 transition-all border-2 border-amber-200 hover:border-amber-400 rounded-full text-center"
              >
                The Book
              </a>
            </div>
          </div>

          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            <div className="relative animate-float">
              <div className="absolute -inset-4 bg-gradient-to-br from-amber-300/30 to-orange-400/30 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white shadow-2xl rounded-2xl overflow-hidden border border-amber-100">
                <div className="aspect-[3/4] bg-amber-50">
                  <img
                    src="/images/solar.jpg"
                    alt={book.title}
                    className="w-full h-full object-contain p-2"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-br', 'from-amber-50', 'to-orange-50')
                      e.target.parentElement.innerHTML = `
                        <div class="text-center p-12">
                          <div class="text-8xl mb-6">☀️</div>
                          <p class="text-2xl font-outfit font-bold text-gray-900">${book.title}</p>
                          <p class="text-amber-600 text-sm mt-3">Cover coming soon</p>
                        </div>
                      `
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Floating sun icon */}
            <div className="absolute -top-5 -right-5 w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl animate-sun-pulse">
              <span className="text-2xl">☀️</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}