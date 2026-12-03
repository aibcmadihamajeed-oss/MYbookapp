import React, { useState } from 'react';
import { Minus, Send, ThumbsUp, X } from 'lucide-react';
import { OpenChat } from '../types/facebook';
import { Avatar } from './Avatar';

interface MessengerWidgetProps {
  openChats: OpenChat[];
  onCloseChat: (contactId: string) => void;
  onToggleMinimize: (contactId: string) => void;
  onSendMessage: (contactId: string, text: string) => void;
}

export const MessengerWidget: React.FC<MessengerWidgetProps> = ({
  openChats,
  onCloseChat,
  onToggleMinimize,
  onSendMessage,
}) => {
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  if (openChats.length === 0) return null;

  return (
    <div className="fixed bottom-12 md:bottom-0 right-4 z-40 flex items-end gap-3 pointer-events-none">
      {openChats.map((chat) => {
        const contact = chat.contact;
        const draft = drafts[contact.id] || '';

        const handleSend = (e: React.FormEvent) => {
          e.preventDefault();
          if (!draft.trim()) return;
          onSendMessage(contact.id, draft.trim());
          setDrafts((prev) => ({ ...prev, [contact.id]: '' }));
        };

        return (
          <div
            key={contact.id}
            className="pointer-events-auto w-[300px] sm:w-[320px] bg-white dark:bg-[#1D191D] rounded-t-xl border border-b-0 border-[#EFE6EA] dark:border-[#30282E] shadow-[0_8px_28px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col"
          >
            {/* Chat Header */}
            <div className="h-12 px-3 flex items-center justify-between border-b border-[#EFE6EA] dark:border-[#30282E] bg-white dark:bg-[#1D191D]">
              <button
                type="button"
                onClick={() => onToggleMinimize(contact.id)}
                className="flex items-center gap-2.5 min-w-0 text-left"
              >
                <Avatar
                  src={contact.avatar}
                  name={contact.name}
                  initials={contact.initials}
                  bgColor={contact.avatarBg}
                  size="sm"
                  isOnline={contact.isOnline}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#050505] dark:text-[#EFE6EA] truncate leading-tight">
                    {contact.name}
                  </p>
                  <p className="text-[11px] text-[#65676B] dark:text-[#B0B3B8] leading-tight">
                    {contact.isOnline ? 'Active now' : 'Offline'}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleMinimize(contact.id)}
                  aria-label="Minimize chat"
                  className="w-8 h-8 rounded-full hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] text-[#A8245B] dark:text-[#F4A6C8] flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onCloseChat(contact.id)}
                  aria-label="Close chat"
                  className="w-8 h-8 rounded-full hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] text-[#A8245B] dark:text-[#F4A6C8] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!chat.minimized && (
              <>
                {/* Messages */}
                <div className="h-[260px] overflow-y-auto fb-scrollbar p-3 space-y-2.5 bg-white dark:bg-[#1D191D]">
                  {chat.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[82%] px-3 py-2 rounded-2xl text-sm leading-snug ${
                          msg.sender === 'me'
                            ? 'bg-[#A8245B] text-white rounded-br-sm'
                            : 'bg-[#EFE6EA] dark:bg-[#2B2329] text-[#050505] dark:text-[#EFE6EA] rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-[#65676B] dark:text-[#B0B3B8] mt-0.5 px-1">
                        {msg.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={handleSend}
                  className="p-2.5 border-t border-[#EFE6EA] dark:border-[#30282E] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) =>
                      setDrafts((prev) => ({ ...prev, [contact.id]: e.target.value }))
                    }
                    placeholder="Aa"
                    aria-label={`Message ${contact.name}`}
                    className="flex-1 h-9 px-3.5 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] text-sm text-[#050505] dark:text-[#EFE6EA] placeholder:text-[#65676B] dark:placeholder:text-[#B0B3B8] focus:outline-none"
                  />
                  {draft.trim() ? (
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#A8245B] dark:text-[#F4A6C8] hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329]"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSendMessage(contact.id, '👍')}
                      aria-label="Send thumbs up"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#A8245B] dark:text-[#F4A6C8] hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329]"
                    >
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                  )}
                </form>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};
