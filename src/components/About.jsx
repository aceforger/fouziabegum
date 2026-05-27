import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background sun rays */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100 rounded-full opacity-20 blur-3xl"></div>

      {/* Solar grid pattern */}
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'linear-gradient(90deg, #D97706 1px, transparent 1px), linear-gradient(0deg, #D97706 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>☀️</span> Meet the Author
          </div>
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 mb-4">
            {authorInfo.name}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Scientist, educator, and passionate advocate for renewable energy
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Left Column - Profile & Stats */}
          <div className="space-y-8">
            {/* Profile Image */}
            <div className="relative max-w-[280px] mx-auto group">
              <div className="absolute -inset-3 bg-gradient-to-br from-amber-300/40 to-orange-400/40 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 rounded-full overflow-hidden border-4 border-amber-200 shadow-xl relative">
                <img
                  src="/images/profile.jpg"
                  alt={authorInfo.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.classList.add('flex', 'items-center', 'justify-center')
                    e.target.parentElement.innerHTML = `
                      <div class="text-center p-8">
                        <div class="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-sun-pulse">
                          <span class="text-3xl text-white font-bold">FB</span>
                        </div>
                        <p class="text-gray-900 font-outfit font-bold text-lg">${authorInfo.name}</p>
                        <p class="text-amber-600 text-sm mt-1">Author Photo</p>
                      </div>
                    `
                  }}
                />
              </div>
              
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto">
              <div className="bg-amber-50 rounded-xl p-3 text-center border border-amber-100">
                <div className="text-2xl mb-1">🕮</div>
                <p className="text-xs text-gray-600 font-medium">Author</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-3 text-center border border-orange-100">
                <div className="text-2xl mb-1">🔬</div>
                <p className="text-xs text-gray-600 font-medium">Researcher</p>
              </div>
              <div className="bg-green-50 rounded-xl p-3 text-center border border-green-100">
                <div className="text-2xl mb-1">♻️</div>
                <p className="text-xs text-gray-600 font-medium">Green Energy</p>
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-8">
            {/* Bio */}
            <div className="relative">
              <div className="absolute -left-3 top-0 text-5xl text-amber-200 font-serif">"</div>
              <p className="text-gray-600 text-lg leading-relaxed pl-6">
                {authorInfo.bio}
              </p>
            </div>

            {/* Philosophy Card */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-amber-200 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-white text-lg">☀️</span>
                </div>
                <div>
                  <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-2">Life Philosophy</p>
                  <p className="text-gray-700 italic leading-relaxed">
                    "{authorInfo.philosophy}"
                  </p>
                </div>
              </div>
            </div>

            {/* Roles */}
            <div className="flex flex-wrap gap-3">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-5 py-2.5 bg-white text-amber-700 text-sm font-medium border-2 border-amber-200 rounded-full shadow-sm hover:border-amber-400 hover:shadow-md transition-all cursor-default flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                  {role}
                </span>
              ))}
            </div>

            {/* Education/Background Highlight */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Background</p>
              <p className="text-gray-700 leading-relaxed text-sm">
                Science graduate with a profound interest in writing. Career began with science teaching, then transitioned to meaningful research in Green Energy. A reader, thinker, and nature-loving woman who dreams of a non-chaotic world livable for everyone.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`mailto:${authorInfo.email}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-amber-400/20 rounded-full"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Get in Touch
              </a>
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-amber-600 font-semibold hover:bg-amber-50 transition-all border-2 border-amber-200 hover:border-amber-400 rounded-full"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
                View the Book
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}