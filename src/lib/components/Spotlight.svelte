<script lang="ts">
  // rachis-library's Spotlight (qiime2/library's
  // src/lib/components/Spotlight.svelte): a "tool of the moment" from
  // library-catalog's books/index.yml (`spotlight`), each entry shown from its
  // `start` to its `end` date, or the fallback photo when none is current.
  // Nothing shows when stacks.json can't be read.
  import { onMount } from "svelte";
  import { getStacks, LIBRARY } from "$lib/scripts/stacks";

  let spotlight: any = $state(undefined);

  onMount(async () => {
    try {
      spotlight = (await getStacks()).spotlight;
    } catch (error) {
      // The news then stands alone in its column.
    }
  });

  const today = new Date().toISOString().slice(0, 10);
  const day = (d: any) => String(d ?? "").slice(0, 10);
  const entry = $derived((spotlight?.current || []).find((e: any) =>
    (!e.start || day(e.start) <= today) && (!e.end || today <= day(e.end))));

  // The catalog gives the library's own files as paths (/stacks/spotlight/...).
  const absolute = (url: string = "") => (url.startsWith("/") ? LIBRARY + url : url);

  // Plain catalog text as HTML, as the library's src/lib/scripts/fmt.ts does:
  // escaped, `backticks` become inline code, and the word rachis is set in
  // monospace (but not in rachis-library etc.).
  function fmt(text: string = ""): string {
    const escape = (t: string) =>
      t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return text
      .split("`")
      .map((part, i) =>
        i % 2
          ? `<code>${escape(part)}</code>`
          : escape(part).replace(/(?<![\w-])rachis(?![\w-])/g, "<code>rachis</code>"),
      )
      .join("");
  }
</script>

{#if entry || spotlight?.fallback}
<section class="spotlight">
  {#if entry}
    <p class="spotlight-label">Spotlight</p>
    <a href={absolute(entry.url)} class="spotlight-entry">
      {#if entry.image}<img src={absolute(entry.image)} alt={entry.alt || ""} />{/if}
      <span class="spotlight-title">{@html fmt(entry.title)}</span>
      {#if entry.blurb}<span class="spotlight-blurb">{@html fmt(entry.blurb)}</span>{/if}
    </a>
  {:else}
    <img src={absolute(spotlight.fallback.image)} alt={spotlight.fallback.alt}
      width="300" height="563" loading="lazy" />
  {/if}
</section>
{/if}

<style lang="postcss">
  .spotlight {
    background: #e8eef0;
    border: 1px solid #d9dee0;
    border-radius: 6px;
    padding: 0.9rem;
    max-width: 340px;
    margin-left: auto;
    margin-right: auto;
  }

  .spotlight img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 4px;
  }

  .spotlight-label {
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #5b6b70;
    margin-bottom: 0.4rem;
  }

  .spotlight-entry {
    display: block;
    text-decoration: none;
  }

  .spotlight-title {
    display: block;
    margin-top: 0.5rem;
    font-weight: 700;
    color: #2a414c;
  }

  .spotlight-entry:hover .spotlight-title {
    text-decoration: underline;
  }

  .spotlight-blurb {
    display: block;
    margin-top: 0.2rem;
    font-size: 0.85rem;
    line-height: 1.4;
    color: #44545a;
  }

  /* app.css gives every element Arial */
  .spotlight :global(code) {
    @apply font-mono;
  }
</style>
