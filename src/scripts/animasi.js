/**
 * Utilitas animasi ringan:
 * - Menandai .js-aktif agar konten tetap tampil bila JS gagal
 * - Reveal-on-scroll dengan IntersectionObserver
 * - Riak sakura halus pada tombol utama
 */
export function initAnimasiUmum() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-aktif');

  const revealElems = document.querySelectorAll('[data-reveal]');
  if (revealElems.length > 0) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealElems.forEach((el) => el.classList.add('terlihat'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('terlihat');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
      );
      revealElems.forEach((el) => observer.observe(el));
    }
  }

  // Riak sakura kecil saat tombol utama ditekan
  if (!reducedMotion) {
    document.addEventListener('pointerdown', (e) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest('.tombol-utama');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const riak = document.createElement('span');
      riak.className = 'riak-sakura';
      riak.style.left = `${e.clientX - rect.left}px`;
      riak.style.top = `${e.clientY - rect.top}px`;
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(riak);
      window.setTimeout(() => riak.remove(), 520);
    });
  }
}
