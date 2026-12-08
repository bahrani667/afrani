/* ============================================
   Music Player (with graceful missing-audio handling)
   ============================================ */

class MusicPlayer {
  constructor(options = {}) {
    this.audio = document.getElementById('bg-music');
    this.btn = document.getElementById('music-toggle');
    this.isPlaying = false;
    this.isAvailable = true;
    this.hasInteracted = false;
    this.targetVolume = options.volume ?? 0.28;
    this.fadeInterval = null;

    if (!this.audio || !this.btn) return;
    this.audio.volume = this.targetVolume;
    this.init();
  }

  init() {
    const markUnavailable = () => {
      this.isAvailable = false;
      this.isPlaying = false;
      this.btn.classList.remove('playing');
      this.btn.classList.add('is-unavailable');
      this.btn.setAttribute('aria-disabled', 'true');
      this.btn.setAttribute('aria-label', 'Musik latar belum tersedia');
      this.btn.title = 'Musik latar belum tersedia';
    };

    this.audio.addEventListener('error', markUnavailable);
    this.audio.querySelector('source')?.addEventListener('error', markUnavailable);

    this.btn.addEventListener('click', () => this.toggle());

    const autoPlay = () => {
      if (!this.hasInteracted && this.isAvailable) {
        this.hasInteracted = true;
        this.play();
      }
    };
    document.addEventListener('click', autoPlay, { once: true });
    document.addEventListener('touchstart', autoPlay, { once: true });
  }

  fadeIn() {
    if (this.fadeInterval) clearInterval(this.fadeInterval);
    this.audio.volume = 0;
    const step = 0.02;
    this.fadeInterval = setInterval(() => {
      if (!this.isPlaying) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
        return;
      }
      const nextVol = Math.min(this.audio.volume + step, this.targetVolume);
      this.audio.volume = nextVol;
      if (nextVol >= this.targetVolume) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
      }
    }, 120);
  }

  play() {
    if (!this.isAvailable || this.isPlaying) return;
    this.hasInteracted = true;
    this.audio.volume = 0;
    this.audio.play().then(() => {
      this.isPlaying = true;
      this.btn.classList.add('playing');
      this.btn.setAttribute('aria-label', 'Jeda musik latar');
      this.fadeIn();
    }).catch(() => {
      this.isPlaying = false;
    });
  }

  pause() {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
    this.audio.pause();
    this.isPlaying = false;
    this.btn.classList.remove('playing');
    this.btn.setAttribute('aria-label', 'Putar musik latar');
  }

  toggle() {
    if (!this.isAvailable) return;
    this.hasInteracted = true;
    if (this.isPlaying) this.pause();
    else this.play();
  }
}
