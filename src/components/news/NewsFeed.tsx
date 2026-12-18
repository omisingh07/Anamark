import React, { useEffect, useState } from 'react';
import type { NewsArticle, NewsFilter } from '../../types/news';
import { newsProvider } from '../../services/newsProviders';
import { NewsCard } from './NewsCard';
import { Search, SlidersHorizontal } from 'lucide-react';

interface NewsFeedProps {
  filter: NewsFilter;
  onFilterChange: (f: Partial<NewsFilter>) => void;
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ filter, onFilterChange }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    newsProvider.getNews(undefined, 30).then(data => {
      setArticles(data);
      setLoading(false);
    });
  }, []);

  const filtered = articles.filter(a => {
    if (filter.search) {
      const q = filter.search.toLowerCase();
      if (!a.headline.toLowerCase().includes(q) &&
          !a.summary.toLowerCase().includes(q) &&
          !a.source.toLowerCase().includes(q) &&
          !a.tags.some(t => t.toLowerCase().includes(q))) return false;
    }
    if (filter.category !== 'ALL' && a.category !== filter.category) return false;
    if (filter.impact !== 'ALL' && a.impactLevel !== filter.impact) return false;
    if (filter.sentiment !== 'ALL' && a.sentiment !== filter.sentiment) return false;
    return true;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Search + Filter Bar */}
      <div className="p-4 border-b border-white/8 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            value={filter.search}
            onChange={e => onFilterChange({ search: e.target.value })}
            placeholder="Search news, assets or events..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#070A10] border border-white/10 text-slate-200 text-xs placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />

          {/* Impact Filter */}
          <select
            value={filter.impact}
            onChange={e => onFilterChange({ impact: e.target.value as any })}
            className="py-1 px-2.5 rounded-lg bg-[#0C111C] border border-white/10 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/50"
          >
            <option value="ALL">All Impact</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>

          {/* Sentiment Filter */}
          <select
            value={filter.sentiment}
            onChange={e => onFilterChange({ sentiment: e.target.value as any })}
            className="py-1 px-2.5 rounded-lg bg-[#0C111C] border border-white/10 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/50"
          >
            <option value="ALL">All Sentiment</option>
            <option value="BULLISH">Bullish</option>
            <option value="BEARISH">Bearish</option>
            <option value="NEUTRAL">Neutral</option>
            <option value="MIXED">Mixed</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="px-4 py-2 border-b border-white/5">
        <span className="text-[10px] text-slate-600 font-mono">
          {loading ? 'Loading...' : `${filtered.length} events`}
        </span>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-white/3 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-600 text-sm">
            No events match your filters.
          </div>
        ) : (
          filtered.map(article => (
            <NewsCard key={article.id} article={article} />
          ))
        )}
      </div>
    </div>
  );
};
