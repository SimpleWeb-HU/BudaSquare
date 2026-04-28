// =========================================================
// Buda Square — module-specific JS (lightbox only)
// Navbar toggle is handled by the original bsq-original.js
// =========================================================

window.BSQ_openLightbox = function(imgUrl, downloadUrl, downloadName) {
  var lb = document.getElementById('bsqLightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'bsqLightbox';
    lb.className = 'bsq-lightbox';
    lb.innerHTML =
      '<button class="close" aria-label="Close">×</button>' +
      '<img alt="">' +
      '<a class="download" download>↓ Download PDF</a>';
    document.body.appendChild(lb);

    lb.querySelector('.close').addEventListener('click', closeLb);
    lb.addEventListener('click', function(e) {
      if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeLb();
    });
  }

  lb.querySelector('img').src = imgUrl;
  var dl = lb.querySelector('.download');
  if (downloadUrl) {
    dl.href = downloadUrl;
    if (downloadName) dl.setAttribute('download', downloadName);
    dl.style.display = '';
  } else {
    dl.style.display = 'none';
  }
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';

  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
};
