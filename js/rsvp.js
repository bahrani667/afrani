/* ============================================
   RSVP Form -> WhatsApp
   ============================================ */

class RSVPForm {
  constructor() {
    this.form = document.getElementById('rsvp-form');
    this.successEl = document.getElementById('rsvp-success');
    this.errorEl = document.getElementById('rsvp-error');
    this.resetBtn = document.getElementById('rsvp-reset-btn');
    this.waNumber = '6285345678755';
    this.coupleName = 'Bahrani & Afrida';

    if (!this.form) return;
    this.init();
  }

  init() {
    this.prefillGuestName();

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.clearError();
      if (this.validate()) this.submit();
    });

    this.resetBtn?.addEventListener('click', () => {
      this.successEl?.classList.remove('active');
      this.form.style.display = '';
    });
  }

  prefillGuestName() {
    const nameInput = this.form.querySelector('[name="rsvp-name"]');
    if (!nameInput || nameInput.value.trim()) return;

    const params = new URLSearchParams(window.location.search);
    const rawName = params.get('to') || params.get('guest') || params.get('nama');
    const greetingName = document.getElementById('guest-name')?.textContent?.trim();
    const sourceName = rawName ? rawName.replace(/\+/g, ' ').trim() : greetingName;

    if (!sourceName || sourceName.toLowerCase() === 'tamu undangan') return;
    nameInput.value = sourceName.slice(0, 60);
  }

  validate() {
    const name = this.form.querySelector('[name="rsvp-name"]');
    const attendance = this.form.querySelector('[name="attendance"]:checked');

    if (!name.value.trim()) {
      this.showError(name, 'Mohon isi nama lengkap Anda terlebih dahulu.');
      return false;
    }
    if (!attendance) {
      this.showError(null, 'Mohon pilih konfirmasi kehadiran Anda.');
      return false;
    }
    return true;
  }

  showError(el, msg) {
    if (el) {
      el.classList.add('is-invalid');
      el.focus();
    }
    if (this.errorEl) this.errorEl.textContent = msg;
  }

  clearError() {
    this.form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    if (this.errorEl) this.errorEl.textContent = '';
  }

  submit() {
    const data = new FormData(this.form);
    const name = data.get('rsvp-name').trim();
    const guests = data.get('rsvp-guests') || '1';
    const attendance = data.get('attendance');
    const message = (data.get('rsvp-message') || '').trim();
    const allergy = (data.get('rsvp-allergy') || '').trim() || '-';

    const attendText = attendance === 'hadir' ? 'Insya Allah Hadir' : 'Berhalangan Hadir';
    const wishText = message || 'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fi khair.';

    const waMessage = encodeURIComponent(
      `*RSVP Akad Nikah | ${this.coupleName}*\n` +
      `Nama Tamu      : ${name}\n` +
      `Konfirmasi     : ${attendText}\n` +
      `Jumlah Tamu    : ${guests} orang\n` +
      `Catatan/Alergi : ${allergy}\n\n` +
      `Ucapan & Doa:\n${wishText}`
    );

    const waUrl = `https://wa.me/${this.waNumber}?text=${waMessage}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    this.form.style.display = 'none';
    this.successEl?.classList.add('active');
  }
}
