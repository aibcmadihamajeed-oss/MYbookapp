import React, { useRef, useState } from 'react';
import { Globe, Image as ImageIcon, Lock, Smile, Users, X } from 'lucide-react';
import { IMG_COVER_BANNER, IMG_POST_COFFEE, IMG_POST_MOUNTAIN } from '../data/mockData';
import { PostItem, UserProfile } from '../types/facebook';
import { Avatar } from './Avatar';

interface CreatePostModalProps {
  isOpen: boolean;
  currentUser: UserProfile;
  initialMode?: 'text' | 'photo' | 'feeling';
  onClose: () => void;
  onPublish: (post: Omit<PostItem, 'id' | 'reactions' | 'comments' | 'shares'>) => void;
}

const BACKGROUNDS = [
  { id: 'none', label: 'Default', style: '' },
  { id: 'pink', label: 'Velvet Rose', style: 'linear-gradient(135deg, #A8245B 0%, #6B1339 100%)' },
  { id: 'emerald', label: 'Forest Teal', style: 'linear-gradient(135deg, #0F766E 0%, #115E59 100%)' },
  { id: 'sunset', label: 'Warm Sunset', style: 'linear-gradient(135deg, #EA580C 0%, #B91C1C 100%)' },
  { id: 'slate', label: 'Charcoal', style: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)' },
];

const FEELINGS = [
  'feeling happy',
  'feeling grateful',
  'feeling inspired',
  'drinking coffee',
  'traveling to Hunza',
  'coding something new',
];

const PRESET_PHOTOS = [
  { label: 'Mountain Valley', url: IMG_POST_MOUNTAIN },
  { label: 'Coffee Desk', url: IMG_POST_COFFEE },
  { label: 'Coastal Sunset', url: IMG_COVER_BANNER },
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  currentUser,
  initialMode = 'text',
  onClose,
  onPublish,
}) => {
  const [content, setContent] = useState('');
  const [audience, setAudience] = useState<'Public' | 'Friends' | 'Only me'>('Public');
  const [selectedBg, setSelectedBg] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [feeling, setFeeling] = useState<string>('');
  const [showPhotoTools, setShowPhotoTools] = useState(initialMode === 'photo');
  const [showFeelingTools, setShowFeelingTools] = useState(initialMode === 'feeling');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedImage(reader.result);
        setSelectedBg('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !selectedImage) return;

    onPublish({
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorInitials: currentUser.initials,
      authorBg: currentUser.avatarBg,
      verified: currentUser.verified,
      timestamp: 'Just now',
      audience,
      feeling: feeling || undefined,
      content: content.trim(),
      image: selectedImage,
      imageAlt: selectedImage ? 'Shared user photograph' : undefined,
      backgroundStyle: !selectedImage && selectedBg ? selectedBg : undefined,
    });

    setContent('');
    setSelectedBg('');
    setSelectedImage(undefined);
    setFeeling('');
    onClose();
  };

  const canSubmit = content.trim().length > 0 || Boolean(selectedImage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Create post"
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-[520px] bg-white dark:bg-[#1D191D] rounded-xl shadow-2xl border border-[#E4E6EB] dark:border-[#30282E] overflow-hidden">
        {/* Modal Header */}
        <div className="relative h-14 flex items-center justify-center border-b border-[#E4E6EB] dark:border-[#30282E] px-4">
          <h2 className="text-lg font-bold text-[#050505] dark:text-[#E4E6EB]">Create post</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-3 w-9 h-9 rounded-full bg-[#E4E6EB] dark:bg-[#3A3B3C] hover:bg-[#D8DADF] dark:hover:bg-[#4E4F50] text-[#65676B] dark:text-[#E4E6EB] flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Author + Audience */}
          <div className="flex items-center gap-3">
            <Avatar
              src={currentUser.avatar}
              name={currentUser.name}
              initials={currentUser.initials}
              bgColor={currentUser.avatarBg}
              size="md"
            />
            <div>
              <p className="text-sm font-semibold text-[#050505] dark:text-[#E4E6EB]">
                {currentUser.name}
                {feeling && (
                  <span className="font-normal text-[#65676B] dark:text-[#B0B3B8]">
                    {' '}— {feeling}
                  </span>
                )}
              </p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setAudience((prev) =>
                      prev === 'Public' ? 'Friends' : prev === 'Friends' ? 'Only me' : 'Public'
                    )
                  }
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E4E6EB] dark:bg-[#3A3B3C] text-xs font-semibold text-[#050505] dark:text-[#E4E6EB] hover:brightness-95"
                >
                  {audience === 'Public' && <Globe className="w-3 h-3" />}
                  {audience === 'Friends' && <Users className="w-3 h-3" />}
                  {audience === 'Only me' && <Lock className="w-3 h-3" />}
                  <span>{audience}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Textarea */}
          <div
            className={`rounded-xl transition ${
              selectedBg && !selectedImage ? 'p-6 min-h-[180px] flex items-center justify-center' : ''
            }`}
            style={selectedBg && !selectedImage ? { background: selectedBg } : undefined}
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={selectedImage ? 3 : 4}
              placeholder={`What's on your mind, ${currentUser.name.split(' ')[0]}?`}
              className={`w-full resize-none bg-transparent focus:outline-none ${
                selectedBg && !selectedImage
                  ? 'text-center text-xl font-bold text-white placeholder:text-white/75'
                  : 'text-[17px] text-[#050505] dark:text-[#E4E6EB] placeholder:text-[#65676B] dark:placeholder:text-[#B0B3B8]'
              }`}
            />
          </div>

          {/* Background Color Picker (only when no photo) */}
          {!selectedImage && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#65676B] dark:text-[#B0B3B8]">Card style:</span>
              <div className="flex items-center gap-1.5">
                {BACKGROUNDS.map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    title={bg.label}
                    aria-label={bg.label}
                    onClick={() => setSelectedBg(bg.style)}
                    className={`w-6 h-6 rounded-md border transition ${
                      selectedBg === bg.style
                        ? 'ring-2 ring-[#A8245B] ring-offset-1 border-white'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                    style={{ background: bg.style || '#F0F2F5' }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Selected Photo Preview */}
          {selectedImage && (
            <div className="relative rounded-xl overflow-hidden border border-[#E4E6EB] dark:border-[#30282E] max-h-[240px]">
              <img
                src={selectedImage}
                alt="Selected upload"
                referrerPolicy="no-referrer"
                className="w-full max-h-[240px] object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedImage(undefined)}
                aria-label="Remove photo"
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Photo Picker Drawer */}
          {showPhotoTools && !selectedImage && (
            <div className="p-3 rounded-xl border border-[#CED0D4] dark:border-[#30282E] bg-[#F7F8FA] dark:bg-[#18191A] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#050505] dark:text-[#E4E6EB]">
                  Upload or pick a photo
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg bg-[#A8245B] text-white text-xs font-semibold hover:bg-[#881847]"
                >
                  Choose from device
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {PRESET_PHOTOS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setSelectedImage(p.url);
                      setSelectedBg('');
                    }}
                    className="group relative h-16 rounded-lg overflow-hidden border border-black/10"
                  >
                    <img
                      src={p.url}
                      alt={p.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Feeling Drawer */}
          {showFeelingTools && (
            <div className="p-3 rounded-xl border border-[#CED0D4] dark:border-[#30282E] bg-[#F7F8FA] dark:bg-[#18191A]">
              <p className="text-xs font-semibold text-[#050505] dark:text-[#E4E6EB] mb-2">
                How are you feeling?
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FEELINGS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFeeling((prev) => (prev === item ? '' : item))}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      feeling === item
                        ? 'bg-[#A8245B] text-white'
                        : 'bg-white dark:bg-[#3A3B3C] text-[#050505] dark:text-[#E4E6EB] border border-[#E4E6EB] dark:border-[#4E4F50]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Post Toolbar */}
          <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-[#CED0D4] dark:border-[#30282E]">
            <span className="text-sm font-semibold text-[#050505] dark:text-[#E4E6EB]">
              Add to your post
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowPhotoTools((v) => !v)}
                aria-label="Add photo"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  showPhotoTools ? 'bg-[#F9EBF1] dark:bg-[#3A1E2D]' : 'hover:bg-[#F0F2F5] dark:hover:bg-[#3A3B3C]'
                }`}
              >
                <ImageIcon className="w-5 h-5 text-[#45BD62]" />
              </button>
              <button
                type="button"
                onClick={() => setShowFeelingTools((v) => !v)}
                aria-label="Add feeling"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  showFeelingTools ? 'bg-[#F9EBF1] dark:bg-[#3A1E2D]' : 'hover:bg-[#F0F2F5] dark:hover:bg-[#3A3B3C]'
                }`}
              >
                <Smile className="w-5 h-5 text-[#F7B928]" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full h-10 rounded-lg bg-[#A8245B] hover:bg-[#881847] disabled:bg-[#E4E6EB] dark:disabled:bg-[#3A3B3C] disabled:text-[#BCC0C4] text-white text-sm font-semibold transition"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};
