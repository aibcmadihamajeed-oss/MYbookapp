import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Globe,
  Lock,
  MessageSquare,
  MoreHorizontal,
  Send,
  Share2,
  ThumbsUp,
  Trash2,
  Users,
} from 'lucide-react';
import { PostItem, ReactionType, UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface PostCardProps {
  post: PostItem;
  currentUser: UserProfile;
  onReact: (postId: string, reaction: ReactionType) => void;
  onAddComment: (postId: string, text: string) => void;
  onToggleCommentLike: (postId: string, commentId: string) => void;
  onShare: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onDeletePost?: (postId: string) => void;
  onOpenImage: (src: string, alt: string) => void;
  onOpenAuthorProfile: (authorId: string) => void;
  onLoadMoreComments?: (postId: string) => void;
}

function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

const REACTION_META: {
  type: ReactionType;
  label: string;
  emoji: string;
  color: string;
}[] = [
  { type: 'like', label: 'Like', emoji: '👍', color: '#A8245B' },
  { type: 'love', label: 'Love', emoji: '❤️', color: '#F33E58' },
  { type: 'care', label: 'Care', emoji: '🤗', color: '#F7B125' },
  { type: 'haha', label: 'Haha', emoji: '😂', color: '#F7B125' },
  { type: 'wow', label: 'Wow', emoji: '😮', color: '#F7B125' },
  { type: 'sad', label: 'Sad', emoji: '😢', color: '#F7B125' },
  { type: 'angry', label: 'Angry', emoji: '😡', color: '#E9710F' },
];

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUser,
  onReact,
  onAddComment,
  onToggleCommentLike,
  onShare,
  onToggleSave,
  onDeletePost,
  onOpenImage,
  onOpenAuthorProfile,
  onLoadMoreComments,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [showComments, setShowComments] = useState(post.comments.length > 0);
  const [commentText, setCommentText] = useState('');
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [imgError, setImgError] = useState(false);

  const totalReactions = Object.values(post.reactions).reduce((sum, n) => sum + (n || 0), 0);
  const topReactions = REACTION_META.filter((r) => (post.reactions[r.type] || 0) > 0).slice(0, 3);
  const activeReaction = REACTION_META.find((r) => r.type === post.myReaction);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText('');
    setShowComments(true);
  };

  return (
    <article className="bg-white dark:bg-[#1D191D] rounded-2xl border border-[#EFE6EA] dark:border-[#30282E] shadow-[0_2px_10px_rgba(28,22,25,0.04)]">
      {/* Header */}
      <div className="flex items-start justify-between px-4 pt-3.5 pb-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onOpenAuthorProfile(post.authorId)}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B]"
          >
            <Avatar
              src={post.authorAvatar}
              name={post.authorName}
              initials={post.authorInitials}
              bgColor={post.authorBg}
              size="md"
            />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1 flex-wrap text-[15px] leading-snug">
              <button
                type="button"
                onClick={() => onOpenAuthorProfile(post.authorId)}
                className="font-semibold text-[#050505] dark:text-[#EFE6EA] hover:underline truncate"
              >
                {post.authorName}
              </button>
              {post.verified && (
                <CheckCircle2 className="w-4 h-4 text-[#A8245B] shrink-0 fill-[#A8245B]/10" aria-label="Verified" />
              )}
              {post.feeling && (
                <span className="text-sm font-normal text-[#65676B] dark:text-[#B0B3B8]">
                  is {post.feeling}
                </span>
              )}
              {post.location && (
                <span className="text-sm font-normal text-[#65676B] dark:text-[#B0B3B8]">
                  in <span className="font-medium text-[#050505] dark:text-[#EFE6EA]">{post.location}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#65676B] dark:text-[#B0B3B8]">
              <span>{post.timestamp}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                {post.audience === 'Public' && <Globe className="w-3 h-3" />}
                {post.audience === 'Friends' && <Users className="w-3 h-3" />}
                {post.audience === 'Only me' && <Lock className="w-3 h-3" />}
                <span>{post.audience}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Post Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMoreMenu((v) => !v)}
            aria-label="More post options"
            className="w-9 h-9 rounded-full hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] text-[#65676B] dark:text-[#B0B3B8] flex items-center justify-center transition"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {showMoreMenu && (
            <div className="absolute right-0 top-10 w-52 bg-white dark:bg-[#1D191D] rounded-xl shadow-lg border border-[#EFE6EA] dark:border-[#30282E] p-1.5 z-20">
              <button
                type="button"
                onClick={() => {
                  onToggleSave(post.id);
                  setShowMoreMenu(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] text-sm font-medium text-[#050505] dark:text-[#EFE6EA]"
              >
                <Bookmark className={`w-4 h-4 ${post.saved ? 'fill-[#A8245B] text-[#A8245B]' : ''}`} />
                <span>{post.saved ? 'Unsave post' : 'Save post'}</span>
              </button>
              {onDeletePost && post.authorId === currentUser.id && (
                <button
                  type="button"
                  onClick={() => {
                    onDeletePost(post.id);
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-sm font-medium text-[#DC2626]"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete post</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {post.backgroundStyle && !post.image ? (
        <div
          className="px-6 py-14 text-center flex items-center justify-center min-h-[220px]"
          style={{ background: post.backgroundStyle }}
        >
          <p className="text-xl sm:text-2xl font-bold text-white leading-snug max-w-md text-balance">
            {post.content}
          </p>
        </div>
      ) : (
        <>
          {post.content && (
            <p className="px-4 pb-3 text-[15px] text-[#050505] dark:text-[#EFE6EA] leading-relaxed whitespace-pre-line">
              {post.content}
            </p>
          )}
          {post.image && !imgError && (
            <button
              type="button"
              onClick={() => onOpenImage(post.image!, post.imageAlt || post.content || 'Post image')}
              className="w-full block bg-[#F4ECEF] dark:bg-[#18191A] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8245B]"
            >
              <img
                src={post.image}
                alt={post.imageAlt || 'Shared post photo'}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full max-h-[520px] object-cover hover:brightness-[0.98] transition"
              />
            </button>
          )}
        </>
      )}

      {/* Reaction & Comment Counts Row */}
      <div className="px-4 py-2.5 flex items-center justify-between text-[13px] text-[#65676B] dark:text-[#B0B3B8] border-b border-[#EFE6EA] dark:border-[#30282E]">
        <div className="flex items-center gap-1.5">
          {topReactions.length > 0 && (
            <span className="inline-flex items-center -space-x-1">
              {topReactions.map((r) => (
                <span
                  key={r.type}
                  className="w-5 h-5 rounded-full bg-white dark:bg-[#1D191D] flex items-center justify-center text-xs shadow-xs"
                  title={r.label}
                >
                  {r.emoji}
                </span>
              ))}
            </span>
          )}
          <span className="tabular-nums font-medium">
            {totalReactions > 0 ? formatCount(totalReactions) : 'Be the first to react'}
          </span>
        </div>

        <div className="flex items-center gap-3 tabular-nums">
          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="hover:underline"
          >
            {formatCount(post.comments.length)} {post.comments.length === 1 ? 'comment' : 'comments'}
          </button>
          <span>
            {formatCount(post.shares)} {post.shares === 1 ? 'share' : 'shares'}
          </span>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div
        className="relative px-2 py-1 grid grid-cols-3 gap-1 border-b border-[#EFE6EA] dark:border-[#30282E]"
        onMouseLeave={() => setShowPicker(false)}
      >
        {/* Reaction Picker Popup */}
        {showPicker && (
          <div className="absolute -top-12 left-2 bg-white dark:bg-[#1D191D] border border-[#EFE6EA] dark:border-[#30282E] rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.16)] px-2 py-1.5 flex items-center gap-1 z-30">
            {REACTION_META.map((r) => (
              <button
                key={r.type}
                type="button"
                title={r.label}
                aria-label={r.label}
                onClick={() => {
                  onReact(post.id, r.type);
                  setShowPicker(false);
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-xl hover:scale-125 transition-transform duration-150"
              >
                {r.emoji}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onMouseEnter={() => setShowPicker(true)}
          onClick={() => onReact(post.id, activeReaction ? activeReaction.type : 'like')}
          className="h-10 rounded-lg hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] flex items-center justify-center gap-2 text-sm font-semibold transition whitespace-nowrap"
          style={{ color: activeReaction ? activeReaction.color : undefined }}
        >
          {activeReaction ? (
            <>
              <span className="text-base leading-none">{activeReaction.emoji}</span>
              <span>{activeReaction.label}</span>
            </>
          ) : (
            <>
              <ThumbsUp className="w-4 h-4 text-[#65676B] dark:text-[#B0B3B8]" />
              <span className="text-[#65676B] dark:text-[#B0B3B8]">Like</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowComments((v) => !v)}
          className="h-10 rounded-lg hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] flex items-center justify-center gap-2 text-sm font-semibold text-[#65676B] dark:text-[#B0B3B8] transition whitespace-nowrap"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Comment</span>
        </button>

        <button
          type="button"
          onClick={() => onShare(post.id)}
          className="h-10 rounded-lg hover:bg-[#F4ECEF] dark:hover:bg-[#2B2329] flex items-center justify-center gap-2 text-sm font-semibold text-[#65676B] dark:text-[#B0B3B8] transition whitespace-nowrap"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-4 py-3 space-y-3">
          <div className="max-h-[340px] overflow-y-auto fb-scrollbar space-y-3 pr-1">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-2">
                <Avatar
                  src={comment.authorAvatar}
                  name={comment.authorName}
                  initials={comment.authorInitials}
                  bgColor={comment.authorBg}
                  size="xs"
                  className="mt-0.5"
                />
                <div className="min-w-0 flex-1">
                  <div className="inline-block max-w-full rounded-2xl bg-[#F4ECEF] dark:bg-[#2B2329] px-3 py-2">
                    <p className="text-[13px] font-semibold text-[#050505] dark:text-[#EFE6EA] leading-tight">
                      {comment.authorName}
                    </p>
                    <p className="text-[14px] text-[#050505] dark:text-[#EFE6EA] leading-snug mt-0.5 break-words">
                      {comment.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 px-2 mt-1 text-xs text-[#65676B] dark:text-[#B0B3B8]">
                    <span>{comment.timestamp}</span>
                    <button
                      type="button"
                      onClick={() => onToggleCommentLike(post.id, comment.id)}
                      className={`font-semibold hover:underline ${
                        comment.likedByMe ? 'text-[#A8245B] dark:text-[#F4A6C8]' : ''
                      }`}
                    >
                      Like{comment.likes > 0 ? ` (${comment.likes})` : ''}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {onLoadMoreComments && (
            <button
              type="button"
              onClick={() => onLoadMoreComments(post.id)}
              className="text-xs font-semibold text-[#A8245B] dark:text-[#F4A6C8] hover:underline"
            >
              Load more comments
            </button>
          )}

          {/* Add Comment Form */}
          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2 pt-1">
            <Avatar
              src={currentUser.avatar}
              name={currentUser.name}
              initials={currentUser.initials}
              bgColor={currentUser.avatarBg}
              size="xs"
            />
            <div className="flex-1 flex items-center gap-1.5 rounded-full bg-[#F4ECEF] dark:bg-[#2B2329] px-3 py-1.5">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                aria-label="Write a comment"
                className="flex-1 bg-transparent text-sm text-[#050505] dark:text-[#EFE6EA] placeholder:text-[#65676B] dark:placeholder:text-[#B0B3B8] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                aria-label="Submit comment"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#A8245B] dark:text-[#F4A6C8] disabled:opacity-35 hover:bg-black/5 dark:hover:bg-white/10 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </article>
  );
};
