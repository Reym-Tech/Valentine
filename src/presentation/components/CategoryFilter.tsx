/**
 * PRESENTATION LAYER - Category Filter Component
 * 
 * Filter buttons allow users to view photos by category.
 * This component renders a group of filter buttons.
 */

import React from 'react';
import { getCategoryLabel } from '@utils/helpers';
import type { GalleryState } from '@models';

/**
 * Props for the CategoryFilter component
 */
interface CategoryFilterProps {
  /** Currently active filter category */
  activeCategory: GalleryState['filterCategory'];
  /** Callback when a filter is clicked */
  onFilterChange: (category: GalleryState['filterCategory']) => void;
}

/**
 * CategoryFilter Component
 * 
 * Renders horizontal scrollable filter buttons.
 * The active filter is highlighted.
 * 
 * Categories available:
 * - all: Show all photos
 * - playful: Funny, joke-worthy photos
 * - cute: Adorable, sweet photos
 * - romantic: Romantic, intimate photos
 * - fun: Fun, energetic photos
 */
export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onFilterChange,
}) => {
  /**
   * All available categories
   * 
   * This array defines what filter buttons we show.
   */
  const categories: Array<GalleryState['filterCategory']> = [
    'all',
    'playful',
    'cute',
    'romantic',
    'fun',
  ];

  return (
    /**
     * Container for filter buttons
     * 
     * gap-2: Space between buttons
     * flex: Make children sit horizontally
     * overflow-x-auto: Allow scrolling on mobile
     * pb-2: Add padding at bottom for scrollbar
     */
    <div className="flex gap-2 overflow-x-auto py-4 px-4 md:px-6 scrollbar-hide">
      {categories.map((category) => {
        /**
         * Determine if this button is active
         * 
         * Active buttons have different styling to show they're selected.
         */
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onFilterChange(category)}
            className={`
              whitespace-nowrap px-4 py-2 rounded-full font-semibold
              transition-all duration-200
              text-sm md:text-base
              ${
                isActive
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white scale-105'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }
            `}
          >
            {getCategoryLabel(category)}
          </button>
        );
      })}
    </div>
  );
};
