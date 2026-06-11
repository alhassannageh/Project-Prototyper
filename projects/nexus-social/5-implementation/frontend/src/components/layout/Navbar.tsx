'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { NotificationPanel } from '../notifications/NotificationPanel';
import { clsx } from 'clsx';

export function Navbar() {
  const pathname = usePathname();
  const { user, clearAuth } = useAuthStore();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const { data: unreadData } = useQuery({
    queryKey: ['notif-count'],
    queryFn: () => api.get('/notifications/unread-count').then(r => r.data.data.count),
    refetchInterval: 30_000,
  });

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifs(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navLinks = [
    { href: '/feed', icon: '🏠', label: 'Home' },
    { href: '/messages', icon: '💬', label: 'Messages' },
    { href: '/people', icon: '👥', label: 'People' },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white border-b border-gray-200 shadow-sm h-14 flex items-center">
      <div className="w-full max-w-6xl mx-auto px-4 flex items-center justify-between gap-4">
        {/* Logo + Search */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link href="/feed" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-lg">N</div>
          </Link>
          <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-3 py-2 gap-2">
            <span className="text-gray-400 text-sm">🔍</span>
            <input className="bg-transparent outline-none text-sm w-40 text-gray-700 placeholder-gray-400" placeholder="Search Nexus Social" />
          </div>
        </div>

        {/* Nav Icons */}
        <div className="flex items-center gap-1">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className={clsx('w-12 h-10 flex items-center justify-center rounded-xl text-xl border-b-2 transition', pathname.startsWith(link.href) ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:bg-gray-100')}>
              {link.icon}
            </Link>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button onClick={() => setShowNotifs(v => !v)} className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center relative transition">
              🔔
              {!!unreadData && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-1 min-w-[18px] text-center">{unreadData}</span>}
            </button>
            {showNotifs && (
              <div className="absolute right-0 top-11 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50">
                <NotificationPanel onClose={() => setShowNotifs(false)} />
              </div>
            )}
          </div>

          {/* Profile menu */}
          <div className="relative">
            <button onClick={() => setShowMenu(v => !v)} className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-teal-400 flex items-center justify-center text-white font-bold text-sm">
              {user?.displayName?.[0]?.toUpperCase()}
            </button>
            {showMenu && (
              <div className="absolute right-0 top-11 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                <Link href={`/profile/${user?.username}`} className="block px-4 py-2 text-sm hover:bg-gray-50 font-medium">{user?.displayName}</Link>
                <Link href="/settings" className="block px-4 py-2 text-sm hover:bg-gray-50 text-gray-600">⚙️ Settings</Link>
                <hr className="my-1" />
                <button onClick={() => { clearAuth(); window.location.href = '/'; }} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-red-600">Log Out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
