const motion = matchMedia('(prefers-reduced-motion: no-preference)');

// Use the stationary card bounds so the rotating faces can't change the nearest edge.
function nearestEdge(card, event) {
  const {left, right, top, bottom} = card.getBoundingClientRect();
  const {clientX: x, clientY: y} = event;
  const distances = {left: x - left, right: right - x, top: y - top, bottom: bottom - y};
  return Object.keys(distances).reduce((a, b) => distances[a] <= distances[b] ? a : b);
}

const turns = {
  left: 'rotateY(180deg)',
  right: 'rotateY(-180deg)',
  top: 'rotateX(-180deg)',
  bottom: 'rotateX(180deg)',
};

for (const card of document.querySelectorAll('.project')) {
  const flip = card.querySelector('.flip');
  const front = card.querySelector('.front');
  const back = card.querySelector('.reverse');
  const video = card.querySelector('video');
  const faces = card.querySelector('.faces');
  let hoverOpened = false;
  let turn;
  let activeEdge = 'left';
  let pending;

  function showDetails(open, edge = open ? 'left' : activeEdge) {
    // Change axes only while a face is flat. Keep just the latest pointer intent.
    pending = null;
    if (open === front.inert) return;
    if (turn && edge !== activeEdge) {
      pending = {open, edge};
      return;
    }

    if (card.contains(document.activeElement)) flip.focus({preventScroll: true});
    activeEdge = edge;
    faces.style.setProperty('--turn', turns[edge]);
    card.classList.toggle('flipped', open);
    flip.setAttribute('aria-pressed', String(open));
    front.inert = open;
    back.inert = !open;

    if (turn) {
      turn.reverse();
      return;
    }
    if (!motion.matches && document.documentElement.dataset.motion !== 'play') return;
    const angles = ['none', turns[edge]];
    card.classList.add('turning');
    turn = faces.animate({transform: open ? angles : angles.reverse()}, {
      duration: 600,
      easing: 'ease',
    });
    turn.onfinish = () => {
      card.classList.remove('turning');
      turn = null;
      if (pending) showDetails(pending.open, pending.edge);
    };
  }

  flip.hidden = false;
  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    // A click during the hover turn should not immediately undo it.
    if (hoverOpened && turn && event.detail > 0) return;
    hoverOpened = false;
    showDetails(!front.inert);
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Escape') showDetails(false);
  });
  card.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || card.matches(':focus-within') || flip.matches(':hover')) return;
    hoverOpened = true;
    showDetails(true, nearestEdge(card, event));
  });
  card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !card.matches(':focus-within')) {
      showDetails(false, nearestEdge(card, event));
    }
    hoverOpened = false;
  });
  if (video) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && motion.matches) video.play().catch(() => {});
      else video.pause();
    }).observe(video);
  }
}
