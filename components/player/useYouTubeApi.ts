let apiPromise: Promise<typeof window.YT> | null = null;

/**
 * Loads https://www.youtube.com/iframe_api exactly once per page, however
 * many times this is called. Safe to call from multiple components.
 */
export function loadYouTubeIframeApi(): Promise<typeof window.YT> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube IFrame API can only load in the browser"));
  }

  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (apiPromise) {
    return apiPromise;
  }

  apiPromise = new Promise((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve(window.YT);
    };

    const alreadyInjected = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!alreadyInjected) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  });

  return apiPromise;
}
