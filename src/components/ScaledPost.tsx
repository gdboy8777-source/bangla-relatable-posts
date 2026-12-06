import React, { useEffect, useRef, useState } from 'react';
import { Post } from '../post/Post';
import { H, W } from '../post/types';
import type { PostData } from '../post/types';

export const ScaledPost: React.FC<{ post: PostData; lazy?: boolean; className?: string }> = ({ post, lazy = true, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  const [visible, setVisible] = useState(!lazy);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    setScale(el.clientWidth / W);
    let io: IntersectionObserver | undefined;
    if (lazy) {
      io = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && setVisible(true)),
        { rootMargin: '300px' },
      );
      io.observe(el);
    }
    return () => {
      ro.disconnect();
      io?.disconnect();
    };
  }, [lazy]);

  return (
    <div ref={ref} className={`relative w-full overflow-hidden bg-[#FAF1E6] ${className ?? ''}`} style={{ aspectRatio: `${W}/${H}` }}>
      {visible && (
        <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', left: 0, top: 0 }}>
          <Post post={post} />
        </div>
      )}
    </div>
  );
};
