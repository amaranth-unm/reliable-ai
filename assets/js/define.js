/* Hover definitions (_includes/typography/define.html).
   CSS alone shows a definition on hover and on keyboard focus. This adds the
   three things CSS can't do: open it with a tap on a touch screen, close it
   with Escape (WCAG 1.4.13), and keep it inside the window when the term sits
   near an edge or just under the sticky nav. */
(function () {
  'use strict';

  var EDGE = 8; /* px kept clear between the pop-up and the window edge */

  function closest(node, selector) {
    return node && node.closest ? node.closest(selector) : null;
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  /* The top limit is the bottom of the nav while it's on screen, so a
     definition never opens underneath it. */
  function topLimit() {
    var nav = document.querySelector('.top-nav');
    if (!nav) { return EDGE; }
    var bottom = nav.getBoundingClientRect().bottom;
    return bottom > 0 ? bottom + EDGE : EDGE;
  }

  /* Measure the pop-up once hover, focus or a tap has displayed it, then
     flip it below the term or slide it sideways if it would be cut off. */
  function place(define) {
    var pop = define.querySelector('.define-pop');
    if (!pop) { return; }

    pop.classList.remove('is-below');
    pop.style.setProperty('--define-shift', '0px');

    var rect = pop.getBoundingClientRect();
    if (rect.top < topLimit()) { pop.classList.add('is-below'); }

    var width = document.documentElement.clientWidth;
    var shift = 0;
    if (rect.left < EDGE) {
      shift = EDGE - rect.left;
    } else if (rect.right > width - EDGE) {
      shift = width - EDGE - rect.right;
    }
    if (shift) { pop.style.setProperty('--define-shift', Math.round(shift) + 'px'); }
  }

  function closeOpen(except) {
    each('.define.is-open', function (d) {
      if (d !== except) { d.classList.remove('is-open'); }
    });
  }

  function reset(define) {
    define.classList.remove('is-dismissed');
  }

  /* Pointer in and out. mouseover/mouseout bubble, so one listener covers
     every term on the page, including any added later. */
  document.addEventListener('mouseover', function (event) {
    var define = closest(event.target, '.define');
    if (define && !define.contains(event.relatedTarget)) { place(define); }
  });

  document.addEventListener('mouseout', function (event) {
    var define = closest(event.target, '.define');
    if (define && !define.contains(event.relatedTarget)) { reset(define); }
  });

  /* Keyboard focus in and out. */
  document.addEventListener('focusin', function (event) {
    var define = closest(event.target, '.define');
    if (define) { place(define); }
  });

  document.addEventListener('focusout', function (event) {
    var define = closest(event.target, '.define');
    if (define && !define.contains(event.relatedTarget)) {
      reset(define);
      define.classList.remove('is-open');
    }
  });

  /* A tap or click on the term pins the definition open; a second one closes
     it. A click anywhere else closes whatever is pinned. */
  document.addEventListener('click', function (event) {
    var term = closest(event.target, '.define-term');
    if (!term) {
      if (!closest(event.target, '.define-pop')) { closeOpen(null); }
      return;
    }

    var define = term.parentNode;
    if (define.classList.contains('is-open')) {
      define.classList.remove('is-open');
      define.classList.add('is-dismissed');
    } else {
      closeOpen(define);
      reset(define);
      define.classList.add('is-open');
      place(define);
    }
  });

  /* Escape closes any definition that's showing, without moving focus. It
     listens on window in the capture phase and stops there only when it
     closed something, so Escape still reaches workshop mode otherwise. */
  window.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' && event.key !== 'Esc') { return; }

    var closed = false;
    each('.define.is-open, .define:hover, .define:focus-within', function (d) {
      if (!d.classList.contains('is-dismissed')) {
        d.classList.remove('is-open');
        d.classList.add('is-dismissed');
        closed = true;
      }
    });
    if (closed) { event.stopPropagation(); }
  }, true);

  window.addEventListener('resize', function () {
    each('.define.is-open, .define:focus-within, .define:hover', place);
  });
})();
