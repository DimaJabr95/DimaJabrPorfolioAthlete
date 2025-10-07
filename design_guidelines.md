# Basketball Player & Personal Trainer Portfolio - Design Guidelines

## Design Approach: Athletic Excellence Meets Professional Training

**Selected Approach:** Reference-based design inspired by Nike athlete profiles, NBA player pages, and premium fitness platforms (Peloton, Barry's Bootcamp aesthetic)

**Core Principle:** Dual-identity showcase - high-performance athlete credibility meeting accessible, professional training services

## Color Palette

### Dark Mode (Primary)
- **Background:** 15 8% 12% (deep charcoal)
- **Surface:** 15 8% 16% (elevated panels)
- **Primary Accent:** 25 85% 55% (energetic orange) - basketball energy
- **Secondary Accent:** 190 75% 45% (athletic teal) - training professionalism
- **Text Primary:** 0 0% 95%
- **Text Secondary:** 0 0% 70%

### Light Mode
- **Background:** 0 0% 98%
- **Surface:** 0 0% 100%
- **Primary Accent:** 25 90% 50%
- **Secondary Accent:** 190 70% 40%

## Typography

**Font Stack:**
- **Headlines:** 'Inter' (900 weight) - bold, impactful
- **Body/UI:** 'Inter' (400-600 weights)
- **Stats/Numbers:** 'JetBrains Mono' - technical precision

**Scale:**
- Hero Title: text-6xl md:text-8xl font-black
- Section Headers: text-4xl md:text-5xl font-bold
- Stat Numbers: text-5xl md:text-7xl font-mono
- Body: text-lg leading-relaxed

## Layout System

**Spacing Units:** Use Tailwind units of 4, 8, 12, 16, 20, 24 for consistency
- Section padding: py-20 md:py-32
- Component gaps: gap-8 md:gap-12
- Card padding: p-6 md:p-8

**Container Strategy:**
- Full-width hero with max-w-7xl inner content
- Content sections: max-w-6xl mx-auto
- Asymmetric layouts for visual interest

## Page Structure & Sections

### 1. Hero Section (90vh)
**Large hero image:** Full-bleed action shot of player mid-game (dunk, layup, or defensive stance)
- Split overlay design: Left side player name/position/tagline, right side key stats
- Dual CTA buttons: "View Career Stats" + "Book Training Session"
- Floating stat cards positioned over image (PPG, APG, Training Clients)

### 2. Career Highlights (Grid Layout)
**2-column on desktop, stacked mobile:**
- Left: Timeline of achievements with year markers
- Right: Large feature image of championship/award moment
- Animated counter for career stats (games played, points scored, championships)

### 3. Stats Dashboard
**3-column grid (mobile: stack):**
- Season statistics table with sortable columns
- Performance radar chart visualization
- Career progression line graph
- Background: subtle basketball court texture overlay at 5% opacity

### 4. Training Services (Asymmetric)
**Featured Programs Grid (3 columns):**
- Athlete Performance Training card
- Strength & Conditioning card  
- Skills Development card
Each with icon, description, duration, pricing CTA

### 5. Training Philosophy
**2-column split:**
- Left: Large portrait image in training environment
- Right: Philosophy text + methodology breakdown
- Include certification badges/credentials

### 6. Testimonials & Results
**Masonry grid layout (Pinterest-style):**
- Mix of client testimonials with before/after images
- Video testimonial embeds
- Client transformation stats in card format

### 7. Media Gallery
**Full-width cinematic carousel:**
- Game highlights videos
- Training session clips
- Action photography grid below carousel

### 8. Contact/Booking Section
**2-column layout:**
- Left: Booking form (name, email, service type, message)
- Right: Contact info, training location/gym, social media links, response time indicator

### 9. Footer
- Quick links to sections
- Social media icons (Instagram, Twitter, YouTube, LinkedIn)
- Newsletter signup: "Get Training Tips & Updates"
- Copyright and credentials

## Component Library

### Cards
- Glass-morphism effect: backdrop-blur-lg bg-white/10
- Rounded corners: rounded-2xl
- Hover: translate-y-[-4px] transition-transform

### Buttons
- Primary: Orange gradient with rounded-full, px-8 py-4
- Secondary: Teal outline with backdrop-blur on images
- Icon buttons: Circular with hover scale effect

### Stats Display
- Large numbers with mono font
- Label below in muted color
- Divider lines between stats (border-l border-white/20)

### Media Elements
- Videos: Rounded-xl with play button overlay
- Images: Object-cover with subtle hover zoom (scale-105)
- Aspect ratios: 16:9 for videos, 4:3 for portraits

## Images Strategy

**Required Images:**
1. **Hero:** Dynamic action shot - player driving to basket or shooting (full-bleed)
2. **Career Section:** Championship/award ceremony moment
3. **Training Section:** Professional trainer portrait in gym setting
4. **Testimonials:** 4-6 client photos with trainer
5. **Gallery:** 8-12 game action shots + 4-6 training session images
6. **About:** Candid behind-the-scenes or warm-up photo

## Animations (Minimal)

- Scroll-triggered fade-in for sections (opacity + translateY)
- Number counter animation for stats on viewport entry
- Smooth carousel transitions (0.5s ease)
- Card hover transforms only

## Accessibility

- Maintain 4.5:1 contrast ratio for all text
- Focus states: 2px orange outline with offset
- Alt text for all athletic/training images
- Keyboard navigation for carousel/gallery
- ARIA labels for stat visualizations