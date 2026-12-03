import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  Code2,
  Download,
  Home,
  MessageCircle,
  Moon,
  Search,
  Store,
  Sun,
  Tv,
  User,
  Users,
  UsersRound,
  X,
} from 'lucide-react';
import { NavTab, NotificationItem, UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface TopNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currentUser: UserProfile;
  contacts: UserProfile[];
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNotificationClick: (id: string) => void;
  onOpenChat: (contact: UserProfile) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onExportHtml: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  currentUser,
  contacts,
  notifications,
  onMarkAllRead,
  onNotificationClick,
  onOpenChat,
  darkMode,
  onToggleDarkMode,
  onExportHtml,
}) => {
  const [openDropdown, setOpenDropdown] = useState<'messenger' | 'notifications' | 'account' | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navItems: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'video', label: 'Video', icon: Tv },
    { id: 'marketplace', label: 'Marketplace', icon: Store },
    { id: 'groups', label: 'Groups', icon: UsersRound },
  ];

  return (
    <header className="sticky top-0 z-40 h-15 bg-white/90 dark:bg-[#1D191D]/90 backdrop-blur-md border-b border-[#EFE6EA] dark:border-[#30282E] shadow-[0_2px_12px_rgba(28,22,25,0.04)] px-3 sm:px-5">
      <div className="h-full max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Zone: Mybook Brand Emblem + Search */}
        <div className="flex items-center gap-3 min-w-0 shrink-0 sm:w-[295px]">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            aria-label="Mybook Home"
            className="flex items-center gap-2.5 shrink-0 rounded-full pr-1 hover:opacity-90 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B] focus-visible:ring-offset-2"
          >
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B8326A] to-[#831843] text-white flex items-center justify-center font-editorial italic font-bold text-2xl leading-none shadow-sm">
              m
            </span>
            <span className="hidden sm:inline font-editorial font-bold text-[22px] tracking-tight text-[#881847] dark:text-[#F4A6C8] whitespace-nowrap">
              Mybook
            </span>
          </button>

          <div className="relative flex-1 max-w-[195px]">
            <Search className="w-4 h-4 text-[#7D6B73] dark:text-[#B3A4AC] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Mybook"
              aria-label="Search Mybook"
              className="w-full h-10 pl-9 pr-8 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] border border-transparent focus:border-[#A8245B]/30 text-sm text-[#1C1619] dark:text-[#F5EFF2] placeholder:text-[#7D6B73] dark:placeholder:text-[#B3A4AC] focus:outline-none focus:ring-2 focus:ring-[#A8245B]/20 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#65676B] hover:bg-black/10 dark:text-[#B0B3B8] dark:hover:bg-white/10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Center Zone: 5 Core Tabs */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center justify-center flex-1 max-w-[600px] h-full gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                title={item.label}
                className={`relative flex-1 max-w-[112px] h-12 rounded-lg flex items-center justify-center transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B] ${
                  isActive
                    ? 'text-[#A8245B]'
                    : 'text-[#65676B] dark:text-[#B0B3B8] hover:bg-[#F0F2F5] dark:hover:bg-[#3A3B3C]'
                }`}
              >
                <Icon className="w-6 h-6" />
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#A8245B] rounded-t-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Zone: Actions & Menus */}
        <div ref={dropdownRef} className="relative flex items-center justify-end gap-2 shrink-0 sm:w-[280px]">
          <button
            type="button"
            onClick={onExportHtml}
            title="Download standalone HTML file"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3 rounded-full bg-[#F9EBF1] dark:bg-[#3A1E2D] text-[#A8245B] dark:text-[#F4A6C8] text-xs font-semibold hover:brightness-95 transition whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export HTML</span>
          </button>

          <button
            type="button"
            onClick={() => setOpenDropdown((prev) => (prev === 'messenger' ? null : 'messenger'))}
            aria-label="Messenger"
            className={`w-10 h-10 rounded-full flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B] ${
              openDropdown === 'messenger'
                ? 'bg-[#F9EBF1] text-[#A8245B] dark:bg-[#3A1E2D] dark:text-[#F4A6C8]'
                : 'bg-[#F4ECEF] dark:bg-[#2B2329] text-[#050505] dark:text-[#F4ECEF] hover:bg-[#D8DADF] dark:hover:bg-[#4E4F50]'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setOpenDropdown((prev) => (prev === 'notifications' ? null : 'notifications'))}
            aria-label="Notifications"
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B] ${
              openDropdown === 'notifications'
                ? 'bg-[#F9EBF1] text-[#A8245B] dark:bg-[#3A1E2D] dark:text-[#F4A6C8]'
                : 'bg-[#F4ECEF] dark:bg-[#2B2329] text-[#050505] dark:text-[#F4ECEF] hover:bg-[#D8DADF] dark:hover:bg-[#4E4F50]'
            }`}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#E41E3F] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpenDropdown((prev) => (prev === 'account' ? null : 'account'))}
            aria-label="Account menu"
            className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B]"
          >
            <Avatar
              src={currentUser.avatar}
              name={currentUser.name}
              initials={currentUser.initials}
              bgColor={currentUser.avatarBg}
              size="md"
            />
          </button>

          {/* Messenger Dropdown */}
          {openDropdown === 'messenger' && (
            <div className="absolute right-0 top-12 w-[330px] sm:w-[360px] bg-white dark:bg-[#1D191D] rounded-xl shadow-[0_12px_28px_rgba(0,0,0,0.18)] border border-[#F4ECEF] dark:border-[#30282E] p-3 z-50">
              <div className="flex items-center justify-between px-2 pb-2 border-b border-[#F4ECEF] dark:border-[#30282E]">
                <h2 className="text-lg font-bold text-[#050505] dark:text-[#F4ECEF]">Chats</h2>
                <span className="text-xs text-[#65676B] dark:text-[#B0B3B8]">
                  {contacts.filter((c) => c.isOnline).length} active
                </span>
              </div>
              <div className="mt-2 max-h-[340px] overflow-y-auto fb-scrollbar space-y-1">
                {contacts.map((contact) => (
                  <button
                    key={contact.id}
                    type="button"
                    onClick={() => {
                      onOpenChat(contact);
                      setOpenDropdown(null);
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329] text-left transition"
                  >
                    <Avatar
                      src={contact.avatar}
                      name={contact.name}
                      initials={contact.initials}
                      bgColor={contact.avatarBg}
                      size="md"
                      isOnline={contact.isOnline}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#050505] dark:text-[#F4ECEF] truncate">
                        {contact.name}
                      </p>
                      <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] truncate">
                        {contact.isOnline ? 'Active now · Tap to chat' : `From ${contact.location || 'Friends'}`}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Notifications Dropdown */}
          {openDropdown === 'notifications' && (
            <div className="absolute right-0 top-12 w-[330px] sm:w-[360px] bg-white dark:bg-[#1D191D] rounded-xl shadow-[0_12px_28px_rgba(0,0,0,0.18)] border border-[#F4ECEF] dark:border-[#30282E] p-3 z-50">
              <div className="flex items-center justify-between px-2 pb-2 border-b border-[#F4ECEF] dark:border-[#30282E]">
                <h2 className="text-lg font-bold text-[#050505] dark:text-[#F4ECEF]">Notifications</h2>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-xs font-semibold text-[#A8245B] dark:text-[#F4A6C8] hover:underline flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                )}
              </div>
              <div className="mt-2 max-h-[340px] overflow-y-auto fb-scrollbar space-y-1">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onNotificationClick(n.id)}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition ${
                      n.unread
                        ? 'bg-[#F9EBF1]/60 dark:bg-[#3A1E2D]/50 hover:bg-[#F9EBF1] dark:hover:bg-[#3A1E2D]'
                        : 'hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329]'
                    }`}
                  >
                    <Avatar
                      src={n.actorAvatar}
                      name={n.actorName}
                      initials={n.actorInitials}
                      bgColor={n.actorBg}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-[#050505] dark:text-[#F4ECEF] leading-snug">
                        <span className="font-semibold">{n.actorName}</span> {n.actionText}
                      </p>
                      <span
                        className={`text-xs mt-0.5 block ${
                          n.unread
                            ? 'font-semibold text-[#A8245B] dark:text-[#F4A6C8]'
                            : 'text-[#65676B] dark:text-[#B0B3B8]'
                        }`}
                      >
                        {n.timestamp}
                      </span>
                    </div>
                    {n.unread && <span className="w-2.5 h-2.5 rounded-full bg-[#A8245B] mt-2 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Account Menu Dropdown */}
          {openDropdown === 'account' && (
            <div className="absolute right-0 top-12 w-[300px] bg-white dark:bg-[#1D191D] rounded-xl shadow-[0_12px_28px_rgba(0,0,0,0.18)] border border-[#F4ECEF] dark:border-[#30282E] p-2.5 z-50">
              <button
                type="button"
                onClick={() => {
                  onSelectTab('profile');
                  setOpenDropdown(null);
                }}
                className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329] transition text-left"
              >
                <Avatar
                  src={currentUser.avatar}
                  name={currentUser.name}
                  initials={currentUser.initials}
                  bgColor={currentUser.avatarBg}
                  size="md"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#050505] dark:text-[#F4ECEF] truncate">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-[#65676B] dark:text-[#B0B3B8]">See your profile</p>
                </div>
              </button>

              <div className="my-2 border-t border-[#F4ECEF] dark:border-[#30282E]" />

              <button
                type="button"
                onClick={() => {
                  onSelectTab('saved');
                  setOpenDropdown(null);
                }}
                className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329] text-sm font-medium text-[#050505] dark:text-[#F4ECEF] transition"
              >
                <span className="w-9 h-9 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] flex items-center justify-center">
                  <Bookmark className="w-4 h-4" />
                </span>
                <span>Saved Posts</span>
              </button>

              <button
                type="button"
                onClick={onToggleDarkMode}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329] text-sm font-medium text-[#050505] dark:text-[#F4ECEF] transition"
              >
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] flex items-center justify-center">
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </span>
                  <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </span>
                <span className="text-xs text-[#65676B] dark:text-[#B0B3B8]">
                  {darkMode ? 'On' : 'Off'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onExportHtml();
                  setOpenDropdown(null);
                }}
                className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329] text-sm font-medium text-[#A8245B] dark:text-[#F4A6C8] transition"
              >
                <span className="w-9 h-9 rounded-full bg-[#F9EBF1] dark:bg-[#3A1E2D] flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </span>
                <span>Download Standalone HTML</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectTab('profile');
                  setOpenDropdown(null);
                }}
                className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-[#F0F2F5] dark:hover:bg-[#2B2329] text-sm font-medium text-[#050505] dark:text-[#F4ECEF] transition"
              >
                <span className="w-9 h-9 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] flex items-center justify-center">
                  <User className="w-4 h-4" />
                </span>
                <span>Profile Settings</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Compact Sub-Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-12 bg-white dark:bg-[#1D191D] border-t border-[#F4ECEF] dark:border-[#30282E] flex items-center justify-around px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-label={item.label}
              className={`h-10 px-3 rounded-lg flex items-center justify-center ${
                isActive ? 'text-[#A8245B]' : 'text-[#65676B] dark:text-[#B0B3B8]'
              }`}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </div>
    </header>
  );
};
