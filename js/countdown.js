/* ============================================
   Countdown Timer (Timezone-Aware)
   ============================================ */

class CountdownTimer {
  constructor(targetDate, containerId, options = {}) {
    this.targetDate = new Date(targetDate).getTime();
    this.container = document.getElementById(containerId);
    if (!this.container || Number.isNaN(this.targetDate)) return;

    this.statusEl = document.getElementById(options.statusId || 'countdown-status');
    this.durationMs = (options.eventDurationHours || 4) * 60 * 60 * 1000;
    this.timezoneLabel = options.timezoneLabel || 'WIB';

    this.els = {
      days: this.container.querySelector('[data-days]'),
      hours: this.container.querySelector('[data-hours]'),
      minutes: this.container.querySelector('[data-minutes]'),
      seconds: this.container.querySelector('[data-seconds]')
    };

    this.prevValues = { days: -1, hours: -1, minutes: -1, seconds: -1 };
    this.interval = null;
  }

  start() {
    if (!this.container) return;
    this.update();
    this.interval = setInterval(() => this.update(), 1000);
  }

  update() {
    const now = Date.now();
    const diff = this.targetDate - now;

    if (diff <= 0) {
      clearInterval(this.interval);
      this.setValues({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      if (this.statusEl) {
        const elapsed = Math.abs(diff);
        this.statusEl.textContent =
          elapsed <= this.durationMs
            ? 'Akad Nikah Sedang Berlangsung'
            : 'Alhamdulillah, Akad Nikah Telah Dilaksanakan';
      }
      return;
    }

    if (this.statusEl && !this.statusEl.textContent) {
      this.statusEl.textContent = `Waktu Akad Nikah (${this.timezoneLabel})`;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    this.setValues({ days, hours, minutes, seconds });
  }

  setValues(vals) {
    Object.keys(vals).forEach(key => {
      if (this.els[key] && vals[key] !== this.prevValues[key]) {
        this.els[key].textContent = String(vals[key]).padStart(2, '0');
        this.els[key].style.animation = 'none';
        void this.els[key].offsetHeight;
        this.els[key].style.animation = 'countPulse 0.3s ease';
        this.prevValues[key] = vals[key];
      }
    });
  }

  destroy() {
    if (this.interval) clearInterval(this.interval);
  }
}
