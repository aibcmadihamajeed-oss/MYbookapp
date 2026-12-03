import React from 'react';
import { Plus } from 'lucide-react';
import { StoryItem, UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface StoriesBarProps {
  currentUser: UserProfile;
  stories: StoryItem[];
  onOpenStory: (index: number) => void;
  onCreateStory: () => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({
  currentUser,
  stories,
  onOpenStory,
  onCreateStory,
}) => {
  return (
    <section aria-label="Stories" className="relative">
      <div className="flex gap-2.5 overflow-x-auto pb-1 fb-scrollbar">
        {/* Create Story Card */}
        <button
          type="button"
          onClick={onCreateStory}
          className="group relative w-[112px] sm:w-[122px] h-[196px] rounded-2xl overflow-hidden bg-white dark:bg-[#1D191D] border border-[#EFE6EA] dark:border-[#30282E] shrink-0 text-left shadow-[0_2px_10px_rgba(28,22,25,0.04)] flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B]"
        >
          <div className="relative h-[142px] w-full overflow-hidden bg-[#E4E6EB] dark:bg-[#3A3B3C]">
            {currentUser.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <div
                style={{ backgroundColor: currentUser.avatarBg }}
                className="w-full h-full flex items-center justify-center text-white text-2xl font-bold"
              >
                {currentUser.initials}
              </div>
            )}
          </div>

          <div className="relative flex-1 bg-white dark:bg-[#1D191D] flex items-end justify-center pb-2.5 px-2">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#A8245B] text-white border-4 border-white dark:border-[#1D191D] flex items-center justify-center shadow-sm">
              <Plus className="w-5 h-5" />
            </span>
            <span className="text-xs font-semibold text-[#050505] dark:text-[#E4E6EB] text-center leading-tight">
              Create story
            </span>
          </div>
        </button>

        {/* Friend Stories */}
        {stories.map((story, idx) => (
          <button
            key={story.id}
            type="button"
            onClick={() => onOpenStory(idx)}
            className="group relative w-[112px] sm:w-[122px] h-[196px] rounded-2xl overflow-hidden shrink-0 text-left shadow-[0_4px_14px_rgba(28,22,25,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B]"
            style={{ background: story.gradientBg }}
          >
            {story.mediaImage ? (
              <img
                src={story.mediaImage}
                alt={story.authorName}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center px-3 text-center">
                <p className="text-xs font-medium text-white/95 line-clamp-4 leading-relaxed">
                  {story.caption}
                </p>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 pointer-events-none" />

            <div className="relative z-10 h-full flex flex-col justify-between p-2.5">
              <Avatar
                src={story.authorAvatar}
                name={story.authorName}
                initials={story.authorInitials}
                bgColor={story.authorBg}
                size="sm"
                ring={!story.viewed}
              />
              <span className="text-xs font-semibold text-white leading-tight line-clamp-2 drop-shadow-sm">
                {story.authorName}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
