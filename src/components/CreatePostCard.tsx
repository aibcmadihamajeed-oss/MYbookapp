import React from 'react';
import { Image as ImageIcon, Smile, Video } from 'lucide-react';
import { UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface CreatePostCardProps {
  currentUser: UserProfile;
  onOpenModal: (initialFocus?: 'text' | 'photo' | 'feeling') => void;
}

export const CreatePostCard: React.FC<CreatePostCardProps> = ({ currentUser, onOpenModal }) => {
  const firstName = currentUser.name.split(' ')[0];

  return (
    <div className="bg-white dark:bg-[#1D191D] rounded-2xl border border-[#EFE6EA] dark:border-[#30282E] shadow-[0_2px_10px_rgba(28,22,25,0.04)] p-4">
      <div className="flex items-center gap-3 pb-3 border-b border-[#EFE6EA] dark:border-[#30282E]">
        <Avatar
          src={currentUser.avatar}
          name={currentUser.name}
          initials={currentUser.initials}
          bgColor={currentUser.avatarBg}
          size="md"
        />
        <button
          type="button"
          onClick={() => onOpenModal('text')}
          className="flex-1 h-10 px-4 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] hover:bg-[#EDE1E6] dark:hover:bg-[#382E35] text-left text-[15px] text-[#6E5E66] dark:text-[#B3A4AC] transition truncate"
        >
          What&apos;s on your mind, {firstName}?
        </button>
      </div>

      <div className="pt-2.5 grid grid-cols-3 gap-1">
        <button
          type="button"
          onClick={() => onOpenModal('text')}
          className="h-10 px-2 rounded-xl hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] flex items-center justify-center gap-2 text-sm font-semibold text-[#6E5E66] dark:text-[#B3A4AC] transition whitespace-nowrap"
        >
          <Video className="w-5 h-5 text-[#A8245B] dark:text-[#F4A6C8]" />
          <span>Live video</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('photo')}
          className="h-10 px-2 rounded-xl hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] flex items-center justify-center gap-2 text-sm font-semibold text-[#6E5E66] dark:text-[#B3A4AC] transition whitespace-nowrap"
        >
          <ImageIcon className="w-5 h-5 text-[#15803D] dark:text-[#4ADE80]" />
          <span>Photo/video</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('feeling')}
          className="h-10 px-2 rounded-xl hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] flex items-center justify-center gap-2 text-sm font-semibold text-[#6E5E66] dark:text-[#B3A4AC] transition whitespace-nowrap"
        >
          <Smile className="w-5 h-5 text-[#B45309] dark:text-[#FBBF24]" />
          <span>Feeling/activity</span>
        </button>
      </div>
    </div>
  );
};
