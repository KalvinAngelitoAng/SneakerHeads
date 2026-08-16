# Design Style Guide - Wool Sneakers E-commerce

## Design Philosophy

### Core Concept: "Natural Wool Meets Urban Tech"
The design embodies the intersection of organic, sustainable materials with cutting-edge urban aesthetics. Every element should evoke the premium softness of wool while maintaining a sophisticated, tech-forward sensibility that appeals to conscious consumers who value both style and substance.

### Visual Language
- **Organic Minimalism**: Clean lines with subtle organic curves that mirror the natural properties of wool
- **Tactile Sophistication**: Visual elements that suggest texture and warmth without being literal
- **Sustainable Luxury**: Premium feel that doesn't compromise on environmental values
- **Urban Refinement**: City-ready aesthetics with natural undertones

## Color Palette

### Primary Colors
- **Warm White**: #FEFCF8 (main background, pure and clean)
- **Oat**: #E8DCC6 (secondary backgrounds, warm neutral)
- **Mist Grey**: #B8B2A5 (text, subtle accents)
- **Charcoal**: #3A3A3A (primary text, strong contrast)

### Accent Colors
- **Sage**: #A8B5A0 (subtle green, natural accent)
- **Warm Taupe**: #D4C4B0 (button hover states, gentle warmth)
- **Soft Cream**: #F5F1E8 (card backgrounds, gentle separation)

### Saturation Control
All colors maintain saturation below 50% to ensure the soft, premium feel. No pure, vibrant colors - everything is muted and sophisticated.

## Typography

### Primary Font: "Tiempos Text" (Serif)
- **Usage**: Headlines, brand statements, emotional content
- **Characteristics**: Editorial elegance, sophisticated warmth
- **Weights**: Light (300), Regular (400), Medium (500)

### Secondary Font: "Suisse Int'l" (Sans-serif)
- **Usage**: Body text, UI elements, technical information
- **Characteristics**: Clean, modern, highly readable
- **Weights**: Regular (400), Medium (500), Semibold (600)

### Font Hierarchy
- **Hero Headlines**: Tiempos Text Light, 4rem, letter-spacing: -0.02em
- **Section Headers**: Tiempos Text Regular, 2.5rem
- **Product Titles**: Suisse Int'l Medium, 1.25rem
- **Body Text**: Suisse Int'l Regular, 1rem, line-height: 1.6
- **UI Elements**: Suisse Int'l Regular, 0.875rem

## Visual Effects & Animation

### Core Libraries Integration
- **Anime.js**: Smooth micro-interactions, button hover states, cart animations
- **ECharts.js**: Sustainability metrics visualization with muted color palette
- **Splide.js**: Product image carousels with fade transitions
- **p5.js**: Organic background patterns inspired by wool texture

### Animation Principles
- **Subtle Motion**: All animations are gentle and organic, never jarring
- **Natural Timing**: Easing functions that mimic natural movement
- **Purposeful**: Every animation serves a functional or emotional purpose
- **Performance**: Optimized for smooth 60fps performance

### Specific Effects
1. **Hero Background**: Subtle particle system using p5.js with floating wool-like fibers
2. **Product Cards**: Gentle lift on hover with soft shadow expansion
3. **Cart Icon**: Smooth scale and bounce when items are added
4. **Filter Animations**: Smooth fade transitions when products are filtered
5. **Scroll Reveals**: Gentle fade-up animations as content enters viewport

## Layout & Composition

### Grid System
- **Container**: Max-width 1400px, centered
- **Columns**: 12-column grid with 24px gutters
- **Breakpoints**: Mobile (320px), Tablet (768px), Desktop (1024px), Large (1400px)

### Spacing Scale
- **Base Unit**: 8px
- **Scale**: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
- **Consistent Rhythm**: All spacing follows 8px grid for visual harmony

### Visual Hierarchy
- **Hero Section**: Full viewport height with centered content
- **Product Grid**: 3-column desktop, 2-column tablet, 1-column mobile
- **Content Sections**: Generous whitespace, breathing room between elements
- **Navigation**: Fixed header with subtle transparency

## Interactive Elements

### Button Styles
- **Primary**: Soft cream background, charcoal text, subtle shadow
- **Secondary**: Transparent background, charcoal border, hover fill
- **Hover States**: Gentle color transition (200ms), slight scale (1.02x)

### Form Elements
- **Input Fields**: Minimal border, focus state with sage accent
- **Dropdowns**: Custom styled with smooth open/close animations
- **Checkboxes**: Custom design matching brand aesthetic

### Navigation
- **Header**: Fixed position with backdrop blur effect
- **Links**: Subtle underline animation on hover
- **Cart Icon**: Dynamic counter with smooth number transitions

## Imagery Guidelines

### Product Photography
- **Style**: Clean, minimal backgrounds in warm white
- **Lighting**: Soft, natural lighting that emphasizes wool texture
- **Composition**: Centered products with generous negative space
- **Consistency**: All product images maintain same aspect ratio and styling

### Lifestyle Photography
- **Aesthetic**: Urban environments with natural lighting
- **Color Grading**: Warm, muted tones that complement brand palette
- **Composition**: Candid, authentic moments that feel genuine

### Hero Images
- **Concept**: Abstract representations of wool and urban environments
- **Treatment**: Soft focus, organic shapes, gradient overlays
- **Mood**: Calm, sophisticated, aspirational

## Responsive Behavior

### Mobile-First Approach
- **Navigation**: Hamburger menu with smooth slide-out drawer
- **Product Grid**: Single column with larger touch targets
- **Typography**: Slightly larger sizes for mobile readability
- **Spacing**: Reduced whitespace but maintained visual hierarchy

### Tablet Optimization
- **Product Grid**: Two-column layout with balanced spacing
- **Navigation**: Horizontal layout with adequate touch targets
- **Content**: Optimized for both portrait and landscape orientations

### Desktop Enhancement
- **Product Grid**: Three-column layout with hover interactions
- **Navigation**: Full horizontal layout with dropdown menus
- **Enhanced Effects**: More sophisticated animations and interactions

## Accessibility Considerations

### Color Contrast
- **Text on Background**: Minimum 4.5:1 contrast ratio
- **Interactive Elements**: Clear visual distinction between states
- **Focus Indicators**: High-contrast focus rings for keyboard navigation

### Typography
- **Readability**: Adequate line spacing and character spacing
- **Scalability**: Responsive font sizes that maintain readability
- **Hierarchy**: Clear visual hierarchy for screen readers

### Interaction Design
- **Touch Targets**: Minimum 44px for mobile interactions
- **Keyboard Navigation**: Full keyboard accessibility for all features
- **Screen Readers**: Proper ARIA labels and semantic HTML structure

This design system creates a cohesive, premium experience that perfectly embodies the "natural wool meets urban tech" concept while ensuring excellent usability across all devices and user needs.