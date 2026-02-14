/**
 * APPLICATION LAYER - Controllers & Business Logic
 * 
 * The application layer contains the business logic that orchestrates
 * between the domain models and the presentation.
 * 
 * Controllers handle:
 * - Operations on data (add, update, filter)
 * - State management logic
 * - Business rules
 * 
 * This layer doesn't know about React or UI details,
 * making it reusable and testable.
 */

import type { Photo, GalleryState } from '@models';

/**
 * Gallery Controller
 * 
 * Handles all business logic for the gallery feature.
 * Think of it as the "brain" of the gallery that processes operations.
 */
export class GalleryController {
  /**
   * Initialize gallery state with sample photos
   * 
   * In a real app, this would load from a backend API.
   * For now, we return mock data (you can process actual photos later).
   * 
   * @returns Initial gallery state with photos
   */
  static initializeGallery(): GalleryState {
    // Sample photo data - replace with real photos
    const samplePhotos: Photo[] = [
      {
        id: '1',
        url: '/public/images/pekeSmile.jpg',
        title: 'Perfect Smile',
        category: 'cute',
        uploadedAt: new Date('2024-02-01'),
        isFavorite: true,
      },
      {
        id: '2',
        url: '/public/images/tabian.jpg',
        title: 'Funny Moments',
        category: 'playful',
        uploadedAt: new Date('2024-02-05'),
        isFavorite: false,
      },
      {
        id: '3',
        url: '/public/images/SHSDefense.jpg',
        title: 'In Love',
        category: 'romantic',
        uploadedAt: new Date('2024-02-10'),
        isFavorite: true,
      },
      {
        id: '4',
        url: '/public/images/dakogKaon.jpg',
        title: 'Happy Times',
        category: 'fun',
        uploadedAt: new Date('2024-02-12'),
        isFavorite: false,
      },
    ];

    return {
      photos: samplePhotos,
      selectedPhotoId: null,
      filterCategory: 'all',
      favorites: samplePhotos
        .filter((photo: Photo) => photo.isFavorite)
        .map((photo: Photo) => photo.id),
      isLoading: false,
    };
  }

  /**
   * Toggle favorite status for a photo
   * 
   * Business logic: If a photo is already favorite, remove it from favorites.
   * If not, add it to favorites.
   * 
   * @param state Current gallery state
   * @param photoId ID of the photo to toggle
   * @returns Updated gallery state
   */
  static toggleFavorite(
    state: GalleryState,
    photoId: string
  ): GalleryState {
    const isFavorite = state.favorites.includes(photoId);
    
    return {
      ...state,
      favorites: isFavorite
        ? state.favorites.filter((id) => id !== photoId)
        : [...state.favorites, photoId],
      // Update the photo's isFavorite flag
      photos: state.photos.map((photo: Photo) =>
        photo.id === photoId
          ? { ...photo, isFavorite: !photo.isFavorite }
          : photo
      ),
    };
  }

  /**
   * Filter photos by category
   * 
   * Shows only photos from the selected category,
   * or all photos if 'all' is selected.
   * 
   * @param state Current gallery state
   * @param category Category to filter by
   * @returns Updated gallery state with filter applied
   */
  static filterByCategory(
    state: GalleryState,
    category: GalleryState['filterCategory']
  ): GalleryState {
    return {
      ...state,
      filterCategory: category,
      selectedPhotoId: null, // Reset selected photo when filtering
    };
  }

  /**
   * Select a photo to view in detail
   * 
   * @param state Current gallery state
   * @param photoId ID of the photo to select
   * @returns Updated gallery state
   */
  static selectPhoto(state: GalleryState, photoId: string): GalleryState {
    return {
      ...state,
      selectedPhotoId: photoId,
    };
  }

  /**
   * Get filtered photos based on current filter
   * 
   * Helper method that returns only the photos matching
   * the current category filter.
   * 
   * @param state Current gallery state
   * @returns Array of filtered photos
   */
  static getFilteredPhotos(state: GalleryState): Photo[] {
    return state.filterCategory === 'all'
      ? state.photos
      : state.photos.filter((photo: Photo) => photo.category === state.filterCategory);
  }

  /**
   * Add a new photo to the gallery
   * 
   * This would typically be called when a user uploads a new photo.
   * In the real app, this would also save to a backend.
   * 
   * @param state Current gallery state
   * @param photo New photo to add
   * @returns Updated gallery state
   */
  static addPhoto(state: GalleryState, photo: Photo): GalleryState {
    return {
      ...state,
      photos: [...state.photos, photo],
    };
  }
}
