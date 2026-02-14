/**
 * ARCHITECTURE OVERVIEW
 * 
 * This document explains the overall architecture and design patterns
 * used in this Valentine Gallery project.
 */

/**
 * CLEAN ARCHITECTURE LAYERS
 * 
 * Clean Architecture organizes code into concentric layers,
 * where inner layers don't depend on outer layers.
 * This makes code reusable, testable, and maintainable.
 * 
 * Layer 4: FRAMEWORK & EXTERNAL LIBRARIES (Outer)
 *   ├─ React, Vue, Angular, etc.
 *   └─ HTTP clients, database drivers
 *   
 * Layer 3: PRESENTATION (UI & Controllers)
 *   ├─ React Components
 *   └─ Event handlers, styling
 *   
 * Layer 2: APPLICATION (Business Logic & Use Cases)
 *   ├─ Controllers with business rules
 *   └─ State management logic
 *   
 * Layer 1: DOMAIN (Entities & Business Rules) (Core) ← Never changes
 *   └─ Data models and interfaces
 */

/**
 * MVC PATTERN
 * 
 * Our implementation combines Clean Architecture with MVC:
 * 
 * Model = Domain Layer
 *   ├─ Photo interface
 *   └─ GalleryState interface
 * 
 * Controller = Application Layer
 *   ├─ GalleryController with operations
 *   └─ Business logic for filtering, favoriting, etc.
 * 
 * View = Presentation Layer
 *   ├─ Components (PhotoCard, PhotoLightbox, etc.)
 *   └─ Views (Gallery view)
 */

/**
 * DATA FLOW
 * 
 * User Action
 *   ↓ (User clicks something)
 * Component Event Handler
 *   ↓ (Calls action from hook)
 * Custom Hook (useGallery)
 *   ↓ (Updates state using setState)
 * State Update
 *   ↓ (React detects state change)
 * Re-render Components
 *   ↓ (Components receive new props)
 * UI Updates
 *   ↓ (User sees new display)
 * 
 * This flow is unidirectional (one-way), making debugging easier.
 */

/**
 * DEPENDENCY INJECTION PATTERN
 * 
 * We pass data and callbacks through props (dependency injection).
 * 
 * Instead of: Component accessing global state directly
 * We use: Component receives data via props
 * 
 * Benefits:
 * - Components are independent and reusable
 * - Easy to test (pass mock props)
 * - Easy to refactor
 */

/**
 * FILE ORGANIZATION PRINCIPLES
 * 
 * 1. Separation of Concerns
 *    Each file has one responsibility
 *    - models.ts only defines data structures
 *    - controllers.ts only contains business logic
 *    - Components only handle rendering
 * 
 * 2. Grouping by Feature
 *    Files are organized by domain/layer, not file type
 *    Instead of: src/components/, src/services/, src/utils/
 *    We use: src/domain/, src/application/, src/presentation/
 * 
 * 3. Clear Naming
 *    File names clearly indicate purpose
 *    - controllers.ts: Contains controller classes
 *    - models.ts: Contains data models
 *    - useGallery.ts: Custom hook (prefix with 'use')
 *    - helpers.ts: Utility functions
 * 
 * 4. Barrel Exports
 *    index.ts files consolidate exports
 *    Allows: import { PhotoCard } from '@components'
 *    Instead of: import from '@components/PhotoCard'
 */

/**
 * REACT PATTERNS USED
 * 
 * 1. FUNCTIONAL COMPONENTS
 *    All components are functions, not classes
 *    Modern React best practice
 * 
 * 2. CUSTOM HOOKS
 *    useGallery encapsulates gallery state logic
 *    Can be reused in multiple components
 *    Separates state from view
 * 
 * 3. COMPOSITION
 *    Gallery view = FilterButtons + Grid + Lightbox
 *    Small reusable components combined
 * 
 * 4. UNIDIRECTIONAL DATA FLOW
 *    Data flows down through props
 *    Events bubble up through callbacks
 *    Makes data flow predictable and debuggable
 * 
 * 5. MEMOIZATION
 *    useCallback prevents unnecessary re-renders
 *    Optimizes performance for large lists
 * 
 * 6. CONTROLLED COMPONENTS
 *    Components receive all data via props
 *    State in parent, passed to children
 */

/**
 * TYPESCRIPT BENEFITS IN THIS PROJECT
 * 
 * 1. INTERFACES FOR CONTRACTS
 *    Photo interface defines photo structure
 *    PhotoCardProps interface defines component props
 *    IDE knows what properties are available
 * 
 * 2. TYPE SAFETY
 *    Catch errors before runtime
 *    Example: If category is misspelled, TypeScript alerts you
 * 
 * 3. DOCUMENTATION
 *    Types serve as inline documentation
 *    Developers understand expected structure
 * 
 * 4. REFACTORING CONFIDENCE
 *    Change a type, TypeScript finds all affected code
 *    Safe refactoring with compiler watching your back
 * 
 * 5. INTELLISENSE SUPPORT
 *    IDE autocomplete works better with types
 *    Faster development with fewer typos
 */

/**
 * RESPONSIVE DESIGN STRATEGY
 * 
 * Mobile-First Approach:
 * - Default styles are for mobile (smallest screen)
 * - Use breakpoints to enhance for larger screens
 * 
 * Tailwind Breakpoints:
 * - Default (mobile): 0px and up
 * sm: 640px and up
 * - md: 768px and up
 * - lg: 1024px and up
 * - xl: 1280px and up
 * 
 * Example from PhotoCard:
 * grid-cols-1           (1 column on mobile)
 * sm:grid-cols-2        (2 columns on tablets)
 * md:grid-cols-3        (3 columns on medium screens)
 * lg:grid-cols-4        (4 columns on desktops)
 */

/**
 * PERFORMANCE OPTIMIZATIONS
 * 
 * 1. CODE SPLITTING
 *    Vite automatically splits code for faster loading
 *    Only loads what's needed for initial page
 * 
 * 2. LAZY LOADING IMAGES
 *    Images have loading="lazy"
 *    Browser defers loading below-the-fold images
 * 
 * 3. MEMOIZATION
 *    useCallback memoizes callback functions
 *    Prevents child component re-renders
 * 
 * 4. CSS OPTIMIZATION
 *    Tailwind purges unused CSS
 *    Only ships CSS for used classes
 * 
 * 5. PRODUCTION BUILD
 *    Minifies code and styles
 *    Tree-shakes unused code
 */

/**
 * SCALABILITY CONSIDERATIONS
 * 
 * If you wanted to add more features:
 * 
 * 1. BACKEND INTEGRATION
 *    Current: Photos in controllers.ts
 *    Future: Fetch from API
 *    Change: Create src/infrastructure/api.ts with fetch logic
 *    Update: useGallery to fetch from API on mount
 * 
 * 2. STATE MANAGEMENT LIBRARY
 *    Current: useState in custom hook
 *    Future: Redux or Zustand
 *    Change: Replace useState with store dispatch/select
 *    App stays mostly the same!
 * 
 * 3. PHOTO UPLOAD
 *    Add: Upload component in presentation/
 *    Add: Upload logic in controllers.ts
 *    Update: Gallery view to import upload component
 * 
 * 4. ADDING FEATURES
 *    Comments: Add Comment model, Controller methods, Components
 *    Sharing: Add Share controller, implement in PhotoLightbox
 *    Tags: Add Tag model, update filter logic
 * 
 * The architecture makes adding features easy without rewriting everything!
 */

/**
 * KEY PRINCIPLES TO REMEMBER
 * 
 * 1. DRY (Don't Repeat Yourself)
 *    Code reusable components and utility functions
 * 
 * 2. SOLID PRINCIPLES
 *    - Single Responsibility: Each file does one thing
 *    - Open/Closed: Open for extension, closed for modification
 *    - Liskov Substitution: Interfaces define contracts
 *    - Interface Segregation: Props interfaces are minimal
 *    - Dependency Inversion: Depend on abstractions (interfaces)
 * 
 * 3. KISS (Keep It Simple)
 *    Don't add complexity unless needed
 *    Simple code is easier to maintain
 * 
 * 4. Separation of Concerns
 *    Keep logic, UI, and data separate
 *    Makes each part easier to understand and test
 * 
 * 5. Comments for What, Not How
 *    Explain business logic and design decisions
 *    Don't explain what code obviously does
 */
