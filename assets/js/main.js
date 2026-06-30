// MLCS Dabwali — site-wide JS (vanilla)
(function () {
  const SRC = 'https://www.mlcsdabwali.com/images';
  const G = 'https://www.mlcsdabwali.com/otdo_panel/uploads/gallery';

  window.MLCS = {
    school: {
      name: 'Merry Land Convent School',
      tagline: 'Learn To Live',
      affiliation: 'C.B.S.E. Affiliated',
      affiliationNo: '531029',
      established: 2006,
      address: 'Rania Road, Mandi Dabwali, Distt. Sirsa, Haryana',
      phones: ['+91 92155-27404', '01668-227404', '+91 94164-35705'],
      email: 'merrylandconventschool@gmail.com',
      society: 'Shree Luxmi Naraian Memorial Education Society',
      manager: 'Sh. Ganesh Kumar Anand',
      mapsUrl:
        'https://www.google.com/maps?q=Merry+Land+Convent+School+Mandi+Dabwali&output=embed',
    },
    docs: {
      mandatoryDisclosure: `${SRC}/mandatory-public-disclosure.pdf`,
      declaration: `${SRC}/declaration.pdf`,
      selfAffidavit: `${SRC}/self-affidavit.pdf`,
      transferCertificate: `${SRC}/transfer-certificate.pdf`,
      recognitionLetter: `${SRC}/recognition-letter.pdf`,
      nocCertificate: `${SRC}/noc-certificate.pdf`,
      affiliationLetter: `${SRC}/affiliation-letter.pdf`,
      societyRegistration: `${SRC}/society-registration.pdf`,
      memberList: `${SRC}/member-list.pdf`,
      feeStructure: `${SRC}/fee-structure.pdf`,
      annualReport: `${SRC}/annual-report.pdf`,
      buildingSafety: `${SRC}/building-safety-certificate.pdf`,
      fireSafety: `${SRC}/displaycert.aspx.pdf`,
      deoCertificate: `${SRC}/deo-certificate.pdf`,
      healthSanitation: `${SRC}/health-sanitation-certificate.pdf`,
      academicCalendar: `${SRC}/academy-calender.pdf`,
      pta: `${SRC}/parent-teacher-association.pdf`,
      boardResult: `${SRC}/result.pdf`,
      schoolLeavingCert: `${SRC}/transfer.pdf`,
    },
    SRC, G,
  };

  const NAV = [
    { label: 'Home', href: 'index' },
    { label: 'About Us', href: 'about' },
    { label: 'Gallery', href: 'gallery' },
    { label: 'Facilities', href: 'facilities' },
    { label: 'General Information', href: 'general-information' },
    { label: 'Mandatory Disclosure', href: 'mandatory-public-disclosure' },
  ];

  const DOWNLOADS = [
    { label: 'Syllabus', href: 'syllabus' },
    { label: 'Declaration', href: 'declaration' },
    { label: 'Self Affidavit', href: 'self-affidavit' },
    { label: 'Transfer Certificate', href: 'transfer-certificate' },
  ];

  function currentPath() {
    let p = window.location.pathname;
    if (!p.endsWith('/')) p += '/';
    return p;
  }

  function renderHeader() {
    const mount = document.getElementById('site-header');
    if (!mount) return;
    const cp = currentPath();
    const isActive = (href) =>
      href === '/'
        ? cp === '/'
        : cp.startsWith(href);
    const isInDownloads = cp.startsWith('/downloads/');

    mount.innerHTML = `
      <div class="top-bar">
        <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div class="d-flex flex-wrap align-items-center">
            <span><i class="bi bi-geo-alt-fill text-warning"></i> Rania Road, Mandi Dabwali, Sirsa</span>
            <span class="sep d-none d-md-inline">|</span>
            <a class="d-none d-md-inline" href="mailto:${MLCS.school.email}"><i class="bi bi-envelope-fill text-warning"></i> ${MLCS.school.email}</a>
          </div>
          <div class="d-flex align-items-center">
            <a href="tel:+919215527404"><i class="bi bi-telephone-fill text-warning"></i> +91 92155-27404</a>
            <span class="sep">|</span>
            <span class="d-none d-sm-inline">CBSE Affiliation No. ${MLCS.school.affiliationNo}</span>
          </div>
        </div>
      </div>
      <nav class="navbar navbar-expand-lg">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center w-25 gap-3" href="/">
            <img src="assets/images/logo.png" class="w-100" alt="Merry Land Convent School logo" />
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mainNav" aria-label="Toggle navigation">
            <i class="bi bi-list fs-2 text-navy"></i>
          </button>
          <div class="offcanvas offcanvas-end" tabindex="-1" id="mainNav">
            <div class="offcanvas-header border-bottom">
              <span class="brand-text">
                <span class="d-block name">Merry Land Convent</span>
                <span class="d-block sub">School Menu</span>
              </span>
              <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body">
              <ul class="navbar-nav ms-auto align-items-lg-center">
                ${NAV.map(
                  (n) => `
                  <li class="nav-item"><a class="nav-link ${isActive(n.href) ? 'active' : ''}" href="${n.href}">${n.label}</a></li>`
                ).join('')}
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle ${isInDownloads ? 'active' : ''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Downloads</a>
                  <ul class="dropdown-menu dropdown-menu-end">
                    ${DOWNLOADS.map((d) => `<li><a class="dropdown-item" href="${d.href}">${d.label}</a></li>`).join('')}
                  </ul>
                </li>
                <li class="nav-item ms-lg-3 mt-3 mt-lg-0">
                  <a class="btn btn-burgundy" href="/general-information/#contact">Contact</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    `;
  }


  // footer function 
  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;
    const year = new Date().getFullYear();
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <div class="d-flex align-items-center gap-3 mb-3">
                <img src="assets/images/logo.png" alt="School logo" style="height:64px"/>
              </div>
              <p style="color:#a9b1c8;">A CBSE-affiliated co-educational school in Mandi Dabwali, dedicated to nurturing every child's intellectual, emotional and creative growth since 2006.</p>
              <hr class="gold-divider"/>
              <p class="mb-1"><i class="bi bi-geo-alt-fill text-warning me-2"></i>${MLCS.school.address}</p>
              <p class="mb-1"><i class="bi bi-telephone-fill text-warning me-2"></i>${MLCS.school.phones.join(' · ')}</p>
              <p class="mb-0"><i class="bi bi-envelope-fill text-warning me-2"></i><a href="mailto:${MLCS.school.email}">${MLCS.school.email}</a></p>
            </div>
            <div class="col-6 col-lg-2">
              <h5>Explore</h5>
              <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
            </div>
            <div class="col-6 col-lg-3">
              <h5>Downloads</h5>
              <ul>${DOWNLOADS.map((d) => `<li><a href="${d.href}">${d.label}</a></li>`).join('')}</ul>
            </div>
            <div class="col-lg-3">
              <h5>School Hours</h5>
              <ul>
                <li>Monday – Saturday</li>
                <li>Office: 8:00 AM – 2:00 PM</li>
                <li>Academic Session: April – March</li>
                <li>Admissions: April – July</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom text-center text-md-start d-md-flex justify-content-between">
            <span>© ${year} Merry Land Convent School. All rights reserved.</span>
            <span>Affiliation No. ${MLCS.school.affiliationNo} · Run by ${MLCS.school.society}</span>
          </div>
        </div>
      </footer>
    `;
  }

  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
  }

  function initLightbox() {
    const tiles = document.querySelectorAll('[data-lightbox]');
    if (!tiles.length) return;
    const overlay = document.createElement('div');
    overlay.className = 'lb-overlay';
    overlay.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button><img alt=""/>';
    document.body.appendChild(overlay);
    const img = overlay.querySelector('img');
    const close = () => overlay.classList.remove('open');
    overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.classList.contains('lb-close')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    tiles.forEach((t) => t.addEventListener('click', () => {
      img.src = t.getAttribute('data-lightbox');
      img.alt = t.getAttribute('data-caption') || '';
      overlay.classList.add('open');
    }));
  }

  function initGalleryFilter() {
    const pills = document.querySelectorAll('[data-filter]');
    if (!pills.length) return;
    const items = document.querySelectorAll('[data-cat]');
    pills.forEach((p) =>
      p.addEventListener('click', () => {
        pills.forEach((x) => x.classList.remove('active'));
        p.classList.add('active');
        const f = p.getAttribute('data-filter');
        items.forEach((it) => {
          const show = f === 'All' || it.getAttribute('data-cat') === f;
          it.style.display = show ? '' : 'none';
        });
      })
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initReveal();
    initLightbox();
    initGalleryFilter();
  });
})();
