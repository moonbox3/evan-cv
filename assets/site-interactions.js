/* Fixed interaction categories for the public portfolio; no link destinations or contact details are sent. */
(() => {
  'use strict';
  if (window.location.protocol !== 'https:' || window.location.hostname !== 'evanm.me' || window.__evanCVInteractionTracking) return;
  window.__evanCVInteractionTracking = true;

  function eventName(anchor) {
    let destination;
    try { destination = new URL(anchor.href, window.location.href); } catch { return null; }
    if (destination.username || destination.password) return null;
    const host = destination.hostname.toLowerCase();
    if (anchor.closest('.contact-row')) {
      if (destination.protocol === 'mailto:') return 'cv_contact_email_click';
      if (destination.protocol !== 'https:') return null;
      if (host === 'linkedin.com' || host === 'www.linkedin.com') return 'cv_contact_linkedin_click';
      if (host === 'github.com' || host === 'www.github.com') return 'cv_contact_github_click';
      return null;
    }
    if (destination.protocol !== 'https:') return null;
    if (anchor.closest('.project-card')) {
      if (host === 'apps.apple.com') return 'cv_app_store_click';
      if (host === 'github.com' || host === 'www.github.com') return 'cv_project_github_click';
      if (['dozibabymonitor.app', 'gettruefast.com', 'pathwyze.net', 'www.pathwyze.net'].includes(host)) return 'cv_project_website_click';
      return null;
    }
    if (anchor.closest('.paper-card')) return 'cv_paper_click';
    if (host === 'evanm.me' && (destination.pathname === '/blog' || destination.pathname.startsWith('/blog/'))) return 'cv_blog_click';
    return null;
  }

  document.addEventListener('click', event => {
    const target = event.target?.closest ? event.target : event.target?.parentElement;
    const anchor = target?.closest?.('a[href]');
    if (!anchor || typeof window.gtag !== 'function') return;
    const name = eventName(anchor);
    if (!name) return;
    // Use only fixed paths, never the source page query, hash or destination URL.
    const page = window.location.pathname.startsWith('/blog') ? '/blog/' : '/';
    try { window.gtag('event', name, { page_location: 'https://evanm.me' + page, page_path: page }); } catch { /* Analytics never blocks navigation. */ }
  });
})();
