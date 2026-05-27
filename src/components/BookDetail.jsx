import { book } from '../data'

export default function BookDetail() {
  return (
    <section id="book" className="py-24 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 text-sm tracking-wider uppercase font-semibold">The Book</span>
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 mt-4 mb-4">
            {book.title}
          </h2>
          <p className="text-amber-500 text-lg font-medium italic">{book.subtitle}</p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100">
              <div className="aspect-[3/4] bg-amber-50">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-contain p-2"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-br', 'from-amber-50', 'to-orange-50')
                    e.target.parentElement.innerHTML = `
                      <div class="text-center p-12">
                        <div class="text-8xl mb-6">☀️</div>
                        <p class="text-2xl font-outfit font-bold text-gray-900">${book.title}</p>
                      </div>
                    `
                  }}
                />
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1.5 bg-amber-50 text-amber-700 text-sm font-medium rounded-full border border-amber-200">☀️ Solar Energy</span>
              <span className="px-3 py-1.5 bg-orange-50 text-orange-700 text-sm font-medium rounded-full border border-orange-200">📚 Educational</span>
              <span className="px-3 py-1.5 bg-green-50 text-green-700 text-sm font-medium rounded-full border border-green-200">🌿 Green Energy</span>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              {book.description}
            </p>

            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
              <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3">💡 Technical Insight</p>
              <p className="text-gray-700 leading-relaxed text-sm">
                {book.technical}
              </p>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <p className="text-gray-700 italic leading-relaxed">
                "{book.message}"
              </p>
            </div>

            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-amber-400/20 rounded-full"
            >
              Order This Book
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}