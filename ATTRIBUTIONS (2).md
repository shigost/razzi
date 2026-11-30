@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=SF+Pro+Display:wght@400;500;600;700&display=swap');

@custom-variant dark (&:is(.dark *));
@custom-variant light (&:is(.light *));

:root {
  --font-size: 16px;
  
  /* Razzi Brand Colors - Clean & Accessible */
  --olo: #00FFCC;
  --olo-light: #33FFD6;
  --olo-dark: #00CC99;
  
  /* Neutral Palette - Apple-inspired */
  --white: #FFFFFF;
  --gray-50: #F9FAFB;
  --gray-100: #F3F4F6;
  --gray-200: #E5E7EB;
  --gray-300: #D1D5DB;
  --gray-400: #9CA3AF;
  --gray-500: #6B7280;
  --gray-600: #4B5563;
  --gray-700: #374151;
  --gray-800: #1F2937;
  --gray-900: #111827;
  --black: #000000;
  
  /* System fonts - Apple-like */
  --font-system: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif;
  --font-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', monospace;
  
  --radius: 12px;
}

/* Light Theme - Clean & Apple-inspired */
:root,
:root.light {
  --background: #FFFFFF;
  --foreground: #000000;
  --card: #FFFFFF;
  --card-foreground: #000000;
  --popover: #FFFFFF;
  --popover-foreground: #000000;
  --primary: #000000;
  --primary-foreground: #FFFFFF;
  --secondary: #F3F4F6;
  --secondary-foreground: #374151;
  --muted: #F9FAFB;
  --muted-foreground: #6B7280;
  --accent: #F3F4F6;
  --accent-foreground: #374151;
  --destructive: #EF4444;
  --destructive-foreground: #FFFFFF;
  --border: #E5E7EB;
  --input: #F9FAFB;
  --ring: #00FFCC;
}

/* Dark Theme - Clean & Apple-inspired */
:root.dark {
  --background: #000000;
  --foreground: #FFFFFF;
  --card: #111827;
  --card-foreground: #F9FAFB;
  --popover: #111827;
  --popover-foreground: #F9FAFB;
  --primary: #FFFFFF;
  --primary-foreground: #000000;
  --secondary: #1F2937;
  --secondary-foreground: #E5E7EB;
  --muted: #111827;
  --muted-foreground: #9CA3AF;
  --accent: #1F2937;
  --accent-foreground: #E5E7EB;
  --destructive: #EF4444;
  --destructive-foreground: #FFFFFF;
  --border: #374151;
  --input: #1F2937;
  --ring: #00FFCC;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  
  /* Razzi Brand Colors */
  --color-olo: var(--olo);
  --color-olo-light: var(--olo-light);
  --color-olo-dark: var(--olo-dark);
}

@layer base {
  * {
    @apply border-border;
  }

  html {
    font-size: var(--font-size);
    /* Prevent text size adjustment on orientation change (iOS) */
    -webkit-text-size-adjust: 100%;
    /* Prevent font scaling in landscape while allowing zoom */
    text-size-adjust: 100%;
    /* Smooth scrolling */
    scroll-behavior: smooth;
  }

  body {
    @apply bg-background text-foreground;
    font-family: var(--font-system);
    font-feature-settings: 'rlig' 1, 'calt' 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    /* Disable tap highlight on mobile */
    -webkit-tap-highlight-color: transparent;
    /* Improve touch scrolling on iOS */
    -webkit-overflow-scrolling: touch;
    /* Prevent pull-to-refresh and overscroll bounce */
    overscroll-behavior: none;
    /* Prevent text selection on mobile UI */
    -webkit-user-select: none;
    user-select: none;
    /* Allow selection in specific areas like inputs */
    touch-action: manipulation;
  }
  
  /* Re-enable text selection where needed */
  input, textarea, [contenteditable] {
    -webkit-user-select: text;
    user-select: text;
    -webkit-touch-callout: default;
  }
  
  /* Improve button/link tap targets */
  button, a, [role="button"], [role="link"] {
    /* Minimum tap target size */
    min-height: 44px;
    min-width: 44px;
    /* Prevent callout menu on long press (iOS) */
    -webkit-touch-callout: none;
    /* Prevent text selection */
    -webkit-user-select: none;
    user-select: none;
    /* Only allow tap/click gestures */
    touch-action: manipulation;
  }
  
  /* Prevent zoom on input focus (iOS) */
  input, select, textarea {
    font-size: 16px; /* Prevents iOS zoom */
  }
  
  /* Improve image rendering */
  img {
    -webkit-user-drag: none;
    -webkit-touch-callout: none;
  }
}

@layer utilities {
  /* Brand colors */
  .text-olo { color: var(--color-olo); }
  .bg-olo { background-color: var(--color-olo); }
  .border-olo { border-color: var(--color-olo); }
  
  /* Safe areas for mobile (iOS notch, home indicator, etc.) */
  .safe-area-pt { padding-top: env(safe-area-inset-top, 0); }
  .safe-area-pb { padding-bottom: env(safe-area-inset-bottom, 0); }
  .safe-area-pl { padding-left: env(safe-area-inset-left, 0); }
  .safe-area-pr { padding-right: env(safe-area-inset-right, 0); }
  
  /* Combined safe area padding */
  .safe-area-p {
    padding-top: env(safe-area-inset-top, 0);
    padding-bottom: env(safe-area-inset-bottom, 0);
    padding-left: env(safe-area-inset-left, 0);
    padding-right: env(safe-area-inset-right, 0);
  }
  
  .safe-area-px {
    padding-left: env(safe-area-inset-left, 0);
    padding-right: env(safe-area-inset-right, 0);
  }
  
  .safe-area-py {
    padding-top: env(safe-area-inset-top, 0);
    padding-bottom: env(safe-area-inset-bottom, 0);
  }
  
  /* Mobile-specific utilities */
  .touch-none {
    touch-action: none;
  }
  
  .touch-pan-x {
    touch-action: pan-x;
  }
  
  .touch-pan-y {
    touch-action: pan-y;
  }
  
  .no-select {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
  }
  
  .no-drag {
    -webkit-user-drag: none;
  }
  
  /* Hide scrollbar but keep functionality */
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  
  /* Native-like scroll */
  .native-scroll {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
  
  /* Prevent bounce/pull-to-refresh */
  .no-overscroll {
    overscroll-behavior: none;
  }
  
  /* Apple-like shadows */
  .shadow-soft {
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  }
  
  .shadow-card {
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  }
  
  .shadow-modal {
    box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  }
  
  /* Smooth transitions - Apple-like */
  .transition-smooth {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .transition-spring {
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  /* Interactive states */
  .interactive {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .interactive:hover {
    transform: scale(1.02);
  }
  
  .interactive:active {
    transform: scale(0.98);
  }
  
  /* Tap feedback */
  .tap-feedback {
    @apply transition-transform;
  }
  
  .tap-feedback:active {
    @apply scale-95;
  }
  
  /* Loading states */
  .loading-shimmer {
    background: linear-gradient(90deg, 
      var(--color-muted) 25%, 
      var(--color-accent) 50%, 
      var(--color-muted) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
  
  .loading-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  
  /* Beautiful Loading Screen Animations */
  .loading-logo {
    height: 160px;
    width: auto;
    animation: logoGlow 2s ease-in-out infinite alternate;
  }
  
  .loading-sparkle {
    animation: sparkle 3s ease-in-out infinite;
  }
  
  .loading-pulse-ring {
    animation: pulseRing 2s ease-in-out infinite;
  }
  
  .loading-rotate {
    animation: rotate 4s linear infinite;
  }
  
  .loading-glow {
    animation: glow 2s ease-in-out infinite alternate;
  }
  
  .loading-dots {
    animation: dots 1.5s ease-in-out infinite;
  }
  
  .loading-slide-up {
    animation: slideUpFade 0.8s ease-out;
  }
  
  .loading-fade-in {
    animation: fadeIn 0.5s ease-out;
  }
  
  .loading-fade-out {
    animation: fadeOut 0.8s ease-out;
  }
  
  .loading-float {
    animation: float 3s ease-in-out infinite;
  }
  
  .loading-breath {
    animation: breath 4s ease-in-out infinite;
  }
  
  /* Typography scale */
  .text-display {
    font-size: 2.25rem;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.025em;
  }
  
  .text-heading {
    font-size: 1.875rem;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.015em;
  }
  
  .text-title {
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.4;
  }
  
  .text-body {
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
  }
  
  .text-caption {
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4;
    color: var(--color-muted-foreground);
  }
  
  .text-small {
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.4;
    color: var(--color-muted-foreground);
  }
  
  /* Button styles */
  .btn-primary {
    background-color: var(--color-olo);
    color: black;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .btn-primary:hover {
    background-color: var(--color-olo-dark);
  }
  
  .btn-secondary {
    background-color: var(--color-secondary);
    color: var(--color-secondary-foreground);
    font-weight: 500;
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .btn-secondary:hover {
    background-color: var(--color-accent);
  }
  
  /* Card styles */
  .card {
    background-color: var(--color-card);
    border: 1px solid var(--color-border);
    border-radius: 0.75rem;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  }
  
  .card-interactive {
    background-color: var(--color-card);
    border: 1px solid var(--color-border);
    border-radius: 0.75rem;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .card-interactive:hover {
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    transform: scale(1.02);
  }
  
  /* Status indicators */
  .status-online {
    @apply w-3 h-3 bg-green-500 rounded-full;
  }
  
  .status-busy {
    @apply w-3 h-3 bg-yellow-500 rounded-full;
  }
  
  .status-offline {
    @apply w-3 h-3 bg-gray-400 rounded-full;
  }
  
  /* Accessibility */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }
  
  /* Focus states */
  .focus-ring {
    @apply focus:outline-none focus:ring-2 focus:ring-olo focus:ring-offset-2;
  }
  
  /* Layout utilities */
  .container {
    @apply max-w-md mx-auto px-4;
  }
  
  .section {
    @apply py-6;
  }
  
  .divider {
    @apply w-full h-px bg-border;
  }
}

/* Keyframe animations */
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes slideUpFade {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Beautiful Loading Screen Animations */
@keyframes logoGlow {
  0% {
    filter: drop-shadow(0 0 20px rgba(0, 255, 204, 0.3));
    transform: scale(1);
  }
  100% {
    filter: drop-shadow(0 0 40px rgba(0, 255, 204, 0.6));
    transform: scale(1.02);
  }
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0.4;
    transform: scale(0.8) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.2) rotate(180deg);
  }
}

@keyframes pulseRing {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.7;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes glow {
  0% {
    box-shadow: 0 0 20px rgba(0, 255, 204, 0.3);
  }
  100% {
    box-shadow: 0 0 40px rgba(0, 255, 204, 0.6);
  }
}

@keyframes dots {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-10px);
    opacity: 1;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes breath {
  0%, 100% {
    transform: scale(1);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.05);
    opacity: 1;
  }
}

/* Animation utilities */
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

.animate-slide-up {
  animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.animate-scale-in {
  animation: scaleIn 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Dark mode specific styles */
@media (prefers-color-scheme: dark) {
  :root:not(.light) {
    color-scheme: dark;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  :root {
    --border: #4B5563;
  }
  
  :root.dark {
    --border: #9CA3AF;
  }
}

/* Print styles */
@media print {
  * {
    background: transparent !important;
    color: black !important;
    box-shadow: none !important;
    text-shadow: none !important;
  }
}

/* Mobile-specific optimizations */
@media (max-width: 768px) {
  /* Ensure mobile viewport is used correctly */
  html {
    overflow-x: hidden;
  }
  
  /* Optimize tap targets for mobile */
  button, a, [role="button"] {
    min-height: 48px; /* Larger on mobile */
  }
}

/* iOS-specific fixes */
@supports (-webkit-touch-callout: none) {
  /* iOS Safari specific styles */
  body {
    /* Fix for iOS Safari bottom bar */
    min-height: -webkit-fill-available;
  }
  
  /* Prevent zoom on iOS when focusing inputs */
  input[type="text"],
  input[type="email"],
  input[type="tel"],
  input[type="number"],
  input[type="search"],
  textarea,
  select {
    font-size: 16px !important;
  }
}

/* Standalone PWA mode (installed app) */
@media (display-mode: standalone) {
  /* Add extra padding for status bar */
  body {
    padding-top: env(safe-area-inset-top);
  }
  
  /* Hide elements that shouldn't show in app mode */
  .browser-only {
    display: none !important;
  }
}

/* Landscape orientation on mobile */
@media (max-width: 896px) and (orientation: landscape) {
  /* Optimize for landscape mobile */
  html {
    font-size: 14px; /* Slightly smaller text in landscape */
  }
}

/* High-DPI displays (Retina, etc.) */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  /* Sharper rendering for high-DPI screens */
  * {
    -webkit-font-smoothing: subpixel-antialiased;
  }
}

/* Touch device optimizations */
@media (hover: none) and (pointer: coarse) {
  /* Styles for touch-only devices */
  .hover\\:scale-105:hover {
    transform: none; /* Disable hover effects on touch */
  }
  
  /* Make interactive elements more obvious on touch */
  button:active,
  [role="button"]:active {
    opacity: 0.7;
    transform: scale(0.97);
  }
}