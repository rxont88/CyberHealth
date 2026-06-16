import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Plus, ChevronDown, ChevronRight, Moon, Sun } from 'lucide-react';
import { navigationData } from '../data/navigation';
import { motion, AnimatePresence } from 'framer-motion';
export function AppLayout({ children }: {children: React.ReactNode;}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const location = useLocation();
  const firstView = useRef(true);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    // Первый заход считает сервер при отдаче страницы. Здесь считаем переходы внутри React SPA.
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    fetch('/api/track-view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: location.pathname }),
      keepalive: true,
    }).catch(() => {});
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle menu">
            
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <Plus className="text-white" size={24} strokeWidth={4} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Cyber Health</h1>
              <p className="text-xs text-slate-500">от Team Late</p>
            </div>
          </Link>

          <button
            onClick={() => setDarkMode((v) => !v)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
            title="Тёмная тема"
            aria-label="Toggle theme">
            {darkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-72 bg-white border-r border-slate-200 h-[calc(100vh-73px)] sticky top-[73px] overflow-y-auto">
          <Navigation currentPath={location.pathname} />
        </aside>

        {/* Sidebar - Mobile */}
        <AnimatePresence>
          {sidebarOpen &&
          <>
              <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              className="fixed inset-0 bg-black/20 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)} />
            
              <motion.aside
              initial={{
                x: -280
              }}
              animate={{
                x: 0
              }}
              exit={{
                x: -280
              }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 200
              }}
              className="fixed left-0 top-[73px] bottom-0 w-72 bg-white border-r border-slate-200 z-50 overflow-y-auto lg:hidden">
              
                <Navigation
                currentPath={location.pathname}
                onNavigate={() => setSidebarOpen(false)} />
              
              </motion.aside>
            </>
          }
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-73px)]">{children}</main>
      </div>
    </div>);

}
function Navigation({
  currentPath,
  onNavigate



}: {currentPath: string;onNavigate?: () => void;}) {
  const [expandedBlocks, setExpandedBlocks] = useState<string[]>(
    navigationData.map((block) => block.id)
  );
  const toggleBlock = (blockId: string) => {
    setExpandedBlocks((prev) =>
    prev.includes(blockId) ?
    prev.filter((id) => id !== blockId) :
    [...prev, blockId]
    );
  };
  return (
    <nav className="p-4 space-y-2">
      {navigationData.map((block) => {
        const isExpanded = expandedBlocks.includes(block.id);
        const hasActivePage = block.pages.some(
          (page) => page.path === currentPath
        );
        return (
          <div key={block.id}>
            <button
              onClick={() => toggleBlock(block.id)}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              
              <span>{block.title}</span>
              {isExpanded ?
              <ChevronDown size={16} /> :

              <ChevronRight size={16} />
              }
            </button>

            <AnimatePresence initial={false}>
              {isExpanded &&
              <motion.div
                initial={{
                  height: 0,
                  opacity: 0
                }}
                animate={{
                  height: 'auto',
                  opacity: 1
                }}
                exit={{
                  height: 0,
                  opacity: 0
                }}
                transition={{
                  duration: 0.2
                }}
                className="overflow-hidden">
                
                  <div className="mt-1 space-y-1 pl-3">
                    {block.pages.map((page) => {
                    const isActive = page.path === currentPath;
                    return (
                      <Link
                        key={page.id}
                        to={page.path}
                        onClick={onNavigate}
                        className={`block px-3 py-2 text-sm rounded-lg transition-colors ${isActive ? 'bg-emerald-50 text-emerald-600 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>
                        
                          {page.title}
                        </Link>);

                  })}
                  </div>
                </motion.div>
              }
            </AnimatePresence>
          </div>);

      })}
    </nav>);

}