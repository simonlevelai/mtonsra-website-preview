const releases = [
  {
    title: 'Written in Silence',
    type: 'Album',
    year: '2022',
    image: 'https://f4.bcbits.com/img/a0739382419_5.jpg',
    quote: 'Blends delicate harmony with angular rhythms and muscular riffs.',
    quoteSource: 'Bandcamp',
    description: 'The debut album: written at distance and shaped through long friendship.',
    url: 'https://mtonsra.bandcamp.com/album/written-in-silence',
    tracks: ['Colossus', 'Into the Light', 'Calls My Name', 'Elemental', 'One Breath', 'Nobody Said', 'Interstellar', 'Comeback', 'Total', 'Intervened']
  },
  {
    title: 'Dartmoor Sessions #1',
    type: 'Live EP',
    year: '2026',
    image: '/assets/dartmoor-sessions-cover.jpg',
    description: 'Four stripped-back live recordings from Dartmoor.',
    url: 'https://mtonsra.bandcamp.com/album/dartmoor-sessions-1',
    featured: true,
    tracks: ['Closer to God (Dartmoor Sessions)', 'Voices (Dartmoor Sessions)', 'One Breath (Dartmoor Sessions)', 'Fever Dream (Dartmoor Sessions)']
  },
  {
    title: 'Sacred Time',
    type: 'Album',
    year: '2024',
    image: 'https://f4.bcbits.com/img/a0462066026_5.jpg',
    quote: 'A work of atmosphere, of raw intimacy and tension.',
    quoteSource: 'Punktastic',
    description: 'The second album: expansive arrangements, heavier dynamics and bigger releases.',
    url: 'https://mtonsra.bandcamp.com/album/sacred-time-2',
    tracks: ['Emergent', 'Fever Dream', 'I Question I', 'Integration', 'Revelation', 'The Depths We Dive', "The Kings' Return", 'Universal', 'Voices']
  }
];

const videos = [
  { label: 'Live session', title: 'Closer To God — Dartmoor Sessions #1', copy: 'A live take from Dartmoor Sessions #1.', url: 'https://youtu.be/k1d8KJvcuxc' },
  { label: 'Festival', title: 'ArcTanGent Festival 2025 highlights', copy: 'A glimpse of the band live at ArcTanGent.', url: 'https://youtu.be/8QHnqkjUh0o' },
  { label: 'Official video', title: 'Emergent — Sacred Time', copy: 'From the Sacred Time album.', url: 'https://www.youtube.com/watch?v=nyLi3Cor-9I' },
  { label: 'Documentary', title: 'MT. ONSRA Documentary', copy: 'A longer look at the band.', url: 'https://youtu.be/kHR5mI8-Snc' }
];

const shows = [
  { date: '26 Mar 2026', city: 'Bristol', note: 'Tickets and details via the current Mt. Onsra links page.', url: 'https://hdfst.uk/e139999' },
  { date: '27 Mar 2026', city: 'Dartington', note: 'Tickets and details via the current Mt. Onsra links page.', url: 'https://wegottickets.com/event/689809/' },
  { date: '28 Mar 2026', city: 'Exeter', note: 'Tickets and details via the current Mt. Onsra links page.', url: 'https://wegottickets.com/event/679686' }
];

const escapeHtml = (value) => value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

function renderReleases() {
  const grid = document.querySelector('[data-release-grid]');
  if (!grid) return;
  grid.innerHTML = releases.map((release, index) => `
    <article class="release-card reveal ${release.featured ? 'is-featured' : ''}" style="transition-delay: ${index * 70}ms">
      <img src="${release.image}" alt="${escapeHtml(release.title)} artwork" loading="lazy">
      <div class="release-meta"><span>${escapeHtml(release.type)}</span><span>${escapeHtml(release.year)}</span></div>
      <h3>${escapeHtml(release.title)}</h3>
      ${release.quote ? `<blockquote class="release-quote"><p>“${escapeHtml(release.quote)}”</p><cite>${escapeHtml(release.quoteSource)}</cite></blockquote>` : ''}
      <p>${escapeHtml(release.description)}</p>
      <ol class="tracklist">
        ${release.tracks.map((track) => `<li>${escapeHtml(track)}</li>`).join('')}
      </ol>
      <a class="pill ${release.featured ? 'pill-gold' : 'pill-ghost'}" href="${release.url}">${release.featured ? 'Listen to the EP' : 'Listen / buy'}</a>
    </article>
  `).join('');
}

function renderVideos() {
  const list = document.querySelector('[data-video-list]');
  if (!list) return;
  list.innerHTML = videos.map((video, index) => `
    <article class="video-item reveal" style="transition-delay: ${index * 70}ms">
      <p class="kicker">${escapeHtml(video.label)}</p>
      <h3>${escapeHtml(video.title)}</h3>
      <p>${escapeHtml(video.copy)}</p>
      <a class="text-link" href="${video.url}">Watch on YouTube</a>
    </article>
  `).join('');
}

function renderShows() {
  const grid = document.querySelector('[data-show-grid]');
  if (!grid) return;
  grid.innerHTML = shows.map((show, index) => `
    <article class="show-card reveal" style="transition-delay: ${index * 70}ms">
      <p class="show-date">${escapeHtml(show.date)}</p>
      <h3>${escapeHtml(show.city)}</h3>
      <p>${escapeHtml(show.note)}</p>
      <a class="text-link" href="${show.url}">Tickets</a>
    </article>
  `).join('');
}

function initNavigation() {
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const links = document.querySelector('[data-nav-links]');

  window.addEventListener('scroll', () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  toggle?.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    document.body.classList.toggle('nav-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links?.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
      links.classList.remove('is-open');
      document.body.classList.remove('nav-open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function initLazyYoutube() {
  document.querySelectorAll('[data-youtube-id]').forEach((button) => {
    button.addEventListener('click', () => {
      const videoId = button.dataset.youtubeId;
      if (!videoId) return;
      const title = button.getAttribute('aria-label')?.replace(/^Load\s+/, '') || 'Mt. Onsra YouTube video';
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.allowFullscreen = true;
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      button.classList.add('is-loaded');
      button.replaceChildren(iframe);
    }, { once: true });
  });
}

renderReleases();
renderVideos();
renderShows();
initNavigation();
initReveal();
initLazyYoutube();
