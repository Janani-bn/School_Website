# Sri Sankara Global Academy — Official School Website

A modern, responsive, accessible, and professional school website designed and developed for **Sri Sankara Global Academy** using clean vanilla HTML5, CSS3, and JavaScript.

The platform establishes an engaging, practical digital presence for schools to communicate their ethos, academic programs, state-of-the-art facilities, admission procedures, and campus life to prospective parents, students, and educators.

---

## 🌟 Key Features

### 1. Navigation & Header
- **Utility Announcement Bar**: Displays admission announcements, phone contact, email, and affiliation credentials (`CBSE & Cambridge`).
- **Responsive Site Navigation**: Semantic `<header>` and `<nav>` with brand emblem, desktop menu links, and an **Enquire Now** call-to-action button.
- **Mobile Menu Drawer**: Accessible toggle button with animated hamburger transition, touch-friendly links, and Escape/click-outside dismissal.
- **Dynamic Scrollspy**: Automatically tracks and highlights the active section in view as the visitor scrolls through the page.

### 2. Hero Section & Image Carousel
- **Interactive Multi-Slide Carousel**: Highlights school life, science/STEM laboratories, arts, and athletic facilities.
- **Accessible Controls**: Previous/Next navigation buttons, numbered pagination dot markers with WCAG non-color-alone visual state, touch swipe support via CSS scroll-snap (`scroll-snap-type: x mandatory`), and screen reader live announcements.
- **Pillar Highlights Strip**: 4 highlight cards showcasing Global Curriculum, 1:20 Teacher Ratio, Values & Ethics, and Safe Campus.
- **Live News & Notice Board Ticker**: Dynamic announcement ticker highlighting upcoming exams, competitions, and admission deadlines.

### 3. About Us Section
- **Institutional Heritage**: Vision, mission, and philosophical foundation blending global standards with Indian cultural values (*Satya, Vidya, Seva*).
- **Leadership Profile**: Dedicated Principal's message card featuring Dr. R. Meenakshi Sundaram with credentials and educational quote.
- **Animated Statistics Counter**: IntersectionObserver-triggered animated count-up for Enrolled Students (1500+), Expert Educators (95+), Board Pass Rate (100%), and Years of Trust (25+).

### 4. Academics & Curricula
- **Interactive Wing Tabs**: Smooth tab switcher covering:
  - *Kindergarten (Early Years)* — Play-based Montessori, phonetic foundation, sensory play.
  - *Primary School (Grades 1-5)* — Foundational literacy, STEAM makerspaces, languages.
  - *Middle School (Grades 6-8)* — Specialized science labs, coding/AI basics, debate, and sports.
  - *Senior Secondary (Grades 9-12)* — Board exam coaching, competitive entrance tracks (JEE, NEET, CLAT), and stream electives (Science, Commerce, Humanities).
- **Key Pedagogical Pillars**: LSRW methodology, 75" 4K smart interactive classrooms, and diagnostic continuous evaluations.

### 5. Facilities & Campus Infrastructure
- **Interactive Facilities Grid**: High-resolution image cards with category badges and feature checklists:
  - Air-Conditioned Smart Classrooms
  - Advanced Physics, Chemistry & Biology Labs
  - Resourceful Central Library (20,000+ volumes & digital catalog)
  - Multi-Sport Complex & Athletic Ground (FIFA-spec turf, basketball courts)
  - Performing Arts & 800-seater Auditorium
  - GPS-Tracked Transportation Fleet & Wellness Clinic
- **Safety Guarantee Banner**: Dedicated child protection and emergency readiness commitment.

### 6. Admissions & Enquiry
- **4-Step Visual Journey**: Step-by-step breakdown from Online Enquiry &rarr; Campus Tour &rarr; Diagnostic Interaction &rarr; Enrolment.
- **Interactive Admission Form**: Full client-side validation with real-time error hints, grade selector, and instant toast feedback.
- **Parent FAQ Accordion**: Expandable answers to common parent inquiries (age criteria, boards, transport routes, and extracurriculars).
- **Prospectus Download**: Quick PDF download trigger with visual notification.

### 7. Filterable Gallery & Full-Screen Lightbox
- **Category Filter Tabs**: Filter campus imagery by *All*, *Campus & Classrooms*, *Academics & Labs*, *Sports & Athletics*, and *Events & Celebrations*.
- **Native `<dialog>` Lightbox**: Click or press `Enter`/`Space` on any photo card to launch a high-resolution preview with captions and categories, complete with backdrop blur and keyboard escape dismissal.

### 8. Parent & Alumni Voices
- **Testimonials Grid**: Real reflections and 5-star reviews from parents and alumni regarding academic growth, ethical development, and college placements.

### 9. Contact Us & Campus Visit
- **Comprehensive Directory**: Campus address, phone hotlines, admissions emails, and visiting hours.
- **Direct Message Form**: Interactive form with validation for queries regarding tours, fee structures, and career opportunities.
- **Interactive Campus Locator**: Visual map simulation with pulsating geolocation pin and shortcut to Google Maps.

### 10. Modern Dialog Modals & Toast System
- **Admission Enquiry Modal (`<dialog>`)**: Native HTML5 modal accessible anywhere on the page via "Enquire Now" and "Book Campus Tour" buttons.
- **Floating Toast Notifications**: Non-intrusive feedback confirming inquiries, subscriptions, and downloads.
- **Back-to-Top Button**: Smooth floating return button appearing on scroll past 400px.

---

## 📁 Project Structure

```text
School_Task/
├── index.html              # Main HTML document with semantic sections & dialog modals
├── css/
│   └── styles.css          # Modern CSS styling, CSS variables, grid, flexbox & animations
├── js/
│   └── main.js             # Vanilla ES module for carousel, tabs, modals, forms & gallery
├── assets/
│   └── images/
│       └── logo.svg        # Scalable vector logo for Sri Sankara Global Academy
└── README.md               # Project documentation & guidelines
```

---

## 🚀 Getting Started

No heavy build tools or package managers required. The website runs natively in any modern web browser.

### Option 1: Open Directly
Simply double-click `index.html` or open it in your preferred browser:
- Google Chrome
- Mozilla Firefox
- Apple Safari
- Microsoft Edge

### Option 2: Run with a Local Development Server
For optimal experience with native ES modules and smooth asset loading:

Using Python:
```bash
# Python 3
python3 -m http.server 8000
```
Then navigate to: `http://localhost:8000`

Using Node.js `npx serve`:
```bash
npx serve .
```

---

## ♿ Accessibility & Standards Compliance

- **WCAG 2.1 AA Compliance**: Strict contrast ratios on text and controls (>= 4.5:1 for body copy, >= 3:1 for graphical UI elements).
- **Keyboard Navigation**: Comprehensive `:focus-visible` outlines, logical tab ordering, skip-to-content link, and ARIA attributes (`aria-expanded`, `aria-controls`, `aria-selected`, `aria-roledescription`).
- **Native `<dialog>` Element**: Utilizes standard modal overlays with `showModal()`, `overscroll-behavior: contain`, and native keyboard dismissal.
- **Respects User Preferences**: Honors `prefers-reduced-motion` media queries across smooth scrolling, carousel autoplay, and animations.

---

## 📄 License
This project is created for educational and institutional demonstration purposes.
All rights reserved © 2026 Sri Sankara Global Academy.
