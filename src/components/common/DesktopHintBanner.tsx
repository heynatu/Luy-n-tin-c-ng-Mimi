import React from 'react';
import { Monitor } from 'lucide-react';

interface DesktopHintBannerProps {
  message?: string;
}

/**
 * Displays a gentle, friendly notice on very small mobile viewports
 * when an exercise works best with a physical desktop/laptop keyboard or mouse.
 */
export const DesktopHintBanner: React.FC<DesktopHintBannerProps> = ({
  message = 'Bài tập này thực hành tốt nhất trên máy tính hoặc laptop có bàn phím và chuột rời nhé!',
}) => {
  return (
    <div className="mb-4 flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 md:hidden">
      <Monitor size={20} className="shrink-0 text-amber-600" />
      <span>{message}</span>
    </div>
  );
};
