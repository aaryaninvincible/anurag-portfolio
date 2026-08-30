/* ==========================================================================
   SECTION 6: CURSED ENERGY → AI NEURAL MESH CANVAS
   Interactive Connected Node System representing Computational Intelligence
   ========================================================================== */

export class NeuralNetCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.nodes = [];
    this.pulses = [];
    this.hoveredNode = null;
    this.infoPanel = document.getElementById('neural-info-panel');
    this.titleElem = document.getElementById('node-title');
    this.descElem = document.getElementById('node-desc');

    this.init();
  }

  init() {
    this.resize();
    this.createNodes();
    this.bindEvents();
    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = this.canvas.width = rect.width;
    this.height = this.canvas.height = rect.height;
    if (this.nodes.length > 0) this.updateNodePositions();
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      let found = null;
      for (let n of this.nodes) {
        const dx = mx - n.x;
        const dy = my - n.y;
        if (Math.sqrt(dx * dx + dy * dy) < n.radius + 8) {
          found = n;
          break;
        }
      }

      this.hoveredNode = found;

      if (found && this.infoPanel) {
        this.titleElem.textContent = `NODE: ${found.label}`;
        this.descElem.textContent = found.desc;
        this.infoPanel.classList.remove('hidden');
      } else if (this.infoPanel) {
        this.infoPanel.classList.add('hidden');
      }
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoveredNode = null;
      if (this.infoPanel) this.infoPanel.classList.add('hidden');
    });
  }

  createNodes() {
    const nodeDefs = [
      { label: 'MACHINE LEARNING', desc: 'Gradient descent, supervised learning algorithms & feature extraction.', ratioX: 0.2, ratioY: 0.3 },
      { label: 'DEEP LEARNING', desc: 'Multi-layer neural networks, backpropagation & tensor physics.', ratioX: 0.5, ratioY: 0.25 },
      { label: 'COMPUTER VISION', desc: 'Real-time spatial perception, object tracking & image segmentation.', ratioX: 0.8, ratioY: 0.35 },
      { label: 'NLP & TRANSFORMS', desc: 'Attention mechanisms, LLM vector embeddings & RAG architectures.', ratioX: 0.35, ratioY: 0.7 },
      { label: 'GENERATIVE AI', desc: 'Diffusion models, variational autoencoders & synthetic media generation.', ratioX: 0.65, ratioY: 0.75 },
      { label: 'EDGE INFERENCE', desc: 'Ultra-low latency model quantization & hardware acceleration.', ratioX: 0.85, ratioY: 0.7 }
    ];

    this.nodes = nodeDefs.map((def, idx) => ({
      id: idx,
      label: def.label,
      desc: def.desc,
      x: this.width * def.ratioX,
      y: this.height * def.ratioY,
      ratioX: def.ratioX,
      ratioY: def.ratioY,
      radius: 12,
      pulse: 0
    }));

    // Generate energy pulses traveling between connected nodes
    for (let i = 0; i < 8; i++) {
      this.spawnPulse();
    }
  }

  updateNodePositions() {
    for (let n of this.nodes) {
      n.x = this.width * n.ratioX;
      n.y = this.height * n.ratioY;
    }
  }

  spawnPulse() {
    if (this.nodes.length < 2) return;
    const fromIdx = Math.floor(Math.random() * this.nodes.length);
    let toIdx = Math.floor(Math.random() * this.nodes.length);
    while (toIdx === fromIdx) {
      toIdx = Math.floor(Math.random() * this.nodes.length);
    }

    this.pulses.push({
      from: this.nodes[fromIdx],
      to: this.nodes[toIdx],
      progress: 0,
      speed: Math.random() * 0.015 + 0.008
    });
  }

  drawConnections() {
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const n1 = this.nodes[i];
        const n2 = this.nodes[j];

        this.ctx.beginPath();
        this.ctx.moveTo(n1.x, n1.y);
        this.ctx.lineTo(n2.x, n2.y);
        this.ctx.strokeStyle = 'rgba(168, 85, 247, 0.2)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
      }
    }
  }

  drawPulses() {
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      p.progress += p.speed;

      const px = p.from.x + (p.to.x - p.from.x) * p.progress;
      const py = p.from.y + (p.to.y - p.from.y) * p.progress;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = '#a855f7';
      this.ctx.fill();
      this.ctx.restore();

      if (p.progress >= 1) {
        this.pulses.splice(i, 1);
        this.spawnPulse();
      }
    }
  }

  drawNodes() {
    for (let n of this.nodes) {
      const isHovered = this.hoveredNode === n;

      this.ctx.save();
      this.ctx.shadowBlur = isHovered ? 25 : 12;
      this.ctx.shadowColor = '#a855f7';
      
      // Node Outer Ring
      this.ctx.beginPath();
      this.ctx.arc(n.x, n.y, isHovered ? n.radius * 1.5 : n.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = isHovered ? '#a855f7' : 'rgba(18, 5, 41, 0.9)';
      this.ctx.strokeStyle = '#d8b4fe';
      this.ctx.lineWidth = isHovered ? 2.5 : 1.5;
      this.ctx.fill();
      this.ctx.stroke();

      // Node Label
      this.ctx.font = '10px "Orbitron", monospace';
      this.ctx.fillStyle = isHovered ? '#ffffff' : 'rgba(216, 180, 254, 0.8)';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(n.label, n.x, n.y + (isHovered ? 30 : 25));
      this.ctx.restore();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.drawConnections();
    this.drawPulses();
    this.drawNodes();

    requestAnimationFrame(() => this.animate());
  }
}
