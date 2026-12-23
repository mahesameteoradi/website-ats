/**
 * Mengelola header lengket saat gulir dan panel MenuHP dengan kunci fokus.
 */
export function initNavigasi() {
  const header = document.querySelector('[data-header]');
  const progressBar = document.querySelector('[data-scroll-progress]');
  const tombolBuka = document.querySelector('[data-menu-buka]');
  const tombolTutup = document.querySelector('[data-menu-tutup]');
  const panelMenu = document.querySelector('[data-menu-panel]');
  const latarMenu = document.querySelector('[data-menu-latar]');

  // 1. Header lengket & top scroll progress bar
  if (header || progressBar) {
    let ticking = false;
    const perbaruiHeader = () => {
      ticking = false;
      if (header) {
        header.classList.toggle('header-padat', window.scrollY > 24);
      }
      if (progressBar) {
        const tinggiTotal = document.documentElement.scrollHeight - window.innerHeight;
        const rasio = tinggiTotal > 0 ? Math.min(1, Math.max(0, window.scrollY / tinggiTotal)) : 0;
        progressBar.style.transform = `scaleX(${rasio.toFixed(4)})`;
      }
    };
    perbaruiHeader();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(perbaruiHeader);
        }
      },
      { passive: true }
    );
  }

  // 2. Menu HP geser dengan kunci fokus
  if (!tombolBuka || !panelMenu) return;

  let elemenFokusSebelumnya = null;

  const dapatkanElemenFokus = () =>
    Array.from(
      panelMenu.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

  const bukaMenu = () => {
    elemenFokusSebelumnya = document.activeElement;
    panelMenu.hidden = false;
    if (latarMenu) latarMenu.hidden = false;
    requestAnimationFrame(() => {
      panelMenu.classList.add('terbuka');
      if (latarMenu) latarMenu.classList.add('terbuka');
    });
    tombolBuka.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    const fokusAwal = tombolTutup || dapatkanElemenFokus()[0];
    if (fokusAwal) fokusAwal.focus();
  };

  const tutupMenu = () => {
    panelMenu.classList.remove('terbuka');
    if (latarMenu) latarMenu.classList.remove('terbuka');
    tombolBuka.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    const selesaiTutup = () => {
      if (!panelMenu.classList.contains('terbuka')) {
        panelMenu.hidden = true;
        if (latarMenu) latarMenu.hidden = true;
      }
    };

    const durasi = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260;
    window.setTimeout(selesaiTutup, durasi);

    if (elemenFokusSebelumnya && typeof elemenFokusSebelumnya.focus === 'function') {
      elemenFokusSebelumnya.focus();
    } else {
      tombolBuka.focus();
    }
  };

  tombolBuka.addEventListener('click', () => {
    const sedangTerbuka = tombolBuka.getAttribute('aria-expanded') === 'true';
    if (sedangTerbuka) tutupMenu();
    else bukaMenu();
  });

  if (tombolTutup) {
    tombolTutup.addEventListener('click', tutupMenu);
  }

  if (latarMenu) {
    latarMenu.addEventListener('click', tutupMenu);
  }

  panelMenu.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a[href]')) {
      tutupMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (panelMenu.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      tutupMenu();
      return;
    }

    if (e.key === 'Tab') {
      const daftarFokus = dapatkanElemenFokus();
      if (daftarFokus.length === 0) return;

      const pertama = daftarFokus[0];
      const terakhir = daftarFokus[daftarFokus.length - 1];

      if (e.shiftKey && document.activeElement === pertama) {
        e.preventDefault();
        terakhir.focus();
      } else if (!e.shiftKey && document.activeElement === terakhir) {
        e.preventDefault();
        pertama.focus();
      }
    }
  });
}
