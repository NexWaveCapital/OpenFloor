/**
 * Click-to-load players. The page ships with a link to the publisher's page; this turns that link into
 * a play button that swaps in the publisher's own player. No request leaves the site before the click.
 */

/** Adds autoplay, and a start time where the player takes one. */
export function playerUrl(src: string, start = 0): string {
  const url = new URL(src);
  if (url.hostname === 'www.youtube-nocookie.com') {
    url.searchParams.set('autoplay', '1');
    if (start > 0) url.searchParams.set('start', String(Math.floor(start)));
  }
  return url.href;
}

function load(box: HTMLElement, src: string, title: string, start: number) {
  const frame = document.createElement('iframe');
  frame.src = playerUrl(src, start);
  frame.title = title;
  frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  // YouTube refuses to play when it cannot tell which site the player is on.
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  box.replaceChildren(frame);
  box.dataset.loaded = '';
  frame.focus();
}

/** Turns on the "jump to a part" buttons, which ship disabled because they do nothing without scripts. */
function setUpJumps(root: ParentNode, box: HTMLElement, play: (start: number) => void) {
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-media-start]')) {
    button.disabled = false;
    button.addEventListener('click', () => {
      play(Number(button.dataset.mediaStart));
      box.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }
}

export function setUpMediaPlayers(root: ParentNode = document) {
  const box = root.querySelector<HTMLElement>('[data-media-player]');
  const video = box?.querySelector('video');
  if (box && video) {
    setUpJumps(root, box, (start) => {
      video.currentTime = start;
      void video.play();
    });
    return;
  }
  const link = box?.querySelector<HTMLAnchorElement>('[data-media-src]');
  const src = link?.dataset.mediaSrc;
  if (!box || !link || !src) return;
  const title = link.dataset.mediaTitle ?? '';

  // With scripts running the link behaves as a button, so describe it as one.
  link.setAttribute('role', 'button');
  const label = link.querySelector<HTMLElement>('[data-media-label]');
  if (label?.dataset.embedLabel) label.textContent = label.dataset.embedLabel;
  link.querySelector('[data-media-newtab]')?.remove();

  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    load(box, src, title, 0);
  });
  link.addEventListener('keydown', (event) => {
    if (event.key !== ' ') return;
    event.preventDefault();
    load(box, src, title, 0);
  });

  setUpJumps(root, box, (start) => load(box, src, title, start));
}
