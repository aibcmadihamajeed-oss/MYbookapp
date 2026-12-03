import React, { useEffect, useMemo, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { Avatar } from './components/Avatar';
import { CreatePostCard } from './components/CreatePostCard';
import { CreatePostModal } from './components/CreatePostModal';
import { LeftSidebar } from './components/LeftSidebar';
import { MessengerWidget } from './components/MessengerWidget';
import { PostCard } from './components/PostCard';
import { RightSidebar } from './components/RightSidebar';
import {
  FriendsView,
  GroupsView,
  MarketplaceView,
  ProfileView,
  VideoView,
} from './components/SecondaryViews';
import { StoriesBar } from './components/StoriesBar';
import { StoryViewerModal } from './components/StoryViewerModal';
import { TopNav } from './components/TopNav';
import {
  CONTACTS,
  CURRENT_USER,
  INITIAL_FRIEND_REQUESTS,
  INITIAL_GROUPS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_STORIES,
  MARKETPLACE_ITEMS,
  VIDEO_POSTS,
} from './data/mockData';
import {
  FriendRequestItem,
  GroupItem,
  NavTab,
  NotificationItem,
  OpenChat,
  PostItem,
  ReactionType,
  StoryItem,
  UserProfile,
  VideoPostItem,
} from './types/facebook';
import { downloadStandaloneFacebookHtml } from './utils/exportHtml';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [viewedProfileId, setViewedProfileId] = useState<string>(CURRENT_USER.id);
  const [searchQuery, setSearchQuery] = useState('');

  const [currentUser, setCurrentUser] = useState<UserProfile>(CURRENT_USER);
  const [contacts, setContacts] = useState<UserProfile[]>(CONTACTS);
  const [posts, setPosts] = useState<PostItem[]>(INITIAL_POSTS);
  const [stories, setStories] = useState<StoryItem[]>(INITIAL_STORIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [friendRequests, setFriendRequests] = useState<FriendRequestItem[]>(INITIAL_FRIEND_REQUESTS);
  const [groups, setGroups] = useState<GroupItem[]>(INITIAL_GROUPS);
  const [videos, setVideos] = useState<VideoPostItem[]>(VIDEO_POSTS);

  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createModalMode, setCreateModalMode] = useState<'text' | 'photo' | 'feeling'>('text');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [openChats, setOpenChats] = useState<OpenChat[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [frontNote, setFrontNote] = useState('Hey Everyone 💖');
  const [frontSubNote, setFrontSubNote] = useState('✨ A little mystry a lot of personality 💫');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState('Hey Everyone 💖');
  const [subNoteDraft, setSubNoteDraft] = useState('✨ A little mystry a lot of personality 💫');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const handleSelectTab = (tab: NavTab) => {
    if (tab === 'profile') {
      setViewedProfileId(currentUser.id);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuthorProfile = (authorId: string) => {
    setViewedProfileId(authorId);
    setActiveTab('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewedProfileUser = useMemo(() => {
    if (viewedProfileId === currentUser.id) return currentUser;
    return contacts.find((c) => c.id === viewedProfileId) || currentUser;
  }, [viewedProfileId, currentUser, contacts]);

  const handleOpenCreateModal = (mode: 'text' | 'photo' | 'feeling' = 'text') => {
    setCreateModalMode(mode);
    setIsCreateModalOpen(true);
  };

  const handlePublishPost = (
    newPostData: Omit<PostItem, 'id' | 'reactions' | 'comments' | 'shares'>
  ) => {
    const newPost: PostItem = {
      ...newPostData,
      id: `p-${Date.now()}`,
      reactions: {},
      myReaction: null,
      comments: [],
      shares: 0,
    };
    setPosts((prev) => [newPost, ...prev]);
    showToast('Post published to your feed.');
  };

  const handleReact = (postId: string, reaction: ReactionType) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextReactions = { ...post.reactions };
        const prevReaction = post.myReaction;

        if (prevReaction) {
          nextReactions[prevReaction] = Math.max(0, (nextReactions[prevReaction] || 1) - 1);
          if (nextReactions[prevReaction] === 0) delete nextReactions[prevReaction];
        }

        let nextMyReaction: ReactionType | null = reaction;
        if (prevReaction === reaction) {
          nextMyReaction = null;
        } else {
          nextReactions[reaction] = (nextReactions[reaction] || 0) + 1;
        }

        return {
          ...post,
          reactions: nextReactions,
          myReaction: nextMyReaction,
        };
      })
    );
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: `c-${Date.now()}`,
              authorId: currentUser.id,
              authorName: currentUser.name,
              authorAvatar: currentUser.avatar,
              authorInitials: currentUser.initials,
              authorBg: currentUser.avatarBg,
              text,
              timestamp: 'Just now',
              likes: 0,
            },
          ],
        };
      })
    );
  };

  const handleToggleCommentLike = (postId: string, commentId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((c) => {
            if (c.id !== commentId) return c;
            const likedByMe = !c.likedByMe;
            return {
              ...c,
              likedByMe,
              likes: likedByMe ? c.likes + 1 : Math.max(0, c.likes - 1),
            };
          }),
        };
      })
    );
  };

  const handleLoadMoreComments = (postId: string) => {
    const sampleReplies = [
      'Totally agree with this! Paper sketches always keep things clear.',
      'Love how clean this looks — great question!',
      'Straight into components for quick prototypes, then polish on paper.',
      'This thread is so helpful, saving it for later!',
      'Definitely sketching first when there are multiple columns.',
      'Both work well depending on the deadline, honestly!',
      'So true! Clean hierarchy starts before writing any code.',
      'Obsessed with how smooth this feed feels right now 💖',
    ];
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const startIdx = post.comments.length;
        const batch = [0, 1, 2].map((offset) => {
          const friend = contacts[(startIdx + offset) % contacts.length];
          const text = sampleReplies[(startIdx + offset) % sampleReplies.length];
          return {
            id: `c-gen-${Date.now()}-${offset}-${Math.random().toString(36).slice(2, 6)}`,
            authorId: friend.id,
            authorName: friend.name,
            authorAvatar: friend.avatar,
            authorInitials: friend.initials,
            authorBg: friend.avatarBg,
            text,
            timestamp: 'Just now',
            likes: Math.floor(((startIdx + offset) % 7) + 1),
          };
        });
        return {
          ...post,
          comments: [...post.comments, ...batch],
        };
      })
    );
  };

  const handleShare = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, shares: p.shares + 1 } : p))
    );
    showToast('Post shared to your timeline.');
  };

  const handleToggleSave = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const saved = !p.saved;
        showToast(saved ? 'Post saved to your collection.' : 'Removed from Saved.');
        return { ...p, saved };
      })
    );
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    showToast('Post deleted.');
  };

  const handleOpenStory = (idx: number) => {
    setActiveStoryIndex(idx);
    setStories((prev) => prev.map((s, i) => (i === idx ? { ...s, viewed: true } : s)));
  };

  const handleCreateStory = () => {
    const newStory: StoryItem = {
      id: `st-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorInitials: currentUser.initials,
      authorBg: currentUser.avatarBg,
      gradientBg: 'linear-gradient(145deg, #A8245B 0%, #6B1339 100%)',
      caption: 'Building something clean and fast today.',
      timestamp: 'Just now',
      viewed: false,
    };
    setStories((prev) => [newStory, ...prev]);
    setActiveStoryIndex(0);
    showToast('Added a new story.');
  };

  const handleOpenChat = (contact: UserProfile, initialPrompt?: string) => {
    setOpenChats((prev) => {
      const existing = prev.find((c) => c.contact.id === contact.id);
      if (existing) {
        return prev.map((c) =>
          c.contact.id === contact.id
            ? {
                ...c,
                minimized: false,
                messages: initialPrompt
                  ? [
                      ...c.messages,
                      {
                        id: `m-${Date.now()}`,
                        sender: 'me',
                        text: initialPrompt,
                        time: 'Just now',
                      },
                    ]
                  : c.messages,
              }
            : c
        );
      }

      const starterMessages: OpenChat['messages'] = [
        {
          id: `m-${Date.now()}-1`,
          sender: 'them',
          text: `Hey ${currentUser.name.split(' ')[0]}! How's your day going?`,
          time: '2m ago',
        },
      ];
      if (initialPrompt) {
        starterMessages.push({
          id: `m-${Date.now()}-2`,
          sender: 'me',
          text: initialPrompt,
          time: 'Just now',
        });
      }

      return [...prev.slice(-2), { contact, minimized: false, messages: starterMessages }];
    });
  };

  const handleSendMessage = (contactId: string, text: string) => {
    setOpenChats((prev) =>
      prev.map((chat) =>
        chat.contact.id === contactId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text,
                  time: 'Just now',
                },
              ],
            }
          : chat
      )
    );

    window.setTimeout(() => {
      setOpenChats((prev) =>
        prev.map((chat) => {
          if (chat.contact.id !== contactId) return chat;
          const replyText =
            text === '👍'
              ? '👍 Sounds good!'
              : 'Got your message! Let us catch up soon.';
          return {
            ...chat,
            messages: [
              ...chat.messages,
              {
                id: `reply-${Date.now()}`,
                sender: 'them',
                text: replyText,
                time: 'Just now',
              },
            ],
          };
        })
      );
    }, 650);
  };

  const handleAcceptRequest = (reqId: string) => {
    const target = friendRequests.find((r) => r.id === reqId);
    if (!target) return;
    setFriendRequests((prev) => prev.filter((r) => r.id !== reqId));
    setContacts((prev) => [{ ...target.user, isOnline: true }, ...prev]);
    setCurrentUser((prev) => ({ ...prev, friendsCount: (prev.friendsCount || 482) + 1 }));
    showToast(`You and ${target.user.name} are now friends.`);
  };

  const handleDeleteRequest = (reqId: string) => {
    setFriendRequests((prev) => prev.filter((r) => r.id !== reqId));
  };

  const handleToggleGroupJoin = (id: string) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === id ? { ...g, joined: !g.joined } : g))
    );
  };

  const handleToggleVideoLike = (id: string) => {
    setVideos((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, liked: !v.liked, likes: v.liked ? v.likes - 1 : v.likes + 1 }
          : v
      )
    );
  };

  const handleExportHtml = () => {
    downloadStandaloneFacebookHtml(currentUser, posts);
    showToast('Downloaded mybook-duplicate.html');
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = activeTab === 'saved' ? posts.filter((p) => p.saved) : posts;
    if (!q) return base;
    return base.filter(
      (p) =>
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        (p.location && p.location.toLowerCase().includes(q))
    );
  }, [posts, searchQuery, activeTab]);

  const savedCount = posts.filter((p) => p.saved).length;

  return (
    <div className="min-h-screen bg-[#FAF7F8] dark:bg-[#141114] text-[#1C1619] dark:text-[#F5EFF2] pb-16 md:pb-8">
      <TopNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentUser={currentUser}
        contacts={contacts}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onNotificationClick={(id) =>
          setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
          )
        }
        onOpenChat={(contact) => handleOpenChat(contact)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onExportHtml={handleExportHtml}
      />

      <main className="max-w-[1440px] mx-auto px-3 sm:px-4 pt-4 flex justify-center gap-6">
        <LeftSidebar
          currentUser={currentUser}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          savedCount={savedCount}
          friendRequestCount={friendRequests.length}
          onExportHtml={handleExportHtml}
        />

        {/* Center Viewport */}
        <div
          className={`w-full min-w-0 ${
            activeTab === 'profile' ? 'max-w-[900px]' : 'max-w-[640px]'
          } space-y-4`}
        >
          {activeTab === 'home' && (
            <>
              {/* Front Note Banner */}
              <div className="bg-gradient-to-r from-white via-[#FAF1F5] to-white dark:from-[#1D191D] dark:via-[#261B22] dark:to-[#1D191D] rounded-2xl border border-[#EFE6EA] dark:border-[#30282E] shadow-[0_2px_10px_rgba(28,22,25,0.04)] px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <Avatar
                    src={currentUser.avatar}
                    name={currentUser.name}
                    initials={currentUser.initials}
                    bgColor={currentUser.avatarBg}
                    size="md"
                    ring
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6E5E66] dark:text-[#B3A4AC]">
                      {currentUser.name} · Note
                    </p>
                    {isEditingNote ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (noteDraft.trim()) {
                            setFrontNote(noteDraft.trim());
                          }
                          setFrontSubNote(subNoteDraft.trim());
                          setIsEditingNote(false);
                        }}
                        className="mt-1.5 flex flex-col sm:flex-row sm:items-center gap-2"
                      >
                        <div className="flex-1 space-y-1.5">
                          <input
                            type="text"
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            aria-label="Edit front note"
                            className="w-full h-8 px-3 rounded-lg bg-white dark:bg-[#2B2329] border border-[#A8245B]/35 text-sm font-bold italic text-[#1C1619] dark:text-[#F5EFF2] focus:outline-none focus:ring-2 focus:ring-[#A8245B]/30"
                          />
                          <input
                            type="text"
                            value={subNoteDraft}
                            onChange={(e) => setSubNoteDraft(e.target.value)}
                            aria-label="Edit note tagline"
                            placeholder="Tagline..."
                            className="w-full h-8 px-3 rounded-lg bg-white dark:bg-[#2B2329] border border-[#A8245B]/25 text-xs font-bold italic text-[#6E5E66] dark:text-[#D8C7D0] focus:outline-none focus:ring-2 focus:ring-[#A8245B]/30"
                          />
                        </div>
                        <button
                          type="submit"
                          className="h-8 px-3 rounded-lg bg-[#A8245B] hover:bg-[#881847] text-white text-xs font-semibold shrink-0 self-end sm:self-center"
                        >
                          Save
                        </button>
                      </form>
                    ) : (
                      <div>
                        <p className="font-editorial text-lg sm:text-xl font-bold italic text-[#881847] dark:text-[#F4A6C8] leading-snug truncate">
                          {frontNote}
                        </p>
                        {frontSubNote && (
                          <p className="inline-block mt-1.5 px-2.5 py-1 rounded-lg bg-[#A8245B]/10 dark:bg-[#F4A6C8]/15 border-l-2 border-[#A8245B] dark:border-[#F4A6C8] font-editorial text-sm sm:text-[15px] font-bold italic text-[#881847] dark:text-[#F4A6C8] leading-snug">
                            {frontSubNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {!isEditingNote && (
                  <button
                    type="button"
                    onClick={() => {
                      setNoteDraft(frontNote);
                      setSubNoteDraft(frontSubNote);
                      setIsEditingNote(true);
                    }}
                    aria-label="Edit note"
                    className="h-9 px-3 rounded-lg hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] text-xs font-semibold text-[#6E5E66] dark:text-[#B3A4AC] flex items-center gap-1.5 shrink-0 transition"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              <StoriesBar
                currentUser={currentUser}
                stories={stories}
                onOpenStory={handleOpenStory}
                onCreateStory={handleCreateStory}
              />

              <CreatePostCard
                currentUser={currentUser}
                onOpenModal={handleOpenCreateModal}
              />

              {filteredPosts.length > 0 ? (
                <div className="space-y-4">
                  {filteredPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      currentUser={currentUser}
                      onReact={handleReact}
                      onAddComment={handleAddComment}
                      onToggleCommentLike={handleToggleCommentLike}
                      onShare={handleShare}
                      onToggleSave={handleToggleSave}
                      onDeletePost={handleDeletePost}
                      onOpenImage={(src, alt) => setLightboxImage({ src, alt })}
                      onOpenAuthorProfile={handleOpenAuthorProfile}
                      onLoadMoreComments={handleLoadMoreComments}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#E4E6EB] dark:border-[#3E4042] p-10 text-center space-y-2">
                  <p className="text-base font-semibold text-[#050505] dark:text-[#E4E6EB]">
                    No posts match &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 rounded-lg bg-[#A8245B] hover:bg-[#881847] text-white text-sm font-semibold"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </>
          )}

          {activeTab === 'saved' && (
            <>
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#E4E6EB] dark:border-[#3E4042] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                <h2 className="text-xl font-bold text-[#050505] dark:text-[#E4E6EB]">Saved Posts</h2>
                <p className="text-sm text-[#65676B] dark:text-[#B0B3B8] mt-0.5">
                  Posts you bookmarked for later reading.
                </p>
              </div>
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    currentUser={currentUser}
                    onReact={handleReact}
                    onAddComment={handleAddComment}
                    onToggleCommentLike={handleToggleCommentLike}
                    onShare={handleShare}
                    onToggleSave={handleToggleSave}
                    onDeletePost={handleDeletePost}
                    onOpenImage={(src, alt) => setLightboxImage({ src, alt })}
                    onOpenAuthorProfile={handleOpenAuthorProfile}
                    onLoadMoreComments={handleLoadMoreComments}
                  />
                ))
              ) : (
                <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#E4E6EB] dark:border-[#3E4042] p-10 text-center space-y-2">
                  <p className="text-base font-semibold text-[#050505] dark:text-[#E4E6EB]">
                    No saved posts yet
                  </p>
                  <p className="text-sm text-[#65676B] dark:text-[#B0B3B8]">
                    Click the three dots on any post and choose Save post.
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === 'friends' && (
            <FriendsView
              requests={friendRequests}
              contacts={contacts}
              onAcceptRequest={handleAcceptRequest}
              onDeleteRequest={handleDeleteRequest}
              onOpenChat={(u) => handleOpenChat(u)}
            />
          )}

          {activeTab === 'video' && (
            <VideoView videos={videos} onToggleVideoLike={handleToggleVideoLike} />
          )}

          {activeTab === 'marketplace' && (
            <MarketplaceView
              items={MARKETPLACE_ITEMS}
              onMessageSeller={(seller, title) =>
                handleOpenChat(seller, `Hi, is "${title}" still available?`)
              }
            />
          )}

          {activeTab === 'groups' && (
            <GroupsView groups={groups} onToggleJoin={handleToggleGroupJoin} />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              profileUser={viewedProfileUser}
              currentUser={currentUser}
              isOwnProfile={viewedProfileUser.id === currentUser.id}
              posts={posts}
              onOpenCreateModal={handleOpenCreateModal}
              onReact={handleReact}
              onAddComment={handleAddComment}
              onToggleCommentLike={handleToggleCommentLike}
              onShare={handleShare}
              onToggleSave={handleToggleSave}
              onDeletePost={handleDeletePost}
              onOpenImage={(src, alt) => setLightboxImage({ src, alt })}
              onOpenChat={(u) => handleOpenChat(u)}
              onLoadMoreComments={handleLoadMoreComments}
              onUpdateBio={(bio) => {
                setCurrentUser((prev) => ({ ...prev, bio }));
                showToast('Profile bio updated.');
              }}
            />
          )}
        </div>

        {activeTab !== 'profile' && (
          <RightSidebar
            contacts={contacts}
            onOpenChat={(contact) => handleOpenChat(contact)}
            onNavigateMarketplace={() => handleSelectTab('marketplace')}
          />
        )}
      </main>

      {/* Modals & Floating Chat */}
      <CreatePostModal
        isOpen={isCreateModalOpen}
        currentUser={currentUser}
        initialMode={createModalMode}
        onClose={() => setIsCreateModalOpen(false)}
        onPublish={handlePublishPost}
      />

      <StoryViewerModal
        stories={stories}
        activeIndex={activeStoryIndex}
        onClose={() => setActiveStoryIndex(null)}
        onChangeIndex={(idx) => {
          setActiveStoryIndex(idx);
          setStories((prev) => prev.map((s, i) => (i === idx ? { ...s, viewed: true } : s)));
        }}
        onSendReply={(authorName, text) => {
          showToast(`Reply sent to ${authorName}: "${text}"`);
        }}
      />

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}

      <MessengerWidget
        openChats={openChats}
        onCloseChat={(id) => setOpenChats((prev) => prev.filter((c) => c.contact.id !== id))}
        onToggleMinimize={(id) =>
          setOpenChats((prev) =>
            prev.map((c) => (c.contact.id === id ? { ...c, minimized: !c.minimized } : c))
          )
        }
        onSendMessage={handleSendMessage}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-16 md:bottom-5 left-5 z-50 bg-[#242526] text-white text-sm font-medium px-4 py-2.5 rounded-lg shadow-lg border border-white/10">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
