<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root {
  /* Warm Playful Palette */
  --cream: #FFF9F0;
  --cream-dark: #F5EDE0;
  --ink: #1a1a1a;
  --coral: #FF6B6B;
  --coral-light: #FFE5E5;
  --turquoise: #4ECDC4;
  --turquoise-light: #E0F7F5;
  --mustard: #F4A261;
  --mustard-light: #FEF3E5;
  --lavender: #9B8ACA;
  --lavender-light: #F0EBF8;
  --mint: #95D5B2;
  --mint-light: #E8F6EF;
  
  /* Shadows */
  --shadow-brutal: 4px 4px 0 var(--ink);
  --shadow-brutal-lg: 6px 6px 0 var(--ink);
  --shadow-soft: 0 8px 32px rgba(26, 26, 26, 0.08);
  
  /* Border */
  --border-thick: 2.5px solid var(--ink);
  --border-thin: 1.5px solid var(--ink);
}

/* Typography */
body {
  font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
  background: var(--cream);
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3, h4, h5, h6, .display-font {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Global link reset */
a {
  text-decoration: none;
  color: inherit;
}

/* Focus states */
*:focus-visible {
  outline: 3px solid var(--coral);
  outline-offset: 2px;
}

/* Selection */
::selection {
  background: var(--coral);
  color: white;
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes wiggle {
  0%, 100% { transform: rotate(-2deg); }
  50% { transform: rotate(2deg); }
}

@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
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

.animate-in {
  animation: fadeSlideUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  opacity: 0;
}

.animate-in-delay-1 { animation-delay: 0.1s; }
.animate-in-delay-2 { animation-delay: 0.2s; }
.animate-in-delay-3 { animation-delay: 0.3s; }
.animate-in-delay-4 { animation-delay: 0.4s; }
.animate-in-delay-5 { animation-delay: 0.5s; }

/* Page transitions */
.page-enter-active,
.page-leave-active {
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 12px;
}

::-webkit-scrollbar-track {
  background: var(--cream-dark);
}

::-webkit-scrollbar-thumb {
  background: var(--ink);
  border: 3px solid var(--cream-dark);
  border-radius: 100px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--coral);
}

/* Utility classes */
.brutal-border {
  border: var(--border-thick);
}

.brutal-shadow {
  box-shadow: var(--shadow-brutal);
}

.brutal-shadow-lg {
  box-shadow: var(--shadow-brutal-lg);
}

.text-gradient {
  background: linear-gradient(135deg, var(--coral), var(--lavender));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Pattern backgrounds */
.dots-pattern {
  background-image: radial-gradient(var(--ink) 1px, transparent 1px);
  background-size: 16px 16px;
}

.grid-pattern {
  background-image: 
    linear-gradient(var(--ink) 1px, transparent 1px),
    linear-gradient(90deg, var(--ink) 1px, transparent 1px);
  background-size: 24px 24px;
  opacity: 0.05;
}
</style>
