'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface propsType {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const Lightbox = (props: propsType) => {
  const { images, index, title, onClose, onNavigate } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    return () => {
      previouslyFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (images.length === 0) return;
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft')
        onNavigate((index - 1 + images.length) % images.length);

      if (e.key === 'Tab' && containerRef.current) {
        const focusable = containerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [index, images.length, onClose, onNavigate]);

  return (
    <div
      className="lightbox"
      onClick={onClose}
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="lightbox__bar">
        <span className="issue-key lightbox__title">{title}</span>
        <span className="lightbox__count">
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="닫기"
          ref={closeButtonRef}
        >
          ✕
        </button>
      </div>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        aria-label="이전 이미지"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index - 1 + images.length) % images.length);
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className="lightbox__image-wrap">
        <Image
          src={images[index]}
          alt={`${title} 스크린샷 ${index + 1}`}
          fill
          sizes="100vw"
          className="lightbox__image"
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        aria-label="다음 이미지"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index + 1) % images.length);
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
};
