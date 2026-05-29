/**
 * MODERN PREMIUM DESIGN SYSTEM - INTERACTIVE SCRIPTS
 * Author: Antigravity
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. MOBILE NAVIGATION MENU TOGGLE
  // ==========================================================================
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-item');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // 2. SCROLL ACTIONS: HEADER HIGHLIGHT & SCROLL-SPY
  // ==========================================================================
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section');

  const handleScroll = () => {
    const scrollPos = window.scrollY;

    // Toggle header compact background styling
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll-Spy active link indicator
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
          item.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger immediately to set initial states

  // ==========================================================================
  // 3. HIGH-FIDELITY 3D MOUSE-TILT CARD CALCULATIONS
  // ==========================================================================
  const cards = document.querySelectorAll('.glass-card');

  cards.forEach(card => {
    // Only apply hover tilt behavior if not in a responsive context where tilt makes no sense (touch devices)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate inside element
      const y = e.clientY - rect.top;  // y coordinate inside element
      
      // Normalize values between -0.5 and 0.5
      const normX = (x / rect.width) - 0.5;
      const normY = (y / rect.height) - 0.5;
      
      // Calculate rotation angles (max tilt angle of 12 degrees)
      const tiltX = -(normY * 12).toFixed(2);
      const tiltY = (normX * 12).toFixed(2);
      
      // Apply depth transform
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
      
      // Dynamic glare matching cursor coordinate (relative %)
      const glow = card.querySelector('.card-glow');
      if (glow) {
        glow.style.transform = `translate(${normX * 40}px, ${normY * 40}px)`;
      }
    });

    // Reset card properties on mouse exit
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      const glow = card.querySelector('.card-glow');
      if (glow) {
        glow.style.transform = 'translate(0px, 0px)';
      }
    });
  });

  // ==========================================================================
  // 4. INTERACTIVE DESIGN SANDBOX SYSTEM
  // ==========================================================================
  const glowSlider = document.getElementById('glow-slider');
  const glowValue = document.getElementById('glow-value');
  const blurSlider = document.getElementById('blur-slider');
  const blurValue = document.getElementById('blur-value');
  const sandboxCard = document.getElementById('sandbox-card');

  // Sliders input events
  if (glowSlider && glowValue) {
    glowSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      glowValue.textContent = `${parseFloat(val).toFixed(1)}x`;
      document.documentElement.style.setProperty('--glow-intensity', val);
    });
  }

  if (blurSlider && blurValue && sandboxCard) {
    blurSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      blurValue.textContent = `${val}px`;
      // Apply blur value locally to sandbox demo card
      sandboxCard.style.backdropFilter = `blur(${val}px) saturate(140%)`;
      sandboxCard.style.webkitBackdropFilter = `blur(${val}px) saturate(140%)`;
    });
  }

  // Accent Switcher Buttons
  const goldBtn = document.getElementById('theme-gold-btn');
  const emeraldBtn = document.getElementById('theme-emerald-btn');
  const themeValueLabel = document.getElementById('theme-value');

  const setAccentTheme = (theme) => {
    const rootStyle = document.documentElement.style;
    
    if (theme === 'gold') {
      rootStyle.setProperty('--accent-primary', 'var(--accent-gold)');
      rootStyle.setProperty('--accent-primary-bright', 'var(--accent-gold-bright)');
      rootStyle.setProperty('--accent-primary-glow', 'var(--accent-gold-glow)');
      
      goldBtn.classList.add('active');
      emeraldBtn.classList.remove('active');
      themeValueLabel.textContent = 'Neon Gold';
      themeValueLabel.style.color = 'hsl(var(--accent-gold-bright))';
    } else if (theme === 'emerald') {
      rootStyle.setProperty('--accent-primary', 'var(--accent-emerald)');
      rootStyle.setProperty('--accent-primary-bright', 'var(--accent-emerald-bright)');
      rootStyle.setProperty('--accent-primary-glow', 'var(--accent-emerald-glow)');
      
      emeraldBtn.classList.add('active');
      goldBtn.classList.remove('active');
      themeValueLabel.textContent = 'Emerald';
      themeValueLabel.style.color = 'hsl(var(--accent-emerald-bright))';
    }
  };

  if (goldBtn && emeraldBtn) {
    goldBtn.addEventListener('click', () => setAccentTheme('gold'));
    emeraldBtn.addEventListener('click', () => setAccentTheme('emerald'));
  }

  // Visual sphere hover interactive effect
  const previewSphere = document.getElementById('sandbox-sphere');
  if (previewSphere) {
    previewSphere.addEventListener('mousemove', (e) => {
      const rect = previewSphere.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const percentX = Math.round((x / rect.width) * 100);
      const percentY = Math.round((y / rect.height) * 100);
      
      previewSphere.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, hsl(var(--accent-primary-bright)) 0%, hsl(var(--accent-primary)) 60%, hsl(var(--bg-dark)) 100%)`;
    });

    previewSphere.addEventListener('mouseleave', () => {
      previewSphere.style.background = '';
    });
  }
});
