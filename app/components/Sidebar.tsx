'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { 
  Menu, 
  X, 
  FileText, 
  List, 
  Map, 
  Shield, 
  AlertTriangle, 
  BookOpen, 
  BarChart3,
  Home
} from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/submit', label: 'Submit', icon: FileText },
    { href: '/cases', label: 'Cases', icon: List },
    { href: '/map', label: 'Map', icon: Map },
    { href: '/authority', label: 'Authority', icon: Shield },
    { href: '/escalation', label: 'Escalation', icon: AlertTriangle },
    { href: '/neglect-ledger', label: 'Ledger', icon: BookOpen },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile header */}
      <header className="mobile-header">
        <button 
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link href="/" className="mobile-logo">
          CIVIC ARBITER
        </Link>
      </header>

      {/* Sidebar overlay for mobile */}
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <Link href="/" className="sidebar-logo" onClick={() => setIsOpen(false)}>
            CIVIC ARBITER
          </Link>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${isActive(item.href) ? 'sidebar-link-active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-text">
            Automated Civic Issue Management
          </div>
        </div>
      </aside>
    </>
  );
}
