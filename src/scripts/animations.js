/* ==========================================================================
   ANIMATIONS & SCROLL ENGINE (GSAP + SCROLLTRIGGER + LENIS)
   Title Transformation Loop, Portal Reveals, Stagger Effects & Modal Handlers
   ========================================================================== */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export class AnimationManager {
  constructor() {
    this.lenis = null;
    this.isTitleMorphing = false;
    this.currentTitle = 'NURA';
    
    this.initLenis();
    this.initCustomCursor();
    this.initTitleMorphLoop();
    this.initHeroScrollPortal();
    this.initSectionReveals();
    this.initTimelineProgress();
    this.initSkillFilters();
    this.initProjectModals();
    this.initProjectAbstractCanvases();
  }

  /* --- 1. Lenis Smooth Scrolling --- */
  initLenis() {
    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    this.lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  /* --- 2. Custom Glowing Energy Cursor --- */
  initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(cursor.querySelector('.cursor-dot'), {
        x: mouseX,
        y: mouseY,
        duration: 0.05
      });
    });

    // Smooth trailing ring
    const renderRing = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      const ring = cursor.querySelector('.cursor-ring');
      const aura = cursor.querySelector('.cursor-aura');
      if (ring) {
        ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      if (aura) {
        aura.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      requestAnimationFrame(renderRing);
    };
    renderRing();

    // Hover reactions for interactive elements
    const hoverTargets = document.querySelectorAll('a, button, input, textarea, .skill-card, .project-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }

  /* --- 3. Hero Title Morph Loop: NURA <-> ANURAG --- */
  initTitleMorphLoop() {
    const titleText = document.getElementById('title-text');
    const energyBlade = document.getElementById('energy-blade');
    if (!titleText || !energyBlade) return;

    const performMorph = () => {
      if (this.isTitleMorphing) return;
      this.isTitleMorphing = true;

      const nextText = this.currentTitle === 'NURA' ? 'ANURAG' : 'NURA';

      const tl = gsap.timeline({
        onComplete: () => {
          this.currentTitle = nextText;
          this.isTitleMorphing = false;
        }
      });

      // Energy Blade Slash Across Title
      tl.to(energyBlade, {
        width: '100%',
        opacity: 1,
        duration: 0.25,
        ease: 'power4.in'
      })
      .add(() => {
        // Trigger Glitch Slice CSS Keyframes
        titleText.parentElement.classList.add('glitch-active');
        titleText.textContent = nextText;
      })
      .to(energyBlade, {
        opacity: 0,
        width: '0%',
        duration: 0.2,
        ease: 'power2.out'
      })
      .add(() => {
        setTimeout(() => {
          titleText.parentElement.classList.remove('glitch-active');
        }, 300);
      });
    };

    // Trigger continuous morph loop every 5 seconds
    setInterval(() => {
      performMorph();
    }, 5000);
  }

  /* --- 4. Hero Section Scroll Portal Transition --- */
  initHeroScrollPortal() {
    const hero = document.getElementById('hero');
    const heroContent = hero?.querySelector('.hero-content');
    const portalContainer = hero?.querySelector('.hero-portal-container');

    if (!hero || !heroContent || !portalContainer) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    })
    .to(heroContent, {
      y: -100,
      scale: 0.9,
      opacity: 0.2,
      ease: 'none'
    }, 0)
    .to(portalContainer, {
      scale: 2.2,
      opacity: 0.8,
      rotation: 180,
      ease: 'none'
    }, 0);
  }

  /* --- 5. ScrollTrigger Section Reveals & Staggers --- */
  initSectionReveals() {
    // About Me Reveal
    gsap.from('#about .grid > div', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top 75%'
      },
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.25,
      ease: 'power3.out'
    });

    // Stat Counter Animations
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
      const numElem = card.querySelector('[data-count]');
      if (!numElem) return;
      const targetVal = parseFloat(numElem.dataset.count);

      ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(numElem, 
            { textContent: '0' },
            {
              textContent: targetVal,
              duration: 2,
              ease: 'power2.out',
              snap: { textContent: 1 },
              onUpdate: function() {
                if (targetVal === 99) {
                  numElem.textContent = (this.targets()[0].textContent) + '.9%';
                } else if (targetVal < 10) {
                  numElem.textContent = '0' + this.targets()[0].textContent + '+';
                }
              }
            }
          );
        }
      });
    });

    // Skills Grid Cards Reveal
    gsap.from('.skill-card', {
      scrollTrigger: {
        trigger: '#skills-grid',
        start: 'top 80%'
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });

    // Project Cards Reveal
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, idx) => {
      const xDirection = idx % 2 === 0 ? -40 : 40;
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%'
        },
        x: xDirection,
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out'
      });
    });

    // Contact Form Reveal
    gsap.from('#contact form', {
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 75%'
      },
      scale: 0.95,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }

  /* --- 6. Vertical Energy Timeline Illumination --- */
  initTimelineProgress() {
    const beam = document.getElementById('timeline-progress-beam');
    const timeline = document.querySelector('#experience .timeline-wrapper');

    if (!beam || !timeline) return;

    gsap.to(beam, {
      scrollTrigger: {
        trigger: timeline,
        start: 'top 70%',
        end: 'bottom 80%',
        scrub: 0.5
      },
      height: '100%',
      ease: 'none'
    });
  }

  /* --- 7. Skill Category Filter Tabs --- */
  initSkillFilters() {
    const btns = document.querySelectorAll('.skill-tab-btn');
    const cards = document.querySelectorAll('.skill-card');

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => {
          b.classList.remove('active', 'border-purple-bright', 'bg-purple-900/40', 'text-white');
          b.classList.add('border-purple-main/20', 'bg-void-obsidian/50', 'text-purple-300');
        });

        btn.classList.add('active', 'border-purple-bright', 'bg-purple-900/40', 'text-white');
        btn.classList.remove('border-purple-main/20', 'bg-void-obsidian/50', 'text-purple-300');

        const cat = btn.dataset.category;

        cards.forEach(card => {
          if (cat === 'all' || card.dataset.cat === cat) {
            gsap.to(card, { display: 'flex', opacity: 1, scale: 1, duration: 0.3 });
          } else {
            gsap.to(card, { display: 'none', opacity: 0, scale: 0.9, duration: 0.3 });
          }
        });
      });
    });
  }

  /* --- 8. Project Details Modal Handler --- */
  initProjectModals() {
    const modal = document.getElementById('project-modal');
    const closeBtns = [document.getElementById('modal-close-btn'), document.getElementById('modal-close-bottom')];
    const triggers = document.querySelectorAll('.project-modal-trigger');

    const projectData = {
      'void-vision': {
        title: 'VOID VISION AI',
        tag: 'REAL-TIME COMPUTER VISION ENGINE',
        desc: 'High-speed autonomous video perception system built with PyTorch, YOLOv8, and OpenCV. Features multi-camera stream decoding, sub-15ms object classification, spatial depth map generation, and live WebSocket streaming for telemetry dashboards.',
        metrics: [
          '• Processing speed: 60+ FPS at 1080p stream resolution',
          '• Sub-15ms end-to-end inference latency on CUDA GPUs',
          '• Real-time spatial depth mapping and trajectory prediction',
          '• Automated alert dispatch via WebSocket broadcast'
        ],
        github: 'https://github.com'
      },
      'infinite-stream': {
        title: 'INFINITE STREAM ML',
        tag: 'NEURAL INFERENCE PLATFORM',
        desc: 'Distributed machine learning prediction platform engineered for ultra-high throughput environments. Utilizes gRPC microservices, Redis queueing, dynamic batching, and automated horizontal worker autoscaling.',
        metrics: [
          '• 10,000+ concurrent prediction requests per second',
          '• Dynamic GPU tensor batching reducing idle load by 40%',
          '• 99.99% system availability with automated fallback workers'
        ],
        github: 'https://github.com'
      },
      'nurafx': {
        title: 'NURAFX ENGINE',
        tag: 'WEBGL CANVAS SYNTHESIZER',
        desc: 'Interactive audio-visual canvas library created with raw WebGL and HTML5 2D Canvas. Simulates fluid dynamics, gravitational particle fields, procedural lightning, and Web Audio FFT frequency response.',
        metrics: [
          '• Zero third-party heavyweight render engines, written in clean GLSL',
          '• Real-time Fast Fourier Transform (FFT) audio spectral parsing',
          '• GPU-accelerated particle force fields running at 60 FPS'
        ],
        github: 'https://github.com'
      },
      'cursed-memory': {
        title: 'CURSED MEMORY LLM',
        tag: 'AGENTIC RAG ARCHITECTURE',
        desc: 'Autonomous AI Agent system featuring hierarchical long-term vector memory (Pinecone/pgvector), LangChain agent loops, self-correcting prompt evaluation, and context-rich document knowledge graphs.',
        metrics: [
          '• Long-term contextual memory retrieval with Cosine Similarity',
          '• Autonomous loop execution with multi-step validation',
          '• Sub-2s agent response generation with custom embeddings'
        ],
        github: 'https://github.com'
      },
      'hollow-purple': {
        title: 'HOLLOW PURPLE STACK',
        tag: 'HIGH-VELOCITY MICROSERVICES',
        desc: 'Production-ready microservices architecture boilerplate powered by Node.js, FastAPI, PostgreSQL, Docker, and Redis. Features JWT authentication, encrypted WebSockets, and real-time metric dashboards.',
        metrics: [
          '• Fully containerized Docker Compose deployment topology',
          '• Sub-10ms database query response time with connection pooling',
          '• Comprehensive CI/CD integration with GitHub Actions'
        ],
        github: 'https://github.com'
      }
    };

    triggers.forEach(trig => {
      trig.addEventListener('click', () => {
        const id = trig.dataset.id;
        const data = projectData[id];
        if (!data || !modal) return;

        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-tag').textContent = data.tag;
        document.getElementById('modal-description').textContent = data.desc;
        
        const metricsList = document.getElementById('modal-metrics');
        metricsList.innerHTML = data.metrics.map(m => `<li>${m}</li>`).join('');
        
        document.getElementById('modal-github').href = data.github;

        modal.classList.remove('hidden');
        setTimeout(() => {
          modal.classList.remove('opacity-0', 'pointer-events-none');
          gsap.fromTo(modal.firstElementChild, 
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }
          );
        }, 10);
      });
    });

    closeBtns.forEach(btn => {
      btn?.addEventListener('click', () => {
        if (!modal) return;
        gsap.to(modal.firstElementChild, {
          scale: 0.95,
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            modal.classList.add('opacity-0', 'pointer-events-none');
            setTimeout(() => {
              modal.classList.add('hidden');
            }, 200);
          }
        });
      });
    });
  }

  /* --- 9. Abstract Canvas Generators for Project Preview Cards --- */
  initProjectAbstractCanvases() {
    const canvases = document.querySelectorAll('.project-abstract-canvas');
    canvases.forEach(canvas => {
      const ctx = canvas.getContext('2d');
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // Draw procedural futuristic neural camera / energy grid
      let frame = 0;
      const render = () => {
        frame += 0.02;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Cyber Grid Lines
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.15)';
        ctx.lineWidth = 1;
        const step = 30;
        for (let x = 0; x < canvas.width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        // Bouncing Target Bounding Boxes (Object Perception Metaphor)
        const boxX = (Math.sin(frame) * 0.3 + 0.5) * (canvas.width - 80);
        const boxY = (Math.cos(frame * 0.8) * 0.3 + 0.5) * (canvas.height - 60);

        ctx.strokeStyle = '#a855f7';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#a855f7';
        ctx.lineWidth = 2;
        ctx.strokeRect(boxX, boxY, 80, 60);

        // Target Crosshair
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(boxX + 40, boxY + 30, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '9px "Space Grotesk", monospace';
        ctx.fillStyle = '#d8b4fe';
        ctx.fillText(`TARGET: ANOMALY_0${Math.floor(boxX % 5)}`, boxX, boxY - 6);

        requestAnimationFrame(render);
      };
      render();
    });
  }
}
