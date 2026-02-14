/**
 * PRESENTATION LAYER - Components
 * 
 * Components are the building blocks of the UI.
 * They should be:
 * - Pure: Always render the same for the same props
 * - Reusable: Used in multiple places
 * - Focused: Do one thing well
 * - Props-driven: All data comes from props, not global state
 * 
 * This component displays a single photo thumbnail
 */

import React from 'react';
import { Heart } from 'lucide-react';
import type { Photo } from '@models';
import { getCategoryColor, getCategoryLabel } from '@utils/helpers';

/**
 * Props interface for PhotoCard
 * 
 * Using interfaces to define props makes the component's interface clear
 * and provides TypeScript type checking. IDEs can help autocomplete these props.
 */
interface PhotoCardProps {
  /** The photo data to display */
  photo: Photo;
  /** Callback when the photo is clicked */
  onSelect: (photoId: string) => void;
  /** Callback when the heart/favorite button is clicked */
  onToggleFavorite: (photoId: string) => void;
}

/**
 * PhotoCard Component
 * 
 * Renders a photo thumbnail with:
 * - Image display
 * - Category badge
 * - Favorite button (heart icon)
 * - Hover effects and animations
 * 
 * This is a presentational component - it only receives data via props
 * and calls callback functions when actions happen.
 */
export const PhotoCard: React.FC<PhotoCardProps> = ({
  photo,
  onSelect,
  onToggleFavorite,
}) => {
  /**
   * Handle favorite button click
   * 
   * We use stopPropagation to prevent the photo selection event
   * from triggering when the user clicks the heart button.
   * This way, only the favorite action happens, not both.
   */
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(photo.id);
  };

  return (
    /**
     * Container with hover effects
     * 
     * Classes explained:
     * - group: Enables child elements to react to parent hover
     * - relative: Allows content to overlap (e.g., favorite button on top)
     * - cursor-pointer: Shows this element is clickable
     * - overflow-hidden: Cuts off corners to match rounded-lg radius
     * - rounded-lg: Curved corners
     * - hover:shadow-xl: Larger shadow on hover for depth
     * - transition-all: Smoothly animate property changes
     * - duration-300: Animation takes 300ms
     */
    <div
      className="group relative cursor-pointer overflow-hidden rounded-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      onClick={() => onSelect(photo.id)}
    >
      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-200 aspect-square">
        {/* The actual image */}
        <img
          src={photo.url}
          alt={photo.title}
          className="w-full h-full object-cover"
          loading="lazy" // Lazy loading improves performance
        />

        {/* Dark overlay on hover - helps readability of text on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
      </div>

      {/* Category badge - positioned absolutely so it overlays the image */}
      <div
        className={`
          absolute top-2 left-2
          px-2 py-1 rounded text-xs font-semibold
          ${getCategoryColor(photo.category)}
          opacity-75 group-hover:opacity-100 transition-opacity
        `}
      >
        {getCategoryLabel(photo.category)}
      </div>

      {/* Favorite button - positioned in the top right */}
      <button
        onClick={handleFavoriteClick}
        className={`
          absolute top-2 right-2
          p-2 rounded-full transition-all duration-300
          ${
            photo.isFavorite
              ? 'bg-red-500 text-white scale-100'
              : 'bg-white/80 text-gray-400 scale-75 group-hover:scale-100'
          }
          hover:scale-110 active:scale-95
        `}
        aria-label="Add to favorites"
      >
        {/* Heart icon from lucide-react */}
        <Heart size={18} fill={photo.isFavorite ? 'currentColor' : 'none'} />
      </button>

      {/* Title displayed on hover */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-white font-semibold text-sm">{photo.title}</p>
      </div>
    </div>
  );
};
