/* ============================================
   Petal Fall + Gold Sparkle — Canvas Particles
   ============================================ */

class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.petals = [];
    this.sparkles = [];
    this.animationId = null;
    this.isVisible = true;

    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Pause when not visible
    const observer = new IntersectionObserver((entries) => {
      this.isVisible = entries[0].isIntersecting;
      if (this.isVisible && !this.animationId) this.animate();
    }, { threshold: 0.1 });
    observer.observe(this.canvas);
  }

  resize() {
    this.canvas.width = this.canvas.offsetWidth;
    this.canvas.height = this.canvas.offsetHeight;
  }

  init(petalCount = 25, sparkleCount = 15) {
    this.petals = [];
    this.sparkles = [];
    for (let i = 0; i < petalCount; i++) this.petals.push(this.createPetal());
    for (let i = 0; i < sparkleCount; i++) this.sparkles.push(this.createSparkle());
    this.animate();
  }

  createPetal() {
    const colors = [
      'rgba(196, 164, 164, 0.6)',  // dusty rose
      'rgba(224, 200, 200, 0.5)',  // light rose
      'rgba(168, 184, 154, 0.5)',  // sage green
      'rgba(232, 213, 176, 0.5)',  // gold light
      'rgba(255, 240, 245, 0.6)',  // pinkish white
    ];
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height - this.canvas.height,
      size: Math.random() * 12 + 6,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: Math.random() * 0.6 - 0.3,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 2 - 1,
      sway: Math.random() * 2 + 1,
      swaySpeed: Math.random() * 0.02 + 0.01,
      swayOffset: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.5 + 0.3,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  createSparkle() {
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      size: Math.random() * 2.5 + 0.5,
      opacity: 0,
      maxOpacity: Math.random() * 0.7 + 0.3,
      speed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
      color: 'rgba(212, 175, 119, '
    };
  }

  drawPetal(p) {
    this.ctx.save();
    this.ctx.translate(p.x, p.y);
    this.ctx.rotate((p.rotation * Math.PI) / 180);
    this.ctx.globalAlpha = p.opacity;
    this.ctx.fillStyle = p.color;
    this.ctx.beginPath();
    // Petal shape
    this.ctx.moveTo(0, 0);
    this.ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size, 0, 0, p.size);
    this.ctx.bezierCurveTo(-p.size, 0, -p.size / 2, -p.size / 2, 0, 0);
    this.ctx.fill();
    this.ctx.restore();
  }

  drawSparkle(s) {
    this.ctx.save();
    this.ctx.globalAlpha = s.opacity;
    this.ctx.fillStyle = s.color + s.opacity + ')';
    this.ctx.beginPath();
    // 4-point star
    const spikes = 4;
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? s.size : s.size * 0.3;
      const angle = (i * Math.PI) / spikes;
      const x = s.x + Math.cos(angle) * radius;
      const y = s.y + Math.sin(angle) * radius;
      if (i === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.restore();
  }

  update() {
    // Update petals
    this.petals.forEach(p => {
      p.y += p.speedY;
      p.x += Math.sin(p.swayOffset) * p.sway * 0.3 + p.speedX;
      p.rotation += p.rotationSpeed;
      p.swayOffset += p.swaySpeed;

      if (p.y > this.canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * this.canvas.width;
      }
      if (p.x > this.canvas.width + 20) p.x = -20;
      if (p.x < -20) p.x = this.canvas.width + 20;
    });

    // Update sparkles
    this.sparkles.forEach(s => {
      s.phase += s.speed;
      s.opacity = Math.abs(Math.sin(s.phase)) * s.maxOpacity;
    });
  }

  animate() {
    if (!this.isVisible) {
      this.animationId = null;
      return;
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.update();
    this.petals.forEach(p => this.drawPetal(p));
    this.sparkles.forEach(s => this.drawSparkle(s));
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
  }
}
