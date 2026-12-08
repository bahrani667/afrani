/* ============================================
   Music Player (with graceful missing-audio handling)
   ============================================ */

class MusicPlayer {
  constructor() {
    this.audio = document.getElementById('bg-music');
    this.btn = document.getElementById('music-toggle');
    this.isPlaying = false;
    this.isAvailable = true;
    this.hasInteracted = false;

    if (!this.audio || !this.btn) return;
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

  play() {
    if (!this.isAvailable) return;
    this.audio.play().then(() => {
      this.isPlaying = true;
      this.btn.classList.add('playing');
      this.btn.setAttribute('aria-label', 'Jeda musik latar');
    }).catch(() => {
      this.isPlaying = false;
    });
  }

  pause() {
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
