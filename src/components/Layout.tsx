import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Church, Menu } from 'lucide-react';
import { Toaster } from './ui/sonner';

export function Layout() {
  const { user, userData, signInWithGoogle, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-900">
      <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2">
            <Church className="h-6 w-6 text-stone-800" />
            <span className="text-lg font-semibold tracking-tight text-stone-900 font-serif">Grace Fellowship</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Home</Link>
            <Link to="/sermons" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Sermons</Link>
            <Link to="/events" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Events</Link>
            {userData?.role === 'admin' && (
              <Link to="/admin" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">Admin</Link>
            )}
            
            {user ? (
              <div className="flex items-center gap-4 ml-4 border-l border-stone-200 pl-4">
                <span className="text-sm text-stone-500">{user.displayName}</span>
                <Button variant="outline" size="sm" onClick={logout}>Sign Out</Button>
              </div>
            ) : (
              <Button size="sm" onClick={signInWithGoogle} className="ml-4">Sign In</Button>
            )}
          </nav>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-6 w-6 text-stone-600" />
          </button>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-4">
            <Link to="/" className="block text-sm font-medium text-stone-600" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/sermons" className="block text-sm font-medium text-stone-600" onClick={() => setIsMenuOpen(false)}>Sermons</Link>
            <Link to="/events" className="block text-sm font-medium text-stone-600" onClick={() => setIsMenuOpen(false)}>Events</Link>
            {userData?.role === 'admin' && (
              <Link to="/admin" className="block text-sm font-medium text-stone-600" onClick={() => setIsMenuOpen(false)}>Admin</Link>
            )}
            <div className="pt-4 border-t border-stone-200">
              {user ? (
                <Button variant="outline" className="w-full" onClick={() => { logout(); setIsMenuOpen(false); }}>Sign Out</Button>
              ) : (
                <Button className="w-full" onClick={() => { signInWithGoogle(); setIsMenuOpen(false); }}>Sign In</Button>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-stone-200 bg-white py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Church className="h-8 w-8 text-stone-400 mx-auto mb-4" />
          <p className="text-stone-500 font-serif mb-2">Grace Fellowship Church</p>
          <p className="text-sm text-stone-400">123 Faith Avenue, Cityville, ST 12345</p>
          <div className="mt-8 text-xs text-stone-400">
            &copy; {new Date().getFullYear()} Grace Fellowship. All rights reserved.
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
