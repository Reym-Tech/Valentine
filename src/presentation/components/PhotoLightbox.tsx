/**
 * PRESENTATION LAYER - Lightbox Component
 * 
 * A lightbox is a modal overlay that displays a full-size photo
 * with additional controls and information.
 * 
 * This component shows:
 * - Full-size photo
 * - Photo title and category
 * - Navigation between photos
 * - Favorite button
 * - Close button
 */

import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import type { Photo } from '@models';
import { getCategoryLabel, formatDate, getCategoryColor } from '@utils/helpers';

interface PhotoLightboxProps {
  /** The photo to display in full size */
  photo: Photo;
  /** All photos in the gallery (for navigation) */
  allPhotos: Photo[];
  /** Callback to close the lightbox */
  onClose: () => void;
  /** Callback to select the next photo */
  onNextPhoto: (photo: Photo) => void;
  /** Callback to select the previous photo */
  onPreviousPhoto: (photo: Photo) => void;
  /** Callback to toggle favorite status */
  onToggleFavorite: (photoId: string) => void;
}

/**
 * PhotoLightbox Component
 * 
 * Creates an immersive full-screen photo viewing experience.
 * Features:
 * - Navigate with arrow buttons or keyboard
 * - Close with button or ESC key
 * - View photo metadata
 * - Toggle favorite
 */
export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photo,
  allPhotos,
  onClose,
  onNextPhoto,
  onPreviousPhoto,
  onToggleFavorite,
}) => {
  /**
   * Keyboard navigation effect
   * 
   * useEffect runs side effects (like event listeners) separately from rendering.
   * The empty dependency array [] means this runs only once when component mounts,
   * and cleanup runs when it unmounts.
   */
  useEffect(() => {
    /**
     * Handle keyboard events
     * 
     * - ArrowRight: Go to next photo
     * - ArrowLeft: Go to previous photo
     * - Escape: Close lightbox
     */
    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = allPhotos.findIndex((p) => p.id === photo.id);

      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          const nextIndex = (currentIndex + 1) % allPhotos.length;
          onNextPhoto(allPhotos[nextIndex]);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          const prevIndex = (currentIndex - 1 + allPhotos.length) % allPhotos.length;
          onPreviousPhoto(allPhotos[prevIndex]);
          break;
        case 'Escape':
          onClose();
          break;
      }
    };

    // Add the event listener
    window.addEventListener('keydown', handleKeyDown);

    // Return cleanup function (runs on unmount)
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo.id, allPhotos, onNextPhoto, onPreviousPhoto, onClose]);

  /**
   * Calculate current photo index for display
   */
  const currentIndex = allPhotos.findIndex((p) => p.id === photo.id);
  const nextIndex = (currentIndex + 1) % allPhotos.length;
  const prevIndex = (currentIndex - 1 + allPhotos.length) % allPhotos.length;

  return (
    /**
     * Modal overlay - full screen dark background
     * 
     * fixed: Position relative to viewport (stays in place when scrolling)
     * inset-0: Stretch to fill entire screen (top:0, right:0, bottom:0, left:0)
     * z-50: Stack above other elements
     * bg-black/80: Semi-transparent black background
     * flex: Make children flex items
     * items-center, justify-center: Center content both ways
     */
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-fadeIn">
      {/* Main lightbox container */}
      <div className="relative w-full h-full max-w-6xl max-h-5xl flex flex-col md:flex-row gap-4">
        {/* Close button - positioned in top right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors"
          aria-label="Close lightbox"
        >
          <X size={24} className="text-white" />
        </button>

        {/* Photo display area */}
        <div className="flex-1 flex items-center justify-center min-h-screen md:min-h-0 bg-black/50 rounded-lg overflow-hidden">
          <img
            src={photo.url}
            alt={photo.title}
            className="w-full h-full object-contain max-h-screen md:max-h-96"
          />
        </div>

        {/* Info panel - shows metadata and controls */}
        <div className="w-full md:w-80 bg-white/10 backdrop-blur rounded-lg p-6 text-white flex flex-col justify-between md:max-h-96">
          {/* Top section - title and category */}
          <div>
            <h2 className="text-2xl font-bold mb-2">{photo.title}</h2>

            {/* Category badge */}
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(photo.category)} mb-4`}>
              {getCategoryLabel(photo.category)}
            </div>

            {/* Photo metadata */}
            <div className="space-y-2 text-sm text-gray-200">
              <p>
                <span className="font-semibold">Uploaded:</span> {formatDate(photo.uploadedAt)}
              </p>
              <p>
                <span className="font-semibold">Photo:</span> {currentIndex + 1} of{' '}
                {allPhotos.length}
              </p>
            </div>
          </div>

          {/* Bottom section - buttons */}
          <div className="space-y-3">
            {/* Favorite button */}
            <button
              onClick={() => onToggleFavorite(photo.id)}
              className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold transition-all ${
                photo.isFavorite
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-white/20 hover:bg-white/30 text-white'
              }`}
            >
              <Heart size={18} fill={photo.isFavorite ? 'currentColor' : 'none'} />
              {photo.isFavorite ? 'Already Favorite' : 'Add to Favorites'}
            </button>

            {/* Navigation buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => onPreviousPhoto(allPhotos[prevIndex])}
                className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <ChevronLeft size={18} />
                Previous
              </button>
              <button
                onClick={() => onNextPhoto(allPhotos[nextIndex])}
                className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Next
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
