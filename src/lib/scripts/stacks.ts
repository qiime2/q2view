// library.rachis.org's stacks.json, read once per page load and shared by the
// news list and the Spotlight on the home page. The library's daily build
// writes it (the news from rachis.org's RSS feed, which sends no CORS header),
// and Cloudflare Pages serves it with access-control-allow-origin: *.
export const LIBRARY = "https://library.rachis.org";

let request: Promise<any> | undefined;

export function getStacks(): Promise<any> {
  request ??= fetch(`${LIBRARY}/json/stacks.json`, { signal: AbortSignal.timeout(10000) })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    });
  return request;
}
