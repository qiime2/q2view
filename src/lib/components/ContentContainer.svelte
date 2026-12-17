<script lang="ts">
  import readerModel from "$lib/models/readerModel";

  import url from "$lib/scripts/url-store";
  import loading from "$lib/scripts/loading";

  import Data from "$lib/components/Data.svelte";
  import Iframe from "$lib/components/Iframe.svelte";
  import Gallery from "$lib/components/Gallery.svelte";
  import News from "$lib/components/News.svelte";
  import Spotlight from "$lib/components/Spotlight.svelte";
  import Citations from "$lib/components/Citations.svelte";
  import DropZone from "$lib/components/DropZone.svelte";
  import UrlInput from "$lib/components/UrlInput.svelte";
  import Provenance from "$lib/components/Provenance.svelte";
  import Metadata from "$lib/components/Metadata.svelte";
  import About from "$lib/components/About.svelte";
  import Error from "$lib/components/Error.svelte";
  import Loading from "$lib/components/Loading.svelte";
  import ErrorWarningModal from "./ErrorWarningModal.svelte";

  interface Props {
    vendored?: boolean;
  }

  let { vendored = false }: Props = $props();
</script>

<div id="positioned-container" class='px-4'>
  <div id="content-container" class="max-width">
    {#if !vendored}
      <div
        class={$url.pathname.replaceAll("/", "") === "" && $loading.status !== "LOADING" ? "tab" : "hidden-tab"}
      >
        <p class="pb-4">
          This interface can view .qza and .qzv files directly in your browser
          without uploading to a server.
          <a
            href="#/"
            onclick={() =>
              history.pushState({}, "", "/about/" + window.location.search)}
            >Click here to learn more.
          </a><br />
          <code class="font-mono">rachis-view</code> was formerly called QIIME 2
          View. What's <code class="font-mono">rachis</code>? Learn more
          <a href="https://news.rachis.org/en/latest/2025-10-23-q2f-transition/">here</a>.
        </p>
        <div id="home-columns">
          <div class="min-w-0">
            <DropZone />
            <UrlInput />
            <Gallery />
          </div>
          <div class="rail">
            <News />
            <Spotlight />
          </div>
        </div>
      </div>
    {/if}
    <div
      class={$url.pathname.replaceAll("/", "") === "about" && $loading.status !== "LOADING"
        ? "tab"
        : "hidden-tab"}
    >
      <About />
    </div>
    <div
      class={$url.pathname.replaceAll("/", "") === "error" && $loading.status !== "LOADING"
        ? "tab"
        : "hidden-tab"}
    >
      <Error />
    </div>
    {#if $loading.status === "LOADING"}
      <div class="tab">
        <Loading />
      </div>
    {/if}
    {#if $readerModel.indexPath}
      <div
        class={$url.pathname.replaceAll("/", "") === "visualization" && $loading.status !== "LOADING"
          ? "tab iframe"
          : "hidden-tab"}
      >
        <Iframe />
      </div>
    {:else}
      <div
        class={$url.pathname.replaceAll("/", "") === "data" && $loading.status !== "LOADING"
          ? "tab data"
          : "hidden-tab data"}
      >
        <Data/>
      </div>
    {/if}
    {#if $readerModel.rawSrc}
      <div
        class={$url.pathname.replaceAll("/", "") === "citations" && $loading.status !== "LOADING"
          ? "tab"
          : "hidden-tab"}
      >
        <Citations />
      </div>
      <!-- Extra class baggage to make this tab fullscreen -->
      <div
        class={$url.pathname.replaceAll("/", "") === "provenance" && $loading.status !== "LOADING"
          ? "tab provenance"
          : "hidden-tab provenance"}
      >
        <Provenance />
      </div>
      <div
        class={$url.pathname.replaceAll("/", "") === "metadata" && $loading.status !== "LOADING"
          ? "tab"
          : "hidden-tab"}
      >
        <Metadata />
      </div>
      {#if $readerModel.provenanceModel.errors.get(2) !== undefined}
        <ErrorWarningModal />
      {/if}
    {/if}
  </div>
</div>

<style lang="postcss">
  #positioned-container {
    position: absolute;
    top: 55px;
    width: 100%;
    height: calc(100% - 55px);
    overflow: auto;
    /* Prevent content from repositioning in Chromium when a scrollbar appears */
    scrollbar-gutter: stable both-edges;
  }

  #content-container {
    display: grid;
    @apply mx-auto
    px-2;
  }

  .tab {
    grid-column: 1;
    grid-row: 1;
    visibility: visible;
    overflow: hidden;
    /* This padding is to accomodate the dropshadow on the DropZone */
    padding-right: 10px;
    @apply mb-4
    pt-5;
  }
  /* From 1024 px the news and, under it, the Spotlight in a column beside the
     drop zone and the gallery; below that, one column with them at the end */
  #home-columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem 2.5rem;
  }

  @media (min-width: 1024px) {
    #home-columns {
      grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
    }
  }

  .rail {
    min-width: 0;
  }

  .rail > :global(.spotlight) {
    margin-top: 1.5rem;
  }

  .tab.iframe {
    @apply pt-0;
  }

  /* Hoist this up here because the absolute will cause the scrollbar to persist
     across tabs if we do not remove this class as needed */
  .provenance {
    left: 0%;
    @apply lg:absolute
    lg:grid
    lg:grid-cols-[70%_30%]
    w-screen
    h-full;
  }

  .data {
    left: 0%;
    @apply absolute
    grid
    grid-cols-[30%_70%]
    gap-2
    w-screen
    h-full;
  }

  .hidden-tab {
    grid-column: 1;
    grid-row: 1;
    height: 0;
    visibility: hidden;
    overflow: hidden;
  }
</style>
