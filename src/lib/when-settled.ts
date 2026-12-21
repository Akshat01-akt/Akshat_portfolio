/** Runs fn once the splash is gone and the browser is idle, so heavy canvases never compete with either. Returns a cancel function. */
export function whenSettled(fn: () => void, timeout: number) {
  let cancel = () => {};
  const wait = () => {
    // Safari has no requestIdleCallback.
    if ("requestIdleCallback" in window) { const id = requestIdleCallback(fn, { timeout }); cancel = () => cancelIdleCallback(id); }
    else { const id = setTimeout(fn, 400); cancel = () => clearTimeout(id); }
  };
  if (document.documentElement.dataset.intro === undefined) wait();
  else addEventListener("introend", wait, { once: true });
  return () => { removeEventListener("introend", wait); cancel(); };
}
