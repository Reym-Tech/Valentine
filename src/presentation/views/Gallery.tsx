/**
 * PRESENTATION LAYER - Gallery View
 * 
 * A view is a page or screen that combines multiple components
 * and orchestrates their interactions using state from hooks.
 * 
 * The Gallery view is the main page that:
 * - Uses the useGallery hook for state
 * - Renders filter buttons
 * - Displays the photo grid
 * - Shows the lightbox when a photo is selected
 */

import React from 'react';
import { Heart } from 'lucide-react';
import { PhotoCard, PhotoLightbox, CategoryFilter } from '@components';
import { useGallery } from '@hooks/useGallery';
import type { Photo } from '@models';

/**
 * Gallery View Component
 * 
 * This is the root component for the gallery feature.
 * It manages the overall layout and orchestrates all child components.
 */
export const Gallery: React.FC = () => {
  /**
   * Initialize gallery state and actions from our custom hook
   * 
   * This hook returns:
   * - state: Current gallery state (photos, filters, selections)
   * - filteredPhotos: Photos matching current filter
   * - selectedPhoto: The currently selected photo (if any)
   * - Action functions: toggleFavorite, filterByCategory, selectPhoto, etc.
   */
  const {
    state,
    filteredPhotos,
    selectedPhoto,
    toggleFavorite,
    filterByCategory,
    selectPhoto,
    deselectPhoto,
  } = useGallery();

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      {/* Header section */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Title with emoji-free professional design */}
          <div className="mb-2">
            <h1 className="text-4xl font-bold text-gray-900 mb-1">
              Our Memories
            </h1>
            <p className="text-gray-600 text-lg">
              A collection of moments with you
            </p>
          </div>

          {/* Favorite count*/}
          <div className="flex items-center gap-2 text-gray-700 mt-4">
            <Heart size={18} className="text-red-500" fill="currentColor" />
            <span className="font-semibold">
              {state.favorites.length} favorited
            </span>
          </div>
        </div>
      </header>

      {/* Category filter buttons */}
      <CategoryFilter
        activeCategory={state.filterCategory}
        onFilterChange={filterByCategory}
      />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Show message if no photos match the filter */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No photos in this category yet. Try another filter or come back later!
            </p>
          </div>
        ) : (
          /**
           * Photo grid layout
           * 
           * CSS Grid automatically adjusts columns based on screen size:
           * - Mobile (default): 1 column
           * - Tablets (sm): 2 columns
           * - Small screens (md): 3 columns
           * - Large screens (lg): 4 columns
           * 
           * gap-4: Space between grid items
           * auto-rows-max: Rows size based on content
           */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-slideUp">
            {filteredPhotos.map((photo: Photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                onSelect={selectPhoto}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </main>

      {/* Lightbox modal - only rendered if a photo is selected */}
      {selectedPhoto && (
        <PhotoLightbox
          photo={selectedPhoto}
          allPhotos={state.photos}
          onClose={deselectPhoto}
          onNextPhoto={(photo: Photo) => selectPhoto(photo.id)}
          onPreviousPhoto={(photo: Photo) => selectPhoto(photo.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
};
