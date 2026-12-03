const KEYS = {
  KeyN: { key: 'ArrowDown', keyCode: 40 },
  KeyP: { key: 'ArrowUp', keyCode: 38 },
};

// Follow focus through shadow roots to the real focused element.
function deepActiveElement() {
  let el = document.activeElement;
  while (el && el.shadowRoot && el.shadowRoot.activeElement) {
    el = el.shadowRoot.activeElement;
  }
  return el;
}

// Multi-line fields already handle ^N/^P natively on macOS, except
// autocomplete boxes (e.g. google.com's search textarea) which are comboboxes.
function handlesNatively(el) {
  if (!el || el.getAttribute('role') === 'combobox') return false;
  return el.tagName === 'TEXTAREA' || el.isContentEditable;
}

window.addEventListener(
  'keydown',
  (e) => {
    const map = KEYS[e.code];
    if (!map || !e.isTrusted) return;
    if (!e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

    const target = deepActiveElement() || document.body;
    if (handlesNatively(target)) return;

    // Swallow the original so page shortcuts (e.g. Maps' ^P) never see it.
    e.preventDefault();
    e.stopImmediatePropagation();

    const init = {
      key: map.key,
      code: map.key,
      keyCode: map.keyCode,
      which: map.keyCode,
      bubbles: true,
      cancelable: true,
      composed: true,
    };
    target.dispatchEvent(new KeyboardEvent('keydown', init));
    target.dispatchEvent(new KeyboardEvent('keyup', init));
  },
  true
);
