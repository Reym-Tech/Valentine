/**
 * INFRASTRUCTURE LAYER - Utilities
 * 
 * Utilities are helper functions that perform common operations
 * like date formatting, string manipulation, or calculations.
 * 
 * These are pure functions - they have no side effects and
 * always return the same output for the same input.
 */

/**
 * Format a date to a readable string
 * 
 * Converts Date objects to human-readable format
 * Example: new Date('2024-02-14') → 'Feb 14, 2024'
 * 
 * @param date The date to format
 * @returns Formatted date string
 */
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

/**
 * Get category display name
 * 
 * Converts category identifiers to user-friendly labels
 * Example: 'playful' → 'Playful'
 * 
 * @param category The category key
 * @returns Human-readable category name
 */
export const getCategoryLabel = (
  category: 'all' | 'playful' | 'cute' | 'romantic' | 'fun'
): string => {
  const labels: Record<string, string> = {
    all: 'All Photos',
    playful: 'Playful',
    cute: 'Cute',
    romantic: 'Romantic',
    fun: 'Fun',
  };
  return labels[category] || 'Unknown';
};

/**
 * Get category color for UI display
 * 
 * Returns Tailwind color classes for different categories
 * This keeps styling logic centralized and easy to update
 * 
 * @param category The category to get color for
 * @returns Tailwind color class string
 */
export const getCategoryColor = (
  category: 'playful' | 'cute' | 'romantic' | 'fun'
): string => {
  const colors: Record<string, string> = {
    playful: 'bg-yellow-100 text-yellow-800',
    cute: 'bg-pink-100 text-pink-800',
    romantic: 'bg-red-100 text-red-800',
    fun: 'bg-purple-100 text-purple-800',
  };
  return colors[category] || 'bg-gray-100 text-gray-800';
};

/**
 * Get category icon name
 * 
 * Returns icon identifiers used with lucide-react
 * This allows us to match visual icons to categories
 * 
 * @param category The category to get icon for
 * @returns Icon name for use with lucide-react
 */
export const getCategoryIcon = (
  category: 'playful' | 'cute' | 'romantic' | 'fun'
): string => {
  const icons: Record<string, string> = {
    playful: 'Laugh',
    cute: 'Heart',
    romantic: 'Flame',
    fun: 'Sparkles',
  };
  return icons[category] || 'Image';
};

/**
 * Debounce function
 * 
 * Prevents a function from being called too frequently.
 * Useful for search input or window resize events.
 * 
 * Example: Waiting for user to stop typing before searching
 * 
 * @param func Function to debounce
 * @param delay Milliseconds to wait before calling the function
 * @returns Debounced version of the function
 */
export const debounce = <T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    // Clear any existing timeout
    clearTimeout(timeoutId);
    
    // Set a new timeout that calls the function after delay
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

/**
 * Check if value is empty
 * 
 * Utility to validate if a value is null, undefined, empty string, or empty array
 * Helps reduce verbose null checks in components
 * 
 * @param value Value to check
 * @returns True if value is considered empty
 */
export const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
};
