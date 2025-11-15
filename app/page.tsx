import Link from 'next/link'
import { Home, Users } from 'lucide-react'

export default function Page() {
  const menuItems = [
    {
      id: 1,
      name: 'Bani Abdurrozaq',
      description: 'Lihat informasi silsilah dan data keluarga.',
      href: 'https://agus.dulur.my.id/baniabdurrozaq/',
      icon: Home,
    },
    {
      id: 2,
      name: 'Bani Sutarno',
      description: 'Akses ke direktori keluarga dan kegiatan.',
      href: 'https://agus.dulur.my.id/banisutarno/', // Updated URL from bsutarno to banisutarno
      icon: Users,
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
            Menu Utama Keluarga Besar
          </h1>
          <p className="text-lg text-slate-400">
            Pilih subdirektori keluarga yang ingin Anda akses.
          </p>
        </header>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            return (
              <a
                key={item.id}
                href={item.href}
                className="group block p-6 bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] border border-slate-700 hover:border-orange-500"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 p-3 bg-orange-500/10 rounded-lg">
                    <IconComponent className="w-6 h-6 text-orange-400 group-hover:text-orange-300 transition-colors" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-white group-hover:text-orange-300 transition-colors mb-1">
                      {item.name}
                    </h2>
                    <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                      {item.description}
                    </p>
                  </div>

                  {/* Arrow indicator */}
                  <div className="flex-shrink-0 text-slate-600 group-hover:text-orange-400 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            )
          })}
        </div>

        {/* Footer */}
        <footer className="text-center pt-8 text-slate-500 text-sm border-t border-slate-700">
          <p>&copy; 2025 dulur.my.id. Semua Hak Cipta Dilindungi.</p>
        </footer>
      </div>
    </main>
  )
}
