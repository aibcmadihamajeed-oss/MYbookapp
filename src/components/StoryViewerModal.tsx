import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Send, X } from 'lucide-react';
import { StoryItem } from '../types/facebook';
import { Avatar } from './Avatar';

interface StoryViewerModalProps {
  stories: StoryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onSendReply: (authorName: string, replyText: string) => void;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  stories,
  activeIndex,
  onClose,
  onChangeIndex,
  onSendReply,
}) => {
  const [reply, setReply] = useState('');

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && activeIndex < stories.length - 1) {
        onChangeIndex(activeIndex + 1);
      }
      if (e.key === 'ArrowLeft' && activeIndex > 0) {
        onChangeIndex(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, stories.length, onClose, onChangeIndex]);

  if (activeIndex === null || !stories[activeIndex]) return null;
  const story = stories[activeIndex];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    onSendReply(story.authorName, reply.trim());
    setReply('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${story.authorName}'s story`}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close story"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
      >
        <X className="w-5 h-5" />
      </button>

      {activeIndex > 0 && (
        <button
          type="button"
          onClick={() => onChangeIndex(activeIndex - 1)}
          aria-label="Previous story"
          className="hidden sm:flex absolute left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      <div
        className="relative w-full max-w-[400px] h-[82vh] max-h-[680px] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl"
        style={{ background: story.gradientBg }}
      >
        {story.mediaImage && (
          <img
            src={story.mediaImage}
            alt={story.caption}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />

        {/* Progress bars + author */}
        <div className="relative z-10 p-4 space-y-3">
          <div className="flex gap-1.5">
            {stories.map((s, idx) => (
              <div key={s.id} className="flex-1 h-1 rounded-full bg-white/30 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    idx <= activeIndex ? 'w-full bg-white' : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Avatar
                src={story.authorAvatar}
                name={story.authorName}
                initials={story.authorInitials}
                bgColor={story.authorBg}
                size="sm"
              />
              <div>
                <p className="text-sm font-semibold text-white leading-tight">{story.authorName}</p>
                <p className="text-xs text-white/80">{story.timestamp}</p>
              </div>
            </div>

            <div className="flex sm:hidden gap-1">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => onChangeIndex(activeIndex - 1)}
                aria-label="Previous story"
                className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={activeIndex === stories.length - 1}
                onClick={() => onChangeIndex(activeIndex + 1)}
                aria-label="Next story"
                className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Center text for text-only stories */}
        {!story.mediaImage && (
          <div className="relative z-10 px-6 text-center">
            <p className="text-xl font-semibold text-white leading-relaxed">{story.caption}</p>
          </div>
        )}

        {/* Caption & quick reply */}
        <div className="relative z-10 p-4 space-y-3">
          {story.mediaImage && (
            <p className="text-sm text-white/95 leading-snug">{story.caption}</p>
          )}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder={`Reply to ${story.authorName.split(' ')[0]}...`}
              className="flex-1 h-10 px-4 rounded-full bg-white/15 border border-white/25 text-sm text-white placeholder:text-white/75 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <button
              type="submit"
              aria-label="Send story reply"
              className="w-10 h-10 rounded-full bg-[#A8245B] hover:bg-[#881847] text-white flex items-center justify-center shrink-0 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {activeIndex < stories.length - 1 && (
        <button
          type="button"
          onClick={() => onChangeIndex(activeIndex + 1)}
          aria-label="Next story"
          className="hidden sm:flex absolute right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};
