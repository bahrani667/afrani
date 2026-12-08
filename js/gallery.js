/* ============================================
   Gallery Lightbox
   ============================================ */

class Gallery {
  constructor() {
    this.lightbox = document.getElementById('lightbox');
    this.lightboxImg = document.getElementById('lightbox-img');
    this.items = document.querySelectorAll('.gallery-item');
    this.currentIndex = 0;
    this.touchStartX = 0;

    if (!this.lightbox || !this.items.length) return;
    this.init();
  }

  init() {
    this.items.forEach((item, i) => {
      item.addEventListener('click', () => this.open(i));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.open(i);
        }
      });
    });

    document.querySelector('.lightbox-close')?.addEventListener('click', () => this.close());
    document.querySelector('.lightbox-prev')?.addEventListener('click', () => this.prev());
    document.querySelector('.lightbox-next')?.addEventListener('click', () => this.next());

    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (!this.lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    this.lightbox.addEventListener('touchstart', (e) => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.lightbox.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - this.touchStartX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) this.prev();
        else this.next();
      }
    }, { passive: true });
  }

  open(index) {
    this.currentIndex = index;
    this.updateImage();
    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.updateImage();
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.updateImage();
  }

  updateImage() {
    const img = this.items[this.currentIndex].querySelector('img');
    if (img && this.lightboxImg) {
      this.lightboxImg.src = img.src;
      this.lightboxImg.alt = img.alt;
    }
  }
}
