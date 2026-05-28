
  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));

  // Menu filter
  function filterMenu(cat, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.menu-card').forEach(card => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.style.display = show ? 'flex' : 'none';
      if (show) { card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'fadeUp .4s ease'; }
    });
  }

  // Sticky nav
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.background =
      window.scrollY > 50 ? 'rgba(10,28,18,0.98)' : 'rgba(14,45,26,0.95)';
  });

  // Mobile menu
  function toggleMenu() {
    const links = document.querySelector('.nav-links');
    const cta = document.querySelector('.nav-cta');
    const isOpen = links.style.display === 'flex';
    links.style.cssText = isOpen ? '' : 'display:flex;flex-direction:column;position:fixed;top:65px;left:0;right:0;background:rgba(10,28,18,0.98);padding:1.5rem 5vw;gap:1.2rem;z-index:99';
    cta.style.display = isOpen ? '' : 'none';
  }

  // Live open/closed badge
  function updateOpenBadge() {
    const now = new Date();
    const total = now.getHours() * 60 + now.getMinutes();
    const open = total >= (15 * 60 + 30) && total < (23 * 60);
    const badge = document.getElementById('openBadge');
    if (badge) {
      badge.textContent = open ? '● Open Now' : '● Currently Closed';
      badge.style.color = open ? '' : '#ffaaaa';
      badge.style.background = open ? '' : 'rgba(255,100,100,0.15)';
      badge.style.borderColor = open ? '' : 'rgba(255,100,100,0.3)';
    }
  }
  updateOpenBadge();
