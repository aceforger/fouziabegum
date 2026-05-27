import { contactInfo, authorInfo, book } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="w-16 h-16 mx-auto mb-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl animate-sun-pulse">
          <span className="text-3xl">☀️</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-gray-900 mb-6">
          Get the Book
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-md mx-auto">
          Contact {authorInfo.firstName} to order your copy of "{book.title}"
        </p>

        <div className="bg-white rounded-2xl p-10 inline-block shadow-xl border border-amber-100">
          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-amber-400/20 text-lg rounded-full"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            {contactInfo.email}
          </a>
        </div>
      </div>
    </section>
  )
}