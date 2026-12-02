// Keyboard play: A-Z stamps a letter, Enter continues past a reveal.
// Mouse play is wired through the tile buttons in the renderer.

export function attachKeyboard(onLetter, onContinue) {
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Enter") {
      onContinue();
      return;
    }
    if (/^[a-zA-Z]$/.test(event.key)) {
      onLetter(event.key.toUpperCase());
    }
  });
}
