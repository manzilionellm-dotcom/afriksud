(() => {
  for (const panel of document.querySelectorAll('[data-tv-enquiry]')) {
    const button = panel.querySelector('[data-wa]');
    const fields = Array.from(panel.querySelectorAll('[data-detail]'));
    function update() {
      const details = fields.filter(field => field.value.trim())
        .map(field => field.dataset.detail + ' — ' + field.value.trim().slice(0, 90));
      const message = [panel.dataset.heading, panel.dataset.intent, ...details].join('\n');
      button.href = 'https://wa.me/' + panel.dataset.phone + '?text=' + encodeURIComponent(message);
    }
    panel.addEventListener('input', update);
    panel.addEventListener('change', update);
    update();
  }
})();
