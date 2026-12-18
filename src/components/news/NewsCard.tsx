import React, { useState } from 'react';
import type { NewsArticle } from '../../types/news';
import {
  formatTimeAgo,
  getImpactColor,
  getSentimentColor,
  getSentimentIcon,
  renderSourceStars,
  getImpactDot
} from '../../services/newsProviders';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
  compact?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, compact = false }) => {
  const [expanded, setExpanded] = useState(false);

  const impactColors = getImpactColor(article.impactLevel);
  const dotColor = getImpactDot(article.impactLevel);

  return (
    <div className="bg-[#0C111C] border border-white/8 rounded-xl overflow-hidden hover:border-white/15 transition-all duration-200 group">
      {/* Card Header */}
      <div className="p-4">
        {/* Top Meta Row */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Impact Badge */}
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide border flex items-center gap-1 ${impactColors}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${dotColor} animate-pulse`}></span>
              {article.impactLevel}
            </span>

            {/* Category Badge */}
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide bg-white/5 border border-white/10 text-slate-400">
              {article.category.replace('_', ' ')}
            </span>

            {/* Verification */}
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
              article.verification === 'VERIFIED'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            }`}>
              {article.verification === 'VERIFIED' ? '✓ VERIFIED' : '? UNCONFIRMED'}
            </span>

            {/* Demo Badge */}
            {article.isDemo && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-500/10 border border-purple-500/20 text-purple-400">
                DEMO
              </span>
            )}
          </div>

          <span className="text-[10px] text-slate-500 font-mono shrink-0">
            {formatTimeAgo(article.publishedAt)}
          </span>
        </div>

        {/* Headline */}
        <h3 className="text-sm font-bold text-white leading-snug mb-2 group-hover:text-emerald-300 transition-colors">
          {article.headline}
        </h3>

        {/* Source + Stars */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-mono text-amber-400 tracking-wide">
            {renderSourceStars(article.sourceQuality)}
          </span>
          <span className="text-[10px] text-slate-500">
            {article.source}
          </span>
        </div>

        {/* Summary */}
        <p className="text-xs text-slate-400 leading-relaxed mb-3">
          {article.summary}
        </p>

        {/* Affected Assets Sentiment Table */}
        <div className="space-y-1 mb-3">
          {article.affectedAssets.slice(0, compact ? 3 : 5).map((asset, i) => (
            <div key={i} className="flex items-center gap-3 text-xs">
              <span className="w-20 font-mono font-bold text-slate-300 shrink-0">{asset.asset}</span>
              <span className={`font-bold shrink-0 ${getSentimentColor(asset.sentiment)}`}>
                {getSentimentIcon(asset.sentiment)} {asset.sentiment}
              </span>
              {!compact && (
                <span className="text-slate-500 text-[10px] truncate">{asset.note}</span>
              )}
            </div>
          ))}
        </div>

        {/* Impact Score Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
              Impact Score
            </span>
            <span className={`text-xs font-extrabold font-mono ${
              article.impactScore >= 85 ? 'text-red-400' :
              article.impactScore >= 70 ? 'text-orange-400' :
              article.impactScore >= 50 ? 'text-amber-400' : 'text-slate-400'
            }`}>
              {article.impactScore}/100
            </span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                article.impactScore >= 85 ? 'bg-red-400' :
                article.impactScore >= 70 ? 'bg-orange-400' :
                article.impactScore >= 50 ? 'bg-amber-400' : 'bg-slate-500'
              }`}
              style={{ width: `${article.impactScore}%` }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[11px] font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            {expanded ? (
              <><ChevronUp className="w-3.5 h-3.5" /> Collapse Analysis</>
            ) : (
              <><ChevronDown className="w-3.5 h-3.5" /> Read Analysis</>
            )}
          </button>

          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-bold text-slate-500 hover:text-emerald-400 flex items-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Source
          </a>
        </div>
      </div>

      {/* Expanded Analysis Panel */}
      {expanded && (
        <div className="border-t border-white/8 bg-[#070A10] p-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
          {/* AI Interpretation */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                AI Interpretation
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {article.aiInterpretation}
            </p>
          </div>

          {/* Market Reaction (if available) */}
          {article.marketReaction && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-400">
                  Market Reaction ({article.marketReaction.timeWindowMinutes}min window)
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#0C111C] border border-white/8 rounded-lg p-2.5 text-center">
                  <span className="text-[9px] text-slate-500 block uppercase">Price Before</span>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    ${article.marketReaction.priceBefore.toLocaleString()}
                  </span>
                </div>
                <div className="bg-[#0C111C] border border-white/8 rounded-lg p-2.5 text-center">
                  <span className="text-[9px] text-slate-500 block uppercase">Price After</span>
                  <span className="text-xs font-mono font-bold text-white">
                    ${article.marketReaction.priceAfter.toLocaleString()}
                  </span>
                </div>
                <div className={`border rounded-lg p-2.5 text-center ${
                  article.marketReaction.priceChange >= 0
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-rose-500/10 border-rose-500/30'
                }`}>
                  <span className="text-[9px] text-slate-500 block uppercase">Change</span>
                  <span className={`text-xs font-mono font-extrabold ${
                    article.marketReaction.priceChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {article.marketReaction.priceChange >= 0 ? '+' : ''}{article.marketReaction.priceChange.toFixed(2)}%
                  </span>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-[10px] text-slate-500">
                  Volume: <span className="text-cyan-400 font-bold">+{article.marketReaction.volumeChange}%</span>
                </span>
                <span className="text-[9px] text-slate-600 italic">{article.marketReaction.note}</span>
              </div>
            </div>
          )}

          {/* Impact Score Methodology */}
          <div className="bg-[#0C111C] border border-white/8 rounded-lg p-3">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
              Impact Score Methodology
            </span>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              {article.impactScoreMethodology}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {article.tags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-white/5 border border-white/8 text-slate-500"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
