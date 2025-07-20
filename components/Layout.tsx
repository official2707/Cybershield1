'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: 'ri-dashboard-line' },
    { name: 'Upload', href: '/upload', icon: 'ri-upload-cloud-line' },
    { name: 'Scanner', href: '/scanner', icon: 'ri-search-eye-line' },
    { name: 'Antivirus', href: '/antivirus', icon: 'ri-shield-check-line' },
    { name: 'About', href: '/about', icon: 'ri-information-line' },
    { name: 'Contact', href: '/contact', icon: 'ri-mail-line' },
  ];

  return (
    <div className="min-h-screen bg-black text-cyan-400" style={{ fontFamily: 'Orbitron, monospace' }}>
      {/* Top Navigation */}
      <nav className="bg-black/90 backdrop-blur-sm border-b border-cyan-400/30 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-cyan-400 animate-pulse">
                CYBER<span className="text-pink-500">SHIELD</span>
              </div>
            </div>
            <div className="flex space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/20 whitespace-nowrap cursor-pointer ${
                    pathname === item.href 
                      ? 'bg-cyan-400/20 text-cyan-300 shadow-lg shadow-cyan-400/30' 
                      : 'text-cyan-400/80 hover:text-cyan-300'
                  }`}
                >
                  <i className={`${item.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-cyan-400/30 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-cyan-400/60">
            © 2024 CyberShield DDoS Detection System - Powered by AI & Machine Learning
          </p>
        </div>
      </footer>
    </div>
  );
}