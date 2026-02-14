/**
 * DOMAIN LAYER - Models & Entities
 * 
 * The domain layer contains the core business logic and data models.
 * These are pure TypeScript classes/interfaces that don't depend on any framework.
 * 
 * In Clean Architecture, domain is the innermost circle and shouldn't know about
 * outer layers (presentation, infrastructure, or framework dependencies).
 */

/**
 * Gallery Photo Model
 * 
 * This represents the structure of a photo in our gallery.
 * All photos follow this contract.
 * 
 * Properties:
 * - id: Unique identifier for the photo
 * - url: The image URL or path
 * - title: Brief title/caption for the photo
 * - category: Type of photo (e.g., 'playful', 'cute', 'romantic')
 * - uploadedAt: When the photo was added
 * - isFavorite: Whether it's marked as favorite
 */
export interface Photo {
  id: string;
  url: string;
  title: string;
  category: 'playful' | 'cute' | 'romantic' | 'fun';
  uploadedAt: Date;
  isFavorite: boolean;
}

/**
 * Gallery State Model
 * 
 * This represents the overall state of the gallery application.
 * It's the "View Model" that holds all data needed by the UI.
 */
export interface GalleryState {
  photos: Photo[];
  selectedPhotoId: string | null;
  filterCategory: 'all' | Photo['category'];
  favorites: string[];
  isLoading: boolean;
}
