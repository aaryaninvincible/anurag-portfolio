/* ==========================================================================
   ANURAG PORTFOLIO — MAIN APPLICATION INITIALIZATION
   Entry Point: Instantiates Canvas Engines, Animation Systems & UI Modules
   ========================================================================== */

import '/src/styles/main.css';
import { BackgroundLightningEngine } from './scripts/canvas/bg-lightning.js';
import { EnergyOrbCanvas } from './scripts/canvas/energy-orb.js';
import { NeuralNetCanvas } from './scripts/canvas/neural-net.js';
import { AudioSynthesizer } from './scripts/audio.js';
import { AnimationManager } from './scripts/animations.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('⚡ Initializing Anurag Dark Anime AI/ML Portfolio Realm...');

  // 1. Background Lightning & Particle Swarm Canvas Engine
  const bgLightning = new BackgroundLightningEngine('bg-canvas');

  // 2. Section 2 Energy Orb Canvas Engine
  const energyOrb = new EnergyOrbCanvas('energy-orb-canvas');

  // 3. Section 6 Neural Net Canvas Engine
  const neuralNet = new NeuralNetCanvas('neural-canvas');

  // 4. Web Audio Synthesizer
  const audioSynth = new AudioSynthesizer();

  // 5. GSAP + ScrollTrigger + Lenis Animation Manager
  const animManager = new AnimationManager();

  // 6. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    const iconOpen = mobileMenuBtn.querySelector('.menu-icon-open');
    const iconClose = mobileMenuBtn.querySelector('.menu-icon-close');

    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        iconOpen?.classList.add('hidden');
        iconClose?.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        iconOpen?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      }
    });

    // Close menu when clicking links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        iconOpen?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      });
    });
  }

  // 7. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (!submitBtn) return;

      const originalHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="relative z-10 font-orbitron text-xs">TRANSMISSION DISPATCHED ⚡</span>`;

      setTimeout(() => {
        alert('⚡ Transmission Received into Anurag Domain! Thank you for getting in touch.');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
      }, 1200);
    });
  }
});
