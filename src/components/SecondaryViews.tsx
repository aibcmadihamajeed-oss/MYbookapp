import React, { useState } from 'react';
import {
  Briefcase,
  Camera,
  Check,
  GraduationCap,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  ThumbsUp,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  IMG_COVER_BANNER,
  IMG_POST_COFFEE,
  IMG_POST_MOUNTAIN,
} from '../data/mockData';
import {
  FriendRequestItem,
  GroupItem,
  MarketplaceItem,
  PostItem,
  ReactionType,
  UserProfile,
  VideoPostItem,
} from '../types/facebook';
import { Avatar } from './Avatar';
import { CreatePostCard } from './CreatePostCard';
import { PostCard } from './PostCard';

/* 1. FRIENDS VIEW */
interface FriendsViewProps {
  requests: FriendRequestItem[];
  contacts: UserProfile[];
  onAcceptRequest: (id: string) => void;
  onDeleteRequest: (id: string) => void;
  onOpenChat: (user: UserProfile) => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({
  requests,
  contacts,
  onAcceptRequest,
  onDeleteRequest,
  onOpenChat,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#050505] dark:text-[#EFE6EA]">Friend Requests</h2>
          <span className="text-sm text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
            {requests.length} pending
          </span>
        </div>

        {requests.length === 0 ? (
          <div className="py-8 text-center text-sm text-[#65676B] dark:text-[#B0B3B8]">
            You have no pending friend requests right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {requests.map((req) => (
              <div
                key={req.id}
                className="rounded-xl border border-[#EFE6EA] dark:border-[#30282E] overflow-hidden bg-white dark:bg-[#1D191D]"
              >
                <div
                  className="h-32 flex items-center justify-center text-white text-3xl font-bold"
                  style={{ backgroundColor: req.user.avatarBg }}
                >
                  {req.user.initials}
                </div>
                <div className="p-3.5 space-y-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#050505] dark:text-[#EFE6EA] truncate">
                      {req.user.name}
                    </h3>
                    <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
                      {req.mutualFriends} mutual friends · {req.time}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => onAcceptRequest(req.id)}
                      className="w-full h-9 rounded-lg bg-[#A8245B] hover:bg-[#881847] text-white text-sm font-semibold transition"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRequest(req.id)}
                      className="w-full h-9 rounded-lg bg-[#EFE6EA] dark:bg-[#3A3B3C] hover:bg-[#D8DADF] dark:hover:bg-[#4E4F50] text-[#050505] dark:text-[#EFE6EA] text-sm font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#050505] dark:text-[#EFE6EA]">All Friends</h2>
          <span className="text-sm text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
            {contacts.length} friends
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contacts.map((friend) => (
            <div
              key={friend.id}
              className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#EFE6EA] dark:border-[#30282E]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Avatar
                  src={friend.avatar}
                  name={friend.name}
                  initials={friend.initials}
                  bgColor={friend.avatarBg}
                  size="lg"
                  isOnline={friend.isOnline}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#050505] dark:text-[#EFE6EA] truncate">
                    {friend.name}
                  </p>
                  <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] truncate">
                    {friend.location || 'Lahore'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenChat(friend)}
                className="h-9 px-3 rounded-lg bg-[#F9EBF1] dark:bg-[#3A1E2D] text-[#A8245B] dark:text-[#F4A6C8] text-xs font-semibold flex items-center gap-1.5 shrink-0 hover:brightness-95"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Message</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 2. VIDEO VIEW */
interface VideoViewProps {
  videos: VideoPostItem[];
  onToggleVideoLike: (id: string) => void;
}

export const VideoView: React.FC<VideoViewProps> = ({ videos, onToggleVideoLike }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <h2 className="text-xl font-bold text-[#050505] dark:text-[#EFE6EA]">Watch</h2>
        <p className="text-sm text-[#65676B] dark:text-[#B0B3B8] mt-0.5">
          Featured reels and creator stories from your network.
        </p>
      </div>

      {videos.map((v) => {
        const isPlaying = playingId === v.id;
        return (
          <article
            key={v.id}
            className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] shadow-[0_1px_2px_rgba(0,0,0,0.08)] overflow-hidden"
          >
            <div className="p-4 flex items-center gap-3">
              <Avatar
                src={v.creatorAvatar}
                name={v.creatorName}
                initials={v.creatorInitials}
                bgColor={v.creatorBg}
                size="md"
              />
              <div>
                <h3 className="text-sm font-semibold text-[#050505] dark:text-[#EFE6EA]">
                  {v.creatorName}
                </h3>
                <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
                  {v.views} · {v.duration}
                </p>
              </div>
            </div>

            <div className="px-4 pb-3">
              <p className="text-base font-semibold text-[#050505] dark:text-[#EFE6EA]">{v.title}</p>
              <p className="text-sm text-[#65676B] dark:text-[#B0B3B8] mt-0.5">{v.description}</p>
            </div>

            <div
              className="relative h-[300px] sm:h-[360px] flex items-center justify-center overflow-hidden"
              style={{ background: v.accentGradient }}
            >
              {v.thumbnail && (
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              )}
              <div className="absolute inset-0 bg-black/35" />

              <button
                type="button"
                onClick={() => setPlayingId(isPlaying ? null : v.id)}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="relative z-10 w-16 h-16 rounded-full bg-white/90 hover:bg-white text-[#050505] flex items-center justify-center shadow-lg transition"
              >
                {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-0.5" />}
              </button>

              {isPlaying && (
                <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-white/30 overflow-hidden">
                    <div className="h-full w-2/3 bg-[#A8245B] rounded-full" />
                  </div>
                  <span className="text-xs font-medium text-white tabular-nums">{v.duration}</span>
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 flex items-center justify-between border-t border-[#EFE6EA] dark:border-[#30282E]">
              <button
                type="button"
                onClick={() => onToggleVideoLike(v.id)}
                className={`h-9 px-3 rounded-lg flex items-center gap-2 text-sm font-semibold transition ${
                  v.liked
                    ? 'text-[#A8245B] bg-[#F9EBF1] dark:bg-[#3A1E2D]'
                    : 'text-[#65676B] dark:text-[#B0B3B8] hover:bg-[#F0F2F5] dark:hover:bg-[#3A3B3C]'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span className="tabular-nums">{v.likes}</span>
              </button>
              <span className="text-xs text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
                {v.views}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
};

/* 3. MARKETPLACE VIEW */
interface MarketplaceViewProps {
  items: MarketplaceItem[];
  onMessageSeller: (seller: UserProfile, itemTitle: string) => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({ items, onMessageSeller }) => {
  const [category, setCategory] = useState<MarketplaceItem['category']>('All');
  const categories: MarketplaceItem['category'][] = [
    'All',
    'Electronics',
    'Furniture',
    'Cameras',
  ];

  const filtered = category === 'All' ? items : items.filter((i) => i.category === category);

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#050505] dark:text-[#EFE6EA]">Marketplace</h2>
            <p className="text-xs text-[#65676B] dark:text-[#B0B3B8]">
              Today&apos;s picks near Lahore, Islamabad &amp; Karachi
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F0F2F5] dark:bg-[#3A3B3C]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition whitespace-nowrap ${
                  category === cat
                    ? 'bg-white dark:bg-[#1D191D] text-[#A8245B] shadow-xs'
                    : 'text-[#65676B] dark:text-[#B0B3B8] hover:text-[#050505] dark:hover:text-[#EFE6EA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex flex-col"
          >
            <div
              className="h-44 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: item.accentBg }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white/90 text-sm font-semibold px-4 text-center">
                  {item.title}
                </span>
              )}
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="text-base font-bold text-[#050505] dark:text-[#EFE6EA] tabular-nums">
                  {item.price}
                </p>
                <h3 className="text-sm font-semibold text-[#050505] dark:text-[#EFE6EA] mt-0.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] mt-1">
                  {item.location} · {item.condition}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onMessageSeller(item.seller, item.title)}
                className="w-full h-9 rounded-lg bg-[#F9EBF1] dark:bg-[#3A1E2D] text-[#A8245B] dark:text-[#F4A6C8] text-sm font-semibold hover:brightness-95 transition"
              >
                Message Seller
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 4. GROUPS VIEW */
interface GroupsViewProps {
  groups: GroupItem[];
  onToggleJoin: (id: string) => void;
}

export const GroupsView: React.FC<GroupsViewProps> = ({ groups, onToggleJoin }) => {
  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <h2 className="text-xl font-bold text-[#050505] dark:text-[#EFE6EA]">Groups</h2>
        <p className="text-sm text-[#65676B] dark:text-[#B0B3B8] mt-0.5">
          Communities you follow and suggested groups for you.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {groups.map((group) => (
          <div
            key={group.id}
            className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex flex-col"
          >
            <div
              className="h-32 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: group.coverBg }}
            >
              {group.coverImage ? (
                <img
                  src={group.coverImage}
                  alt={group.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Users className="w-10 h-10 text-white/85" />
              )}
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#050505] dark:text-[#EFE6EA] leading-snug">
                  {group.name}
                </h3>
                <p className="text-xs text-[#65676B] dark:text-[#B0B3B8] mt-1 tabular-nums">
                  {group.members} · {group.postsPerDay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleJoin(group.id)}
                className={`w-full h-9 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition ${
                  group.joined
                    ? 'bg-[#EFE6EA] dark:bg-[#3A3B3C] text-[#050505] dark:text-[#EFE6EA]'
                    : 'bg-[#A8245B] hover:bg-[#881847] text-white'
                }`}
              >
                {group.joined ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{group.joined ? 'Joined' : 'Join group'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 5. PROFILE VIEW */
interface ProfileViewProps {
  profileUser: UserProfile;
  currentUser: UserProfile;
  isOwnProfile: boolean;
  posts: PostItem[];
  onOpenCreateModal: (mode?: 'text' | 'photo' | 'feeling') => void;
  onReact: (postId: string, reaction: ReactionType) => void;
  onAddComment: (postId: string, text: string) => void;
  onToggleCommentLike: (postId: string, commentId: string) => void;
  onShare: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onDeletePost: (postId: string) => void;
  onOpenImage: (src: string, alt: string) => void;
  onOpenChat: (user: UserProfile) => void;
  onLoadMoreComments?: (postId: string) => void;
  onUpdateBio: (newBio: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profileUser,
  currentUser,
  isOwnProfile,
  posts,
  onOpenCreateModal,
  onReact,
  onAddComment,
  onToggleCommentLike,
  onShare,
  onToggleSave,
  onDeletePost,
  onOpenImage,
  onOpenChat,
  onLoadMoreComments,
  onUpdateBio,
}) => {
  const [profileTab, setProfileTab] = useState<'posts' | 'photos' | 'about'>('posts');
  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState(profileUser.bio || '');
  const [friendAdded, setFriendAdded] = useState(true);

  const userPosts = posts.filter((p) => p.authorId === profileUser.id);
  const galleryPhotos = [
    { src: IMG_POST_MOUNTAIN, alt: 'Mountain Valley Trip' },
    { src: IMG_POST_COFFEE, alt: 'Morning Coffee Workspace' },
    { src: IMG_COVER_BANNER, alt: 'Coastal Sunset' },
  ];

  const handleSaveBio = () => {
    onUpdateBio(bioDraft.trim());
    setEditingBio(false);
  };

  return (
    <div className="space-y-4">
      {/* Profile Cover & Identity Card */}
      <div className="bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <div className="relative h-48 sm:h-64 bg-[#EFE6EA] dark:bg-[#3A3B3C]">
          <img
            src={profileUser.coverPhoto || IMG_COVER_BANNER}
            alt="Profile cover"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => onOpenImage(profileUser.coverPhoto || IMG_COVER_BANNER, 'Cover photo')}
            className="absolute bottom-3 right-3 h-9 px-3 rounded-lg bg-white/90 hover:bg-white text-[#050505] text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            <Camera className="w-4 h-4" />
            <span>View cover</span>
          </button>
        </div>

        <div className="px-4 sm:px-6 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="rounded-full border-4 border-white dark:border-[#1D191D] inline-block w-fit">
                <Avatar
                  src={profileUser.avatar}
                  name={profileUser.name}
                  initials={profileUser.initials}
                  bgColor={profileUser.avatarBg}
                  size="xl"
                />
              </div>
              <div className="pb-1">
                <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1619] dark:text-[#F5EFF2]">
                  {profileUser.name}
                </h1>
                <p className="text-sm text-[#65676B] dark:text-[#B0B3B8] tabular-nums">
                  {profileUser.friendsCount || 340} friends · {profileUser.location || 'Lahore, Pakistan'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pb-1">
              {isOwnProfile ? (
                <button
                  type="button"
                  onClick={() => onOpenCreateModal('text')}
                  className="h-9 px-4 rounded-lg bg-[#A8245B] hover:bg-[#881847] text-white text-sm font-semibold whitespace-nowrap"
                >
                  + Add post
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setFriendAdded((v) => !v)}
                    className={`h-9 px-4 rounded-lg text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap ${
                      friendAdded
                        ? 'bg-[#EFE6EA] dark:bg-[#3A3B3C] text-[#050505] dark:text-[#EFE6EA]'
                        : 'bg-[#A8245B] text-white'
                    }`}
                  >
                    {friendAdded ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                    <span>{friendAdded ? 'Friends' : 'Add friend'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChat(profileUser)}
                    className="h-9 px-4 rounded-lg bg-[#A8245B] hover:bg-[#881847] text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="mt-4 pt-2 border-t border-[#EFE6EA] dark:border-[#30282E] flex items-center gap-1">
            {(['posts', 'about', 'photos'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setProfileTab(t)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold capitalize transition ${
                  profileTab === t
                    ? 'text-[#A8245B] bg-[#F9EBF1]/70 dark:bg-[#3A1E2D]'
                    : 'text-[#65676B] dark:text-[#B0B3B8] hover:bg-[#F0F2F5] dark:hover:bg-[#3A3B3C]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {profileTab === 'posts' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-5 bg-white dark:bg-[#1D191D] rounded-xl border border-[#EFE6EA] dark:border-[#30282E] p-4 space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
            <h2 className="text-lg font-bold text-[#050505] dark:text-[#EFE6EA]">Intro</h2>

            {editingBio ? (
              <div className="space-y-2">
                <textarea
                  value={bioDraft}
                  onChange={(e) => setBioDraft(e.target.value)}
                  rows={3}
                  className="w-full p-2.5 rounded-lg border border-[#CED0D4] dark:border-[#30282E] bg-[#F0F2F5] dark:bg-[#3A3B3C] text-sm text-[#050505] dark:text-[#EFE6EA] focus:outline-none focus:ring-2 focus:ring-[#A8245B]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingBio(false)}
                    className="px-3 py-1.5 rounded-lg bg-[#EFE6EA] dark:bg-[#3A3B3C] text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveBio}
                    className="px-3 py-1.5 rounded-lg bg-[#A8245B] text-white text-xs font-semibold"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-[#050505] dark:text-[#EFE6EA] text-center leading-relaxed">
                  {profileUser.bio || 'Connecting with friends and sharing moments.'}
                </p>
                {isOwnProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      setBioDraft(profileUser.bio || '');
                      setEditingBio(true);
                    }}
                    className="w-full h-9 rounded-lg bg-[#E4E6EB] dark:bg-[#3A3B3C] hover:bg-[#D8DADF] dark:hover:bg-[#4E4F50] text-sm font-semibold text-[#050505] dark:text-[#E4E6EB] transition"
                  >
                    Edit bio
                  </button>
                )}
              </div>
            )}

            <div className="pt-2 space-y-2.5 text-sm text-[#050505] dark:text-[#E4E6EB]">
              {profileUser.work && (
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#65676B] dark:text-[#B0B3B8] shrink-0" />
                  <span>{profileUser.work}</span>
                </div>
              )}
              {profileUser.education && (
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-4 h-4 text-[#65676B] dark:text-[#B0B3B8] shrink-0" />
                  <span>{profileUser.education}</span>
                </div>
              )}
              {profileUser.location && (
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#65676B] dark:text-[#B0B3B8] shrink-0" />
                  <span>Lives in {profileUser.location}</span>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            {isOwnProfile && (
              <CreatePostCard currentUser={currentUser} onOpenModal={onOpenCreateModal} />
            )}

            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onReact={onReact}
                  onAddComment={onAddComment}
                  onToggleCommentLike={onToggleCommentLike}
                  onShare={onShare}
                  onToggleSave={onToggleSave}
                  onDeletePost={onDeletePost}
                  onOpenImage={onOpenImage}
                  onOpenAuthorProfile={() => {}}
                  onLoadMoreComments={onLoadMoreComments}
                />
              ))
            ) : (
              <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#E4E6EB] dark:border-[#3E4042] p-8 text-center text-sm text-[#65676B] dark:text-[#B0B3B8]">
                No posts shared yet.
              </div>
            )}
          </div>
        </div>
      )}

      {profileTab === 'about' && (
        <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#E4E6EB] dark:border-[#3E4042] p-6 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          <h2 className="text-lg font-bold text-[#050505] dark:text-[#E4E6EB]">About {profileUser.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-[#65676B] dark:text-[#B0B3B8]">Workplace</p>
              <p className="font-medium text-[#050505] dark:text-[#E4E6EB] mt-0.5">
                {profileUser.work || 'Independent Creator'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#65676B] dark:text-[#B0B3B8]">Education</p>
              <p className="font-medium text-[#050505] dark:text-[#E4E6EB] mt-0.5">
                {profileUser.education || 'Computer Science'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#65676B] dark:text-[#B0B3B8]">Current City</p>
              <p className="font-medium text-[#050505] dark:text-[#E4E6EB] mt-0.5">
                {profileUser.location || 'Lahore, Pakistan'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#65676B] dark:text-[#B0B3B8]">Member Since</p>
              <p className="font-medium text-[#050505] dark:text-[#E4E6EB] mt-0.5">
                {profileUser.joined || 'Joined 2018'}
              </p>
            </div>
          </div>
        </div>
      )}

      {profileTab === 'photos' && (
        <div className="bg-white dark:bg-[#242526] rounded-xl border border-[#E4E6EB] dark:border-[#3E4042] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          <h2 className="text-lg font-bold text-[#050505] dark:text-[#E4E6EB] mb-3">Photos</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {galleryPhotos.map((photo) => (
              <button
                key={photo.alt}
                type="button"
                onClick={() => onOpenImage(photo.src, photo.alt)}
                className="h-40 rounded-lg overflow-hidden border border-black/10 dark:border-white/10"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
