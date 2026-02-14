/**
 * Component Barrel Export
 * 
 * A barrel export (index file) re-exports components from a single location.
 * This allows cleaner imports:
 * 
 * Instead of: import { PhotoCard } from '../components/PhotoCard.tsx'
 * We write:  import { PhotoCard } from '@components'
 * 
 * This makes imports shorter and refactoring easier (moving files doesn't
 * break imports since we only import from the barrel).
 */

export { PhotoCard } from './PhotoCard';
export { PhotoLightbox } from './PhotoLightbox';
export { CategoryFilter } from './CategoryFilter';
