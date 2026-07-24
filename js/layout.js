/* =============================================
   VRINDA TOURS — shared header & footer
   Injected into #site-nav and #site-footer on every page
   so the navbar, logo and footer stay identical everywhere.
   Set data-active on #site-nav to highlight the current link:
   home | about | services | gallery | contact
   ============================================= */
(function () {
  // Clean, legible emblem: sun over a temple spire over the Ganga, on a teal medallion.
  var LOGO =
    '<span class="logo-icon">' +
    '<svg class="logo-badge" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="23" fill="#16414e"/>' +
      '<circle cx="24" cy="24" r="22" fill="none" stroke="#f0b24a" stroke-width="1.4"/>' +
      '<circle cx="24" cy="13.5" r="3" fill="#f0b24a"/>' +
      '<path d="M24 17.5 L33 34 L15 34 Z" fill="#e07b39"/>' +
      '<path d="M24 21.5 L29.5 34 L18.5 34 Z" fill="#f0b24a"/>' +
      '<path d="M11 37.5 q3.25 -2.4 6.5 0 t6.5 0 t6.5 0" fill="none" stroke="#8fbcc7" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M12.5 41 q3 -2.2 6 0 t6 0 t6 0" fill="none" stroke="#5f97a6" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>' +
    '</svg></span>' +
    '<span class="logo-text-wrap">' +
      '<span class="logo-name">VRINDA <span class="logo-accent">TOURS</span></span>' +
      '<span class="logo-tagline">Discover. Experience. Journey.</span>' +
    '</span>';

  var NAV =
    '<nav class="navbar" id="navbar"><div class="container nav-container">' +
      '<a href="index.html" class="logo">' + LOGO + '</a>' +
      '<ul class="nav-links" id="navLinks">' +
        '<li><a href="index.html" class="nav-link" data-nav="home">Home</a></li>' +
        '<li><a href="about.html" class="nav-link" data-nav="about">About Us</a></li>' +
        '<li class="nav-dropdown" id="servicesDrop">' +
          '<a class="nav-link" data-nav="services" tabindex="0" role="button" aria-haspopup="true" aria-expanded="false">Services <i class="fas fa-chevron-down caret"></i></a>' +
          '<div class="dropdown-menu">' +
            '<div class="dropdown-label">Domestic &mdash; across India</div>' +
            '<a href="destinations.html"><i class="fas fa-map-location-dot"></i> Destinations</a>' +
            '<a href="jyotirlingas.html"><i class="fas fa-om"></i> 12 Jyotirlinga Yatra</a>' +
            '<a href="tours.html"><i class="fas fa-route"></i> Tour Packages</a>' +
            '<a href="cabs.html"><i class="fas fa-taxi"></i> Cabs &amp; Taxis</a>' +
            '<a href="hotels.html"><i class="fas fa-hotel"></i> Hotels &amp; Stays</a>' +
          '</div>' +
        '</li>' +
        '<li><a href="gallery.html" class="nav-link" data-nav="gallery">Gallery</a></li>' +
        '<li><a href="contact.html" class="nav-link" data-nav="contact">Contact Us</a></li>' +
      '</ul>' +
      '<div class="nav-right">' +
        '<a href="booking.html" class="btn-nav"><i class="fas fa-paper-plane"></i> Plan My Trip</a>' +
        '<button class="menu-toggle" id="menuToggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</div></nav>';

  var FOOTER =
    '<footer class="footer"><div class="footer-top"><div class="container footer-grid">' +
      '<div class="footer-brand">' +
        '<a href="index.html" class="logo">' + LOGO + '</a>' +
        '<p>India’s trusted travel partner — tours, the 12 Jyotirlinga Yatra, cabs and hotels across every state, planned by people who love the road.</p>' +
        '<div class="social-links">' +
          '<a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>' +
          '<a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>' +
          '<a href="https://wa.me/918317043815" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
          '<a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>' +
        '</div>' +
      '</div>' +
      '<div class="footer-links"><h4>Explore</h4><ul>' +
        '<li><a href="index.html">Home</a></li>' +
        '<li><a href="about.html">About Us</a></li>' +
        '<li><a href="destinations.html">Destinations</a></li>' +
        '<li><a href="gallery.html">Gallery</a></li>' +
        '<li><a href="contact.html">Contact</a></li>' +
      '</ul></div>' +
      '<div class="footer-links"><h4>Services</h4><ul>' +
        '<li><a href="jyotirlingas.html">12 Jyotirlinga Yatra</a></li>' +
        '<li><a href="tours.html">Tour Packages</a></li>' +
        '<li><a href="cabs.html">Cab Booking</a></li>' +
        '<li><a href="hotels.html">Hotels &amp; Stays</a></li>' +
        '<li><a href="booking.html">Custom Trips</a></li>' +
      '</ul></div>' +
      '<div class="footer-contact"><h4>Contact Us</h4>' +
        '<div class="contact-item"><i class="fas fa-phone-alt"></i><a href="tel:+918317043815">+91 83170 43815</a></div>' +
        '<div class="contact-item"><i class="fas fa-envelope"></i><a href="mailto:info@vrinda-tours.com">info@vrinda-tours.com</a></div>' +
        '<div class="contact-item"><i class="fas fa-map-marker-alt"></i><span>Head Office — Varanasi, Uttar Pradesh, India</span></div>' +
        '<a href="https://wa.me/918317043815" class="whatsapp-btn-footer"><i class="fab fa-whatsapp"></i> Chat on WhatsApp</a>' +
      '</div>' +
    '</div></div>' +
    '<div class="footer-bottom"><div class="container"><p>&copy; 2026 Vrinda Tours. All rights reserved. | India Tours &amp; Travel — <em>Discover. Experience. Journey.</em></p></div></div>' +
    '</footer>' +
    '<a href="https://wa.me/918317043815" class="whatsapp-float" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
    '<button class="back-to-top" aria-label="Back to top"><i class="fas fa-arrow-up"></i></button>';

  // ---- Inject ----
  var navMount = document.getElementById('site-nav');
  var footMount = document.getElementById('site-footer');
  var active = navMount ? (navMount.getAttribute('data-active') || '') : '';
  if (navMount) navMount.innerHTML = NAV;
  if (footMount) footMount.innerHTML = FOOTER;

  // ---- Active link ----
  if (active) {
    var link = document.querySelector('.nav-link[data-nav="' + active + '"]');
    if (link) link.classList.add('active');
  }

  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  // ---- Navbar transparency: transparent over a full hero, solid otherwise ----
  var hasHero = !!document.querySelector('.hero');
  function applyScrolled() {
    if (!hasHero || window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  applyScrolled();
  window.addEventListener('scroll', applyScrolled, { passive: true });

  // ---- Interactions via event delegation (robust to injection timing) ----
  function $(id) { return document.getElementById(id); }

  document.addEventListener('click', function (e) {
    var navLinks = $('navLinks');
    var menuToggle = $('menuToggle');
    var drop = $('servicesDrop');

    // Hamburger toggle
    if (e.target.closest('#menuToggle')) {
      e.preventDefault();
      if (navLinks) navLinks.classList.toggle('open');
      if (menuToggle) menuToggle.classList.toggle('active');
      return;
    }
    // Services dropdown trigger (the .nav-link with no href inside the dropdown)
    var trigger = e.target.closest('#servicesDrop > .nav-link');
    if (trigger) {
      e.preventDefault();
      if (drop) {
        var open = drop.classList.toggle('open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      return;
    }
    // A real link inside the mobile drawer → let it navigate, but close the drawer
    if (e.target.closest('#navLinks a[href]')) {
      if (navLinks) navLinks.classList.remove('open');
      if (menuToggle) menuToggle.classList.remove('active');
      return;
    }
    // Back to top
    if (e.target.closest('.back-to-top')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Click anywhere outside the navbar → close everything
    if (!e.target.closest('#navbar')) {
      if (navLinks) navLinks.classList.remove('open');
      if (menuToggle) menuToggle.classList.remove('active');
      if (drop) drop.classList.remove('open');
    }
  });

  // ---- Back-to-top visibility ----
  window.addEventListener('scroll', function () {
    var btt = document.querySelector('.back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
})();
