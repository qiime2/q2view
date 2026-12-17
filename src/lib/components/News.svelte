<script lang="ts">
  import { onMount } from "svelte";

  // The newest posts on rachis.org/news, read every time the page loads.
  // library.rachis.org's daily build collects them from rachis.org's RSS feed
  // (which sends no CORS header) into stacks.json, which Cloudflare Pages
  // serves with access-control-allow-origin: *.
  const STACKS_URL = "https://library.rachis.org/json/stacks.json";
  const COUNT = 4;

  interface Post {
    title: string;
    url: string;
    date: string;
  }

  let posts: Array<Post> = $state([]);
  let status: "loading" | "ok" | "unavailable" = $state("loading");

  const formatDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString(
    "en-US", { year: "numeric", month: "short", day: "numeric" });

  onMount(async () => {
    try {
      const response = await fetch(STACKS_URL, { signal: AbortSignal.timeout(10000) });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      posts = ((await response.json()).news || []).slice(0, COUNT);
      status = posts.length ? "ok" : "unavailable";
    } catch (error) {
      status = "unavailable";
    }
  });
</script>

<h2 class="text-2xl text-[#1a414c] font-bold">News</h2>
{#if status === "ok"}
  <ol class="news">
    {#each posts as post}
      <li>
        <time datetime={post.date}>{formatDate(post.date)}</time>
        <a class="news-title" href={post.url}>{post.title}</a>
      </li>
    {/each}
  </ol>
  <p class="news-more"><a href="https://rachis.org/news/">All news →</a></p>
{:else if status === "unavailable"}
  <div class="news-unavailable">
    <p>The news feed is currently unavailable.</p>
    <p class="news-more"><a href="https://rachis.org/news/">Read the news on rachis.org →</a></p>
  </div>
{/if}

<style lang="postcss">
  .news li {
    padding: 0.5rem 0;
    border-bottom: 1px solid #eef0f0;
  }

  .news time {
    display: block;
    font-size: 0.75rem;
    color: #5b6b70;
  }

  .news-title,
  .news-more a {
    font-weight: 600;
    line-height: 1.3;
    text-decoration: none;
    color: #1a414c;
  }

  .news-title:hover,
  .news-more a:hover {
    text-decoration: underline;
    color: #1a414c;
  }

  .news-more {
    margin-top: 0.5rem;
    font-size: 0.9rem;
  }

  .news-unavailable {
    margin-top: 0.5rem;
    padding: 1rem 1.25rem;
    background: #f8f8f8;
    border: 1px solid #d9dee0;
    border-top: 4px solid #1a414c;
    border-radius: 4px;
    color: #44545a;
  }

  .news-unavailable p {
    font-size: 1rem;
  }
</style>
