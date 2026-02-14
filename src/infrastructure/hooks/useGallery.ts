/**
 * INFRASTRUCTURE LAYER - Custom Hooks
 * 
 * React hooks encapsulate stateful logic and side effects.
 * Custom hooks are functions that use React hooks to provide reusable logic.
 * 
 * This custom hook manages the gallery state and provides
 * easy-to-use functions for components to interact with the state.
 */

import { useState, useCallback } from 'react';
import type { GalleryState, Photo } from '@models';
import { GalleryController } from '@controllers';

/**
 * Custom Hook: useGallery
 * 
 * This hook provides the state and actions for the gallery feature.
 * It's a "container" that holds the state and operations together.
 * 
 * Benefits:
 * - Logic is separated from the view (components)
 * - Easy to test the state logic independently
 * - Can be reused in multiple components
 * - Keeps components focused on rendering
 * 
 * @returns Object with gallery state and action functions
 */
export const useGallery = () => {
  /**
   * useState: React hook for managing component state
   * 
   * Initialized with the gallery controller's initial state.
   * This creates the state and a function to update it.
   */
  const [state, setState] = useState<GalleryState>(() =>
    GalleryController.initializeGallery()
  );

  /**
   * useCallback: React hook that memoizes function definitions
   * 
   * Memoization prevents unnecessary re-renders of child components
   * by ensuring the function reference doesn't change unless dependencies change.
   * 
   * This action toggles a photo's favorite status
   */
  const toggleFavorite = useCallback((photoId: string) => {
    setState((prevState: GalleryState) => GalleryController.toggleFavorite(prevState, photoId));
  }, []);

  /**
   * Filter photos by category
   * 
   * When the filter is applied:
   * 1. The state's filterCategory is updated
   * 2. The selected photo is cleared (so lightbox closes)
   * 3. Gallery shows only photos matching the category
   */
  const filterByCategory = useCallback(
    (category: GalleryState['filterCategory']) => {
      setState((prevState: GalleryState) =>
        GalleryController.filterByCategory(prevState, category)
      );
    },
    []
  );

  /**
   * Select a photo to display in the lightbox
   * 
   * Stores the ID of the selected photo so we can show it in full view
   */
  const selectPhoto = useCallback((photoId: string) => {
    setState((prevState: GalleryState) => GalleryController.selectPhoto(prevState, photoId));
  }, []);

  /**
   * Deselect the current photo (close lightbox)
   * 
   * Sets selectedPhotoId back to null, triggering lightbox to close
   */
  const deselectPhoto = useCallback(() => {
    setState((prevState: GalleryState) => ({
      ...prevState,
      selectedPhotoId: null,
    }));
  }, []);

  /**
   * Add a new photo to the gallery
   * 
   * In a real app, this would also upload the photo to a server
   */
  const addPhoto = useCallback((photo: Photo) => {
    setState((prevState: GalleryState) => GalleryController.addPhoto(prevState, photo));
  }, []);

  /**
   * Get filtered photos based on current filter
   */
  const filteredPhotos = GalleryController.getFilteredPhotos(state);

  /**
   * Get the currently selected photo object (not just ID)
   * 
   * Searches the photos array for the selected photo
   * Returns undefined if nothing is selected
   */
  const selectedPhoto = state.photos.find(
    (photo) => photo.id === state.selectedPhotoId
  );

  /**
   * Return all state and action functions as an object
   * 
   * This makes it easy for components to use:
   * const { state, selectPhoto, toggleFavorite, ... } = useGallery();
   */
  return {
    state,
    filteredPhotos,
    selectedPhoto,
    toggleFavorite,
    filterByCategory,
    selectPhoto,
    deselectPhoto,
    addPhoto,
  };
};
