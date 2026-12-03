import React, { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  initials: string;
  bgColor?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isOnline?: boolean;
  ring?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'w-7 h-7 text-[11px]',
  sm: 'w-9 h-9 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-32 h-32 sm:w-40 sm:h-40 text-3xl',
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  initials,
  bgColor = '#A8245B',
  size = 'md',
  isOnline = false,
  ring = false,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative inline-flex shrink-0 select-none ${className}`}>
      {src && !imgFailed ? (
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${SIZE_CLASSES[size]} rounded-full object-cover ${
            ring ? 'ring-3 ring-[#A8245B] ring-offset-2 ring-offset-white dark:ring-offset-[#242526]' : 'border border-black/10 dark:border-white/10'
          }`}
        />
      ) : (
        <div
          style={{ backgroundColor: bgColor }}
          aria-label={name}
          className={`${SIZE_CLASSES[size]} rounded-full flex items-center justify-center font-semibold text-white tracking-tight ${
            ring ? 'ring-3 ring-[#A8245B] ring-offset-2 ring-offset-white dark:ring-offset-[#242526]' : ''
          }`}
        >
          {initials}
        </div>
      )}
      {isOnline && (
        <span
          title="Active now"
          className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#31A24C] border-2 border-white dark:border-[#242526]"
        />
      )}
    </div>
  );
};
