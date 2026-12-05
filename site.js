for (const link of document.querySelectorAll('[data-dialog]')) {
  const dialog = document.getElementById(`dialog-${link.dataset.dialog}`);
  if (!dialog?.showModal) continue;
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', dialog.id);

  link.addEventListener('click', event => {
    if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (dialog.open) return;
    const frame = dialog.querySelector('iframe[data-src]');
    if (frame && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
    dialog.addEventListener('close', () => {
      frame?.removeAttribute('src');
      link.focus();
    }, { once: true });
    dialog.showModal();
  });
}

const bookingPanel = document.querySelector('.booking-panel');
if (bookingPanel) {
  bookingPanel.addEventListener('click', event => {
    if (event.target !== bookingPanel) return;
    const bounds = bookingPanel.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
      bookingPanel.close();
    }
  });
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in-view');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach(element => reveal.observe(element));
}

for (const disclosure of document.querySelectorAll('.mobile-nav')) {
  disclosure.addEventListener('click', event => {
    if (event.target.closest('a')) disclosure.open = false;
  });
  disclosure.addEventListener('keydown', event => {
    if (event.key === 'Escape' && disclosure.open) {
      disclosure.open = false;
      disclosure.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (disclosure.open && !disclosure.contains(event.target)) disclosure.open = false;
  });
}

for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const picker = gallery.querySelector('.gallery-picker');
  const controls = [...picker.querySelectorAll('button')];
  const slides = [...gallery.querySelectorAll('.gallery-slide')];

  function showSlide(selected) {
    slides.forEach((slide, index) => {
      slide.hidden = index !== selected;
      controls[index].setAttribute('aria-pressed', index === selected);
    });
  }

  controls.forEach((button, index) => {
    button.addEventListener('click', () => {
      slides[index].querySelector('img').loading = 'eager';
      showSlide(index);
    });
  });
  showSlide(0);
  gallery.classList.add('gallery-ready');
  picker.hidden = false;
}
