/* ==========================================================================
   BACKGROUND LIGHTNING & PARTICLE CANVAS ENGINE
   Procedural Electric Discharge, Cosmic Dust, and Energy Pulse Engine
   ========================================================================== */

export class BackgroundLightningEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.particles = [];
    this.lightningBolts = [];
    this.mouse = { x: -1000, y: -1000, radius: 150 };
    
    this.lastLightningTime = 0;
    this.lightningInterval = 2500; // Trigger lightning strike every 2.5s
    
    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate(0);
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  createParticles() {
    // Determine particle count based on screen size (optimizing for 60fps)
    const particleCount = Math.min(Math.floor((this.width * this.height) / 12000), 120);
    this.particles = [];
    
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.2, // Subtle upward drift
        radius: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.7 + 0.2,
        baseAlpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.3 ? '#a855f7' : '#d8b4fe'
      });
    }
  }

  generateLightning() {
    // Generate a procedural electric lightning bolt starting from top or random energy point
    const startX = Math.random() * this.width;
    const startY = Math.random() * (this.height * 0.4);
    const endX = startX + (Math.random() - 0.5) * 400;
    const endY = startY + Math.random() * 350 + 150;

    const segments = [];
    let currentX = startX;
    let currentY = startY;
    const totalSteps = 12;

    for (let i = 0; i < totalSteps; i++) {
      const progress = i / totalSteps;
      const nextX = currentX + (endX - startX) / totalSteps + (Math.random() - 0.5) * 45;
      const nextY = currentY + (endY - startY) / totalSteps + (Math.random() - 0.5) * 20;

      segments.push({ x1: currentX, y1: currentY, x2: nextX, y2: nextY });

      // Branching electric tendrils
      if (Math.random() < 0.35 && i < totalSteps - 2) {
        const branchEndX = nextX + (Math.random() - 0.5) * 120;
        const branchEndY = nextY + Math.random() * 100 + 40;
        segments.push({
          x1: nextX,
          y1: nextY,
          x2: branchEndX,
          y2: branchEndY,
          isBranch: true
        });
      }

      currentX = nextX;
      currentY = nextY;
    }

    this.lightningBolts.push({
      segments,
      alpha: 1.0,
      width: Math.random() * 2.5 + 1.5,
      decay: Math.random() * 0.08 + 0.04
    });
  }

  updateParticles() {
    for (let p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      // Mouse repulsion / energy force field
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < this.mouse.radius) {
        const angle = Math.atan2(dy, dx);
        const force = (this.mouse.radius - dist) / this.mouse.radius;
        p.x -= Math.cos(angle) * force * 3;
        p.y -= Math.sin(angle) * force * 3;
      }

      // Alpha pulse
      p.alpha += p.pulseSpeed;
      if (p.alpha > 0.9 || p.alpha < 0.1) {
        p.pulseSpeed = -p.pulseSpeed;
      }
    }
  }

  drawParticles() {
    for (let p of this.particles) {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = '#a855f7';
      this.ctx.fill();
    }
    this.ctx.shadowBlur = 0;
    this.ctx.globalAlpha = 1.0;
  }

  drawLightning() {
    for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
      const bolt = this.lightningBolts[i];
      
      this.ctx.save();
      this.ctx.globalAlpha = bolt.alpha;
      this.ctx.strokeStyle = '#ffffff';
      this.ctx.shadowBlur = 20;
      this.ctx.shadowColor = '#a855f7';
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';

      for (let seg of bolt.segments) {
        this.ctx.lineWidth = seg.isBranch ? bolt.width * 0.5 : bolt.width;
        this.ctx.strokeStyle = seg.isBranch ? '#c084fc' : '#ffffff';
        this.ctx.beginPath();
        this.ctx.moveTo(seg.x1, seg.y1);
        this.ctx.lineTo(seg.x2, seg.y2);
        this.ctx.stroke();
      }

      this.ctx.restore();

      // Decay alpha
      bolt.alpha -= bolt.decay;
      if (bolt.alpha <= 0) {
        this.lightningBolts.splice(i, 1);
      }
    }
  }

  animate(timestamp) {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Periodically trigger purple lightning strike
    if (timestamp - this.lastLightningTime > this.lightningInterval) {
      this.generateLightning();
      this.lastLightningTime = timestamp + (Math.random() * 1500 - 500);
    }

    this.updateParticles();
    this.drawParticles();
    this.drawLightning();

    requestAnimationFrame((ts) => this.animate(ts));
  }
}
