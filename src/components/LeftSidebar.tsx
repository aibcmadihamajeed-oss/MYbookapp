import React from 'react';
import {
  Bookmark,
  Clock,
  Download,
  Home,
  Store,
  Tv,
  Users,
  UsersRound,
} from 'lucide-react';
import { NavTab, UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface LeftSidebarProps {
  currentUser: UserProfile;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  savedCount: number;
  friendRequestCount: number;
  onExportHtml: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  currentUser,
  activeTab,
  onSelectTab,
  savedCount,
  friendRequestCount,
  onExportHtml,
}) => {
  const menuItems: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
    detail?: string;
  }[] = [
    { id: 'home', label: 'News Feed', icon: Home, iconColor: 'text-[#A8245B] dark:text-[#F4A6C8]' },
    {
      id: 'friends',
      label: 'Friends',
      icon: Users,
      iconColor: 'text-[#9D174D] dark:text-[#F4A6C8]',
      detail: friendRequestCount > 0 ? `${friendRequestCount} requests` : undefined,
    },
    { id: 'groups', label: 'Groups', icon: UsersRound, iconColor: 'text-[#A8245B] dark:text-[#F4A6C8]' },
    { id: 'marketplace', label: 'Marketplace', icon: Store, iconColor: 'text-[#B8326A] dark:text-[#F4A6C8]' },
    { id: 'video', label: 'Video', icon: Tv, iconColor: 'text-[#831843] dark:text-[#F4A6C8]' },
    {
      id: 'saved',
      label: 'Saved',
      icon: Bookmark,
      iconColor: 'text-[#9D174D] dark:text-[#F4A6C8]',
      detail: savedCount > 0 ? `${savedCount} saved` : undefined,
    },
  ];

  return (
    <aside className="hidden lg:block w-[280px] shrink-0">
      <div className="sticky top-[72px] max-h-[calc(100vh-88px)] overflow-y-auto fb-scrollbar pr-2 pb-6 space-y-1">
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className={`w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-left transition ${
            activeTab === 'profile'
              ? 'bg-[#F9EBF1] dark:bg-[#3A1E2D]'
              : 'hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60'
          }`}
        >
          <Avatar
            src={currentUser.avatar}
            name={currentUser.name}
            initials={currentUser.initials}
            bgColor={currentUser.avatarBg}
            size="sm"
          />
          <span className="text-[15px] font-semibold text-[#050505] dark:text-[#E4E6EB] truncate">
            {currentUser.name}
          </span>
        </button>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-lg text-left transition ${
                isActive
                  ? 'bg-[#F9EBF1] dark:bg-[#3A1E2D]'
                  : 'hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                  <Icon className={`w-6 h-6 ${item.iconColor}`} />
                </span>
                <span className="text-[15px] font-medium text-[#050505] dark:text-[#E4E6EB] truncate">
                  {item.label}
                </span>
              </span>
              {item.detail && (
                <span className="text-xs font-medium text-[#A8245B] dark:text-[#F4A6C8] tabular-nums shrink-0">
                  {item.detail}
                </span>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-left hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60 transition"
        >
          <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-[#A8245B] dark:text-[#F4A6C8]" />
          </span>
          <span className="text-[15px] font-medium text-[#050505] dark:text-[#E4E6EB]">Memories</span>
        </button>

        <div className="my-3 border-t border-[#CED0D4] dark:border-[#3E4042]" />

        <div className="px-2.5 pt-1 space-y-2.5">
          <p className="text-xs font-semibold text-[#65676B] dark:text-[#B0B3B8]">
            HTML Export
          </p>
          <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] leading-relaxed">
            Save a standalone single-file HTML version of Mybook to open offline.
          </p>
          <button
            type="button"
            onClick={onExportHtml}
            className="w-full h-10 px-4 rounded-lg bg-[#A8245B] hover:bg-[#881847] text-white text-sm font-semibold flex items-center justify-center gap-2 transition whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download HTML File</span>
          </button>
        </div>

        <footer className="px-2.5 pt-4 text-xs text-[#65676B] dark:text-[#B0B3B8] leading-relaxed">
          Privacy · Terms · Advertising · Cookies · More · 2026
        </footer>
      </div>
    </aside>
  );
};
