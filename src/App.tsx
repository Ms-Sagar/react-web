import { useState, useEffect, useCallback, useRef } from 'react';
import { ThemeProvider, useTheme } from './hooks/ThemeContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { DateFilter } from './components/DateFilter';
import { Search } from './components/Search';
import { ToastProvider, useToast } from './components/ToastNotification';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { INITIAL_POSTS } from './data/posts';
import type { BlogComment, BlogPost, DateFilter as DateFilterType } from './types/blog';
import type { Theme } from './types/theme';
import { AboutTab } from './components/AboutTab';
import { ProjectsTab } from './components/ProjectsTab';
import { PostReaderModal } from './components/PostReaderModal';

type TabId = 'about' | 'projects';

// Generate date-based blog posts
const generateDatePosts = (baseDate: string, tag: string, title: string, excerpt: string, content: string): BlogPost => ({
  id: `blog-gen-${Date.now()}-${Math.random().toString(36).substring(7)}`,
  title,
  excerpt,
  content,
  tag,
  readTime: `${Math.floor(Math.random() * 5) + 2} min read`,
  date: baseDate,
});

// Dynamic greeting based on time of day
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

export default function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const { addToast, showSuccess, showError, showInfo } = useToast();
  
  // Blog state with date filtering
  const [blogFilter, setBlogFilter] = useState<DateFilterType>('all');
  const [searchInput, setSearchInput] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // Counter state for dynamic stats
  const [visitorCount, setVisitorCount] = useLocalStorage<number>('site:visitors', 0);
  const [currentHour, setCurrentHour] = useState(new Date().getHours());

  // Animation state
  const [mounted, setMounted] = useState(false);
  const [celebrateMode, setCelebrateMode] = useState(false);

  // Simulated real-time stats
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount((prev) => prev + (Math.random() > 0.7 ? 1 : 0));
    }, 30000); // Add visitor every 30 seconds

    const hourInterval = setInterval(() => {
      setCurrentHour((prev) => (prev + 1) % 24);
    }, 3600000); // Update hour every hour

    return () => {
      clearInterval(interval);
      clearInterval(hourInterval);
    };
  }, [setVisitorCount]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle blog date filtering
  const getFilteredBlogs = useCallback((allPosts: BlogPost[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

    return allPosts.filter((post) => {
      const postDate = new Date(post.date);
      
      // Apply search filter
      const searchQuery = globalSearch.toLowerCase();
      if (searchQuery && !post.title.toLowerCase().includes(searchQuery) && !post.excerpt.toLowerCase().includes(searchQuery)) {
        return false;
      }

      // Apply date filter
      if (blogFilter === 'today' && postDate < today) return false;
      if (blogFilter === 'week' && postDate < weekAgo) return false;
      if (blogFilter === 'month' && postDate < monthAgo) return false;
      if (blogFilter === 'year' && postDate < yearAgo) return false;

      return true;
    });
  }, [blogFilter, globalSearch]);

  // Handle like/save actions with toast notifications
  const handleLike = useCallback((postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    showSuccess(`Post "${postId}" liked!`);
  }, [showSuccess]);

  const handleSave = useCallback((postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    showInfo(`Post "${postId}" saved to bookmarks!`);
  }, [showInfo]);

  // Particle generation for dynamic background
  const generateParticles = useCallback(() => {
    const particleColors = [
      'bg-cyan-500', 'bg-fuchsia-500', 'bg-emerald-500', 'bg-sky-500', 'bg-amber-500'
    ];
    
    const particles: { className: string; left: string; delay: string }[] = [];
    for (let i = 0; i < 12; i++) {
      particles.push({
        className: `particle ${particleColors[i % particleColors.length]} animate-particle-float`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 10}s`,
      });
    }
    return particles;
  }, []);

  // Dynamic counters based on theme and time
  const dynamicStats = [
    { key: 'visitors', base: visitorCount, suffix: ' visitors' },
    { key: 'projects', value: PROJECTS.length, suffix: ' projects' },
    { key: 'time', value: currentHour, suffix: ' hours past' },
  ];

  if (!mounted) {
    return (
      <div className="animate-pulse space-y-8 px-5 py-10">
        <div className="animate-pulse h-20 bg-slate-800/50 rounded-3xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse h-24 bg-slate-800/50 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const allBlogs = [...INITIAL_POSTS, ...getFilteredBlogs(INITIAL_POSTS)];

  return (
    <div className={`mx-auto max-w-6xl space-y-8 px-5 py-10 transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      {/* Top bar with search and date filter */}
      <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-8">
        {/* Dynamic background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {generateParticles().map((p, i) => (
            <div key={i} className={p.className} style={{ left: p.left, animationDelay: p.delay }} />
          ))}
        </div>
        
        {/* Aurora effects */}
        <div
          className="animate-aurora pointer-events-none absolute -top-16 -right-12 size-56 rounded-full bg-fuchsia-500/20 blur-3xl"
        />
        <div
          className="animate-aurora pointer-events-none absolute -bottom-16 left-1/3 size-48 rounded-full bg-cyan-500/15 blur-3xl"
          style={{ animationDelay: '-4s' }}
        />

        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2.5">
            {/* Greeting */}
            <p className="text-sm font-medium animate-fade-in text-cyan-300">{getGreeting()}, {PROFILE.name.split(' ')[0]}! 👋</p>
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-200">
                <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
                {PROFILE.location}
              </span>
              <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-0.5 text-xs font-medium text-violet-200">
                AWS Certified
              </span>
            </div>

            <h1 className="animate-shimmer bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              {celebrateMode ? '🎉 ' : ''}{PROFILE.name}
            </h1>
            <p className="text-sm font-medium text-slate-200 sm:text-base">
              {PROFILE.title} · EchoStar / Dish Network Technologies
            </p>
            
            {/* Dynamic stats */}
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              {dynamicStats.map((stat) => (
                <span key={stat.key} className="pulse-glow rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 transition">
                  <span className={`font-bold animate-counter-pulse text-lg`}>
                    {typeof stat.value === 'number' ? stat.value : stat.value}
                  </span>{stat.suffix}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2.5 text-xs font-semibold flex-wrap">
            <button
              onClick={toggleTheme}
              className={`rounded-xl border px-3.5 py-2 transition ${
                theme === 'dark'
                  ? 'border-rose-400/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                  : 'border-sky-400/30 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
              }`}
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
            <span className="rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-2 text-rose-200">
              ♥ {visitorCount} Visitors
            </span>
            <span className="rounded-xl border border-amber-400/30 bg-amber-500/15 px-3.5 py-2 text-amber-200">
              ★ {PROJECTS.length} Projects
            </span>
          </div>
        </div>
      </header>

      {/* Date filter and search */}
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <DateFilter filter={blogFilter} onChange={setBlogFilter} />
        <Search value={globalSearch} onChange={setGlobalSearch} placeholder="Search posts..." icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        } />
      </div>

      {/* Navigation */}
      <nav
        aria-label="Portfolio sections"
        className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-900/70 p-1.5 backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => setBlogFilter('all')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
            blogFilter === 'all'
              ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/25'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          All Posts
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
            activeTab === 'about'
              ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/25'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          About Me
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('projects')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
            activeTab === 'projects'
              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          Projects &amp; Blogs ({PROJECTS.length})
        </button>
      </nav>

      {/* Date filter for global view */}
      <DateFilter filter={blogFilter} onChange={setBlogFilter} />

      <main>
        {activeTab === 'about' ? (
          <AboutTab
            profile={PROFILE}
            onExploreProjects={() => setActiveTab('projects')}
            theme={theme}
          />
        ) : (
          <ProjectsTab
            projects={PROJECTS}
            likedIds={likedIds}
            savedIds={savedIds}
            commentsByPost={commentsByPost}
            onToggleLike={(id) => toggleInList(setLikedIds, id)}
            onToggleBookmark={(id) => toggleInList(setSavedIds, id)}
            onOpenPost={setSelectedPost}
            theme={theme}
            blogFilter={blogFilter}
          />
        )}
      </main>

      <PostReaderModal
        post={selectedPost}
        comments={selectedPost ? (commentsByPost[selectedPost.id] ?? []) : []}
        onClose={() => setSelectedPost(null)}
        onAddComment={handleAddComment}
        theme={theme}
      />
    </div>
  );
}

// Main App with providers
export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ThemeProvider>
  );
}