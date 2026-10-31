// Used by build-code-history.mjs. Gives the code-history page deep links: every commit entry
// has id="c-<7-char sha>", and opening the page with #c-<sha> (7 to 40 hex characters)
// scrolls to that entry and flashes it. The hub's History window links to these anchors.
// Modeled on the armanai hub's scripts/code-history-anchors.mjs.

export const ANCHOR_MARKER = "code-history-anchors";

export const ANCHOR_STYLE = `<style id="${ANCHOR_MARKER}-style">
  /* Brief highlight of the entry a #c-<sha> link points at. */
  .commit.flash { animation: commit-flash 2s ease-out; }
  @keyframes commit-flash {
    0%, 40% { background: rgba(22, 163, 74, 0.22); outline: 2px solid #16a34a; outline-offset: 4px; border-radius: 6px; }
    100% { background: transparent; outline: 2px solid transparent; outline-offset: 4px; border-radius: 6px; }
  }
</style>`;

export const ANCHOR_SCRIPT = `<script id="${ANCHOR_MARKER}-script">
  // Scroll to and flash the entry named by #c-<sha>. A longer sha than the 7-character id still matches (by prefix).
  (function () {
    function findEntry(hexFromHash) {
      var entries = document.querySelectorAll(".commit[id^='c-']");
      for (var index = 0; index < entries.length; index++) {
        var entryHex = entries[index].id.slice(2);
        if (hexFromHash.indexOf(entryHex) === 0 || entryHex.indexOf(hexFromHash) === 0) return entries[index];
      }
      return null;
    }
    function jumpToHash() {
      var match = /^#c-([0-9a-f]{7,40})$/i.exec(location.hash);
      if (!match) return;
      var entry = findEntry(match[1].toLowerCase());
      if (!entry) return;
      // Keep the entry clear of a sticky or fixed header bar, if the page has one.
      var bar = document.querySelector(".docs-bar");
      var barIsPinned = bar && /fixed|sticky/.test(getComputedStyle(bar).position);
      entry.style.scrollMarginTop = (barIsPinned ? bar.offsetHeight + 8 : 8) + "px";
      entry.scrollIntoView({ block: "start" });
      entry.classList.remove("flash");
      void entry.offsetWidth; // restart the animation when the same entry is linked twice
      entry.classList.add("flash");
    }
    window.addEventListener("hashchange", jumpToHash);
    window.addEventListener("load", jumpToHash);
  })();
</script>`;

// "abc1234def..." -> opening tag of a commit entry; no id for the pending release (no sha yet).
export function commitOpenTag(sha) {
  return sha ? `<div class="commit" id="c-${sha.slice(0, 7)}">` : `<div class="commit">`;
}
