export type ScrollRange = {
  top: number;
  height: number;
  contentHeight: number;
};

function range(el: HTMLElement): ScrollRange {
  return {
    top: el.scrollTop,
    height: el.clientHeight,
    contentHeight: el.scrollHeight,
  };
}

export function markdownScrollRanges(container: HTMLElement, target: Element) {
  const pane = target.closest<HTMLElement>(".editor-pane, .preview-pane");
  if (!pane || !container.contains(pane)) return;
  const inner: ScrollRange[] = [];
  // Nested code/diagram scroll areas retain their own scroll until their end.
  for (
    let el: HTMLElement | null =
      target instanceof HTMLElement ? target : target.parentElement;
    el && pane.contains(el);
    el = el.parentElement
  ) {
    if (/^(auto|scroll|overlay)$/.test(getComputedStyle(el).overflowY))
      inner.push(range(el));
    if (el === pane) break;
  }
  return inner;
}
