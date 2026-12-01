const badgePreview = document.querySelector('.badge-preview');

if (typeof badgePreview?.showModal === 'function') {
  const previewTitle = badgePreview.querySelector('h2');
  const previewImage = badgePreview.querySelector('img');

  document.querySelectorAll('.hero-badge').forEach((badge) => {
    badge.setAttribute('aria-haspopup', 'dialog');

    badge.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      previewTitle.textContent = badge.querySelector('img').alt;
      previewImage.src = badge.href;
      badgePreview.showModal();
    });
  });
}
