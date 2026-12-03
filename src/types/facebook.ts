export type ReactionType = 'like' | 'love' | 'care' | 'haha' | 'wow' | 'sad' | 'angry';

export type NavTab = 'home' | 'friends' | 'video' | 'marketplace' | 'groups' | 'profile' | 'saved';

export interface UserProfile {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  avatarBg: string;
  coverPhoto?: string;
  bio?: string;
  work?: string;
  education?: string;
  location?: string;
  joined?: string;
  friendsCount?: number;
  verified?: boolean;
  isOnline?: boolean;
}

export interface CommentItem {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  authorInitials: string;
  authorBg: string;
  text: string;
  timestamp: string;
  likes: number;
  likedByMe?: boolean;
}

export interface PostItem {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  authorInitials: string;
  authorBg: string;
  verified?: boolean;
  timestamp: string;
  audience: 'Public' | 'Friends' | 'Only me';
  feeling?: string;
  location?: string;
  content: string;
  image?: string;
  imageAlt?: string;
  backgroundStyle?: string;
  reactions: Partial<Record<ReactionType, number>>;
  myReaction?: ReactionType | null;
  comments: CommentItem[];
  shares: number;
  saved?: boolean;
}

export interface StoryItem {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  authorInitials: string;
  authorBg: string;
  mediaImage?: string;
  gradientBg: string;
  caption: string;
  timestamp: string;
  viewed?: boolean;
}

export interface NotificationItem {
  id: string;
  actorName: string;
  actorAvatar?: string;
  actorInitials: string;
  actorBg: string;
  actionText: string;
  timestamp: string;
  unread: boolean;
  type: 'reaction' | 'comment' | 'friend' | 'group';
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

export interface OpenChat {
  contact: UserProfile;
  minimized: boolean;
  messages: ChatMessage[];
}

export interface FriendRequestItem {
  id: string;
  user: UserProfile;
  mutualFriends: number;
  time: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: string;
  location: string;
  category: 'All' | 'Electronics' | 'Furniture' | 'Vehicles' | 'Cameras';
  image?: string;
  accentBg: string;
  seller: UserProfile;
  condition: string;
}

export interface GroupItem {
  id: string;
  name: string;
  members: string;
  category: string;
  postsPerDay: string;
  joined: boolean;
  coverBg: string;
  coverImage?: string;
}

export interface VideoPostItem {
  id: string;
  creatorName: string;
  creatorAvatar?: string;
  creatorInitials: string;
  creatorBg: string;
  title: string;
  description: string;
  duration: string;
  views: string;
  likes: number;
  liked?: boolean;
  thumbnail?: string;
  accentGradient: string;
}
