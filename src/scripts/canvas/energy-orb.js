/* ==========================================================================
   SECTION 2: INTERACTIVE 3D DIMENSIONAL ENERGY ORB CANVAS
   Procedural Glowing Purple Energy Sphere with Orbiting Plasma Rings
   ========================================================================== */

export class EnergyOrbCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.rotation = 0;
    this.orbitParticles = [];
    this.init();
  }

  init() {
    this.resize();
    this.createOrbitParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
    this.centerX = this.width / 2;
    this.centerY = this.height / 2;
    this.radius = Math.min(this.width, this.height) * 0.28;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      // Slight displacement based on cursor position
      this.centerX = this.width / 2 + (mouseX - this.width / 2) * 0.1;
      this.centerY = this.height / 2 + (mouseY - this.height / 2) * 0.1;
    });
    this.canvas.addEventListener('mouseleave', () => {
      this.centerX = this.width / 2;
      this.centerY = this.height / 2;
    });
  }

  createOrbitParticles() {
    this.orbitParticles = [];
    for (let i = 0; i < 45; i++) {
      this.orbitParticles.push({
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() * 0.02 + 0.008) * (Math.random() > 0.5 ? 1 : -1),
        distance: this.radius * (1.2 + Math.random() * 0.7),
        size: Math.random() * 2.5 + 1,
        color: Math.random() > 0.5 ? '#a855f7' : '#d8b4fe',
        tilt: (Math.random() - 0.5) * 0.8
      });
    }
  }

  drawOrb() {
    this.ctx.save();
    
    // Core Energy Orb Radial Gradient
    const orbGradient = this.ctx.createRadialGradient(
      this.centerX - this.radius * 0.3,
      this.centerY - this.radius * 0.3,
      this.radius * 0.05,
      this.centerX,
      this.centerY,
      this.radius
    );
    orbGradient.addColorStop(0, '#ffffff');
    orbGradient.addColorStop(0.3, '#d8b4fe');
    orbGradient.addColorStop(0.6, '#a855f7');
    orbGradient.addColorStop(0.9, '#3b0764');
    orbGradient.addColorStop(1, '#07040e');

    this.ctx.shadowBlur = 40;
    this.ctx.shadowColor = '#a855f7';
    this.ctx.beginPath();
    this.ctx.arc(this.centerX, this.centerY, this.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = orbGradient;
    this.ctx.fill();

    // Rotating Energy Plasma Rings
    for (let i = 0; i < 3; i++) {
      this.ctx.save();
      this.ctx.translate(this.centerX, this.centerY);
      this.ctx.rotate(this.rotation * (i + 1) * 0.6 + i * Math.PI / 3);
      
      this.ctx.beginPath();
      this.ctx.ellipse(0, 0, this.radius * (1.3 + i * 0.15), this.radius * (0.4 + i * 0.1), 0, 0, Math.PI * 2);
      this.ctx.strokeStyle = i % 2 === 0 ? 'rgba(168, 85, 247, 0.6)' : 'rgba(216, 180, 254, 0.5)';
      this.ctx.lineWidth = 1.5;
      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = '#a855f7';
      this.ctx.stroke();
      this.ctx.restore();
    }

    this.ctx.restore();
  }

  drawOrbitParticles() {
    for (let p of this.orbitParticles) {
      p.angle += p.speed;

      const px = this.centerX + Math.cos(p.angle) * p.distance;
      const py = this.centerY + Math.sin(p.angle) * p.distance * 0.4 + Math.sin(p.angle) * p.tilt * 20;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(px, py, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = '#a855f7';
      this.ctx.globalAlpha = Math.sin(p.angle) * 0.4 + 0.6;
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.rotation += 0.008;
    this.drawOrb();
    this.drawOrbitParticles();

    requestAnimationFrame(() => this.animate());
  }
}
