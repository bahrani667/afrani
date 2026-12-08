/* ============================================
   Digital Guest Book (localStorage)
   ============================================ */

class GuestBook {
  constructor() {
    this.form = document.getElementById('guestbook-form');
    this.messagesEl = document.getElementById('guestbook-messages');
    this.storageKey = 'wedding_guestbook_v2';

    if (!this.form || !this.messagesEl) return;
    this.init();
  }

  init() {
    try {
      localStorage.removeItem('wedding_guestbook');
    } catch {
      // Ignore storage access errors
    }
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.addMessage();
    });
    this.loadMessages();
  }

  getMessages() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch {
      return [];
    }
  }

  saveMessages(msgs) {
    localStorage.setItem(this.storageKey, JSON.stringify(msgs));
  }

  addMessage() {
    const nameEl = this.form.querySelector('[name="gb-name"]');
    const textEl = this.form.querySelector('[name="gb-message"]');
    const name = nameEl?.value.trim();
    const text = textEl?.value.trim();

    if (!name || !text) return;

    const msgs = this.getMessages();
    const msg = {
      id: Date.now(),
      name,
      text,
      time: new Date().toISOString()
    };
    msgs.unshift(msg);
    this.saveMessages(msgs);
    this.renderMessage(msg, true);

    nameEl.value = '';
    textEl.value = '';
  }

  loadMessages() {
    const msgs = this.getMessages();
    msgs.forEach(m => this.renderMessage(m, false));
  }

  renderMessage(msg, animate) {
    const el = document.createElement('div');
    el.className = 'guestbook-msg';
    if (!animate) el.style.animation = 'none';

    const time = this.formatTime(msg.time);
    el.innerHTML = `
      <span class="msg-name">${this.escapeHtml(msg.name)}</span>
      <p class="msg-text">${this.escapeHtml(msg.text)}</p>
      <span class="msg-time">${time}</span>
    `;

    if (animate) {
      this.messagesEl.prepend(el);
    } else {
      this.messagesEl.appendChild(el);
    }
  }

  formatTime(iso) {
    const d = new Date(iso);
    const now = new Date();
    const diff = now - d;
    if (diff < 60000) return 'Baru saja';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} menit lalu`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} jam lalu`;
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}
