(() => {
  const nav = document.getElementById('header-nav');
  if (nav && !nav.querySelector('.site-logo')) {
    const logo = document.createElement('a');
    logo.className = 'site-logo';
    logo.href = '/';
    logo.setAttribute('aria-label', '返回首页');
    logo.textContent = 'E';
    nav.prepend(logo);
  }

  const current = (window.location.pathname.replace(/\/+$/, '') || '/');
  const isActive = (href) => {
    if (!href) return false;
    const path = new URL(href, window.location.origin).pathname.replace(/\/+$/, '') || '/';
    if (path === '/') return current === '/';
    return current === path || current.startsWith(path + '/');
  };

  const navItems = [...document.querySelectorAll('.main-nav-link-wrap')];
  navItems.forEach((item) => {
    const link = item.matches('a') ? item : item.querySelector('a');
    item.classList.toggle('nav-active', isActive(link?.getAttribute('href')));
  });
  if (navItems.length && !navItems.some((item) => item.classList.contains('nav-active'))) {
    navItems[0].classList.add('nav-active');
  }

  const sideItems = [...document.querySelectorAll('.sidebar-menu-link-wrap')];
  sideItems.forEach((item) => {
    const link = item.querySelector('a');
    item.classList.toggle('link-active', isActive(link?.getAttribute('href')));
  });
  if (sideItems.length && !sideItems.some((item) => item.classList.contains('link-active'))) {
    sideItems[0].classList.add('link-active');
  }

  if (document.querySelector('.article-inner')) {
    document.body.classList.add('is-post');
  }

  const main = document.querySelector('#main');
  const posts = main ? [...main.querySelectorAll(':scope > .post-wrapper')] : [];
  if (posts.length) {
    posts[0].classList.add('featured-post');
    if (!main.querySelector('.section-head')) {
      const head = document.createElement('div');
      head.className = 'section-head';
      head.innerHTML = '<div><h2>最新文章</h2><p>NOTES &amp; ESSAYS</p></div><a class="section-link" href="/archives">全部文章</a>';
      main.prepend(head);
    }
  }

  const railItems = [...document.querySelectorAll('.floating-rail .rail-link')];
  railItems.forEach((link) => {
    link.classList.toggle('active', isActive(link.dataset.path));
  });
  if (railItems.length && !railItems.some((link) => link.classList.contains('active'))) {
    railItems[0].classList.add('active');
  }

  const themeButton = document.querySelector('.rail-theme');
  if (themeButton) {
    themeButton.addEventListener('click', () => {
      document.querySelector('#sub-nav .dark-mode-btn')?.click();
    });
  }

  const categoryStat = document.querySelector('.sidebar-state-category');
  if (categoryStat && !categoryStat.querySelector('a')) {
    const link = document.createElement('a');
    link.href = '/categories/';
    link.style.color = 'inherit';
    link.style.textDecoration = 'none';
    link.setAttribute('aria-label', '查看文章分类');
    while (categoryStat.firstChild) link.appendChild(categoryStat.firstChild);
    categoryStat.appendChild(link);
  }
})();
