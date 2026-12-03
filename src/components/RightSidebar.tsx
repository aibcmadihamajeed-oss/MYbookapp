import React from 'react';
import { Gift, Search } from 'lucide-react';
import { IMG_POST_COFFEE, IMG_POST_MOUNTAIN } from '../data/mockData';
import { UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface RightSidebarProps {
  contacts: UserProfile[];
  onOpenChat: (contact: UserProfile) => void;
  onNavigateMarketplace: () => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  contacts,
  onOpenChat,
  onNavigateMarketplace,
}) => {
  const [contactSearch, setContactSearch] = React.useState('');

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(contactSearch.trim().toLowerCase())
  );

  return (
    <aside className="hidden xl:block w-[280px] shrink-0">
      <div className="sticky top-[72px] max-h-[calc(100vh-88px)] overflow-y-auto fb-scrollbar pl-2 pb-6 space-y-4">
        {/* Sponsored */}
        <section>
          <h3 className="text-[15px] font-semibold text-[#65676B] dark:text-[#B0B3B8] px-2 mb-2">
            Sponsored
          </h3>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={onNavigateMarketplace}
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60 text-left transition"
            >
              <img
                src={IMG_POST_COFFEE}
                alt="Artisan Workspace Desk"
                referrerPolicy="no-referrer"
                className="w-24 h-20 rounded-lg object-cover shrink-0 border border-black/10 dark:border-white/10"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#050505] dark:text-[#E4E6EB] leading-snug line-clamp-2">
                  Solid Oak Desk Collection
                </p>
                <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] mt-0.5 truncate">
                  marketplace.local
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={onNavigateMarketplace}
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60 text-left transition"
            >
              <img
                src={IMG_POST_MOUNTAIN}
                alt="Northern Mountain Expeditions"
                referrerPolicy="no-referrer"
                className="w-24 h-20 rounded-lg object-cover shrink-0 border border-black/10 dark:border-white/10"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#050505] dark:text-[#E4E6EB] leading-snug line-clamp-2">
                  Autumn Valley Photo Tours
                </p>
                <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] mt-0.5 truncate">
                  karakoramtrails.pk
                </p>
              </div>
            </button>
          </div>
        </section>

        <div className="border-t border-[#CED0D4] dark:border-[#3E4042]" />

        {/* Birthdays */}
        <section>
          <h3 className="text-[15px] font-semibold text-[#65676B] dark:text-[#B0B3B8] px-2 mb-2">
            Birthdays
          </h3>
          <button
            type="button"
            onClick={() => onOpenChat(contacts[2])}
            className="w-full flex items-start gap-3 p-2 rounded-lg hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60 text-left transition"
          >
            <span className="w-8 h-8 rounded-lg bg-[#F9EBF1] dark:bg-[#3A1E2D] text-[#A8245B] dark:text-[#F4A6C8] flex items-center justify-center shrink-0 mt-0.5">
              <Gift className="w-5 h-5" />
            </span>
            <p className="text-sm text-[#050505] dark:text-[#E4E6EB] leading-snug">
              <span className="font-semibold">Sana Siddiqui</span> has a birthday today. Send a quick message.
            </p>
          </button>
        </section>

        <div className="border-t border-[#CED0D4] dark:border-[#3E4042]" />

        {/* Contacts */}
        <section>
          <div className="flex items-center justify-between px-2 mb-2">
            <h3 className="text-[15px] font-semibold text-[#65676B] dark:text-[#B0B3B8]">
              Contacts
            </h3>
            <span className="text-xs text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
              {contacts.filter((c) => c.isOnline).length} online
            </span>
          </div>

          <div className="px-2 mb-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#65676B] dark:text-[#B0B3B8] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                placeholder="Filter contacts"
                aria-label="Filter contacts"
                className="w-full h-8 pl-8 pr-3 rounded-full bg-[#E4E6EB]/70 dark:bg-[#3A3B3C] text-xs text-[#050505] dark:text-[#E4E6EB] placeholder:text-[#65676B] dark:placeholder:text-[#B0B3B8] focus:outline-none focus:ring-1 focus:ring-[#A8245B]"
              />
            </div>
          </div>

          <div className="space-y-0.5">
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                type="button"
                onClick={() => onOpenChat(contact)}
                className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#E4E6EB]/70 dark:hover:bg-[#3A3B3C]/60 text-left transition"
              >
                <Avatar
                  src={contact.avatar}
                  name={contact.name}
                  initials={contact.initials}
                  bgColor={contact.avatarBg}
                  size="sm"
                  isOnline={contact.isOnline}
                />
                <span className="text-[14px] font-medium text-[#050505] dark:text-[#E4E6EB] truncate">
                  {contact.name}
                </span>
              </button>
            ))}
            {filteredContacts.length === 0 && (
              <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] px-2 py-2">
                No matching contacts.
              </p>
            )}
          </div>
        </section>
      </div>
    </aside>
  );
};
