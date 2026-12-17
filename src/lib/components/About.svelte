<script lang="ts">
  import Panel from "$lib/components/Panel.svelte";
</script>

<div class="container">
  <h2>About <code>rachis-view</code></h2>
  <p>
    <a href="https://news.rachis.org/en/latest/glossary/#term-rachis-view" target="_blank"
      rel="noopener noreferrer"><code>rachis-view</code></a>
    (formerly called QIIME 2 View) is an entirely client-side interface for viewing
    <a href="https://news.rachis.org/en/latest/glossary/#term-artifact" target="_blank"
      rel="noopener noreferrer">artifacts</a> and
    <a href="https://news.rachis.org/en/latest/glossary/#term-visualization" target="_blank"
      rel="noopener noreferrer">visualizations</a>
    (<a href="https://news.rachis.org/en/latest/glossary/#term-qza" target="_blank"
      rel="noopener noreferrer">.qza</a> and
    <a href="https://news.rachis.org/en/latest/glossary/#term-qzv" target="_blank"
      rel="noopener noreferrer">.qzv</a> files, respectively) made with
    <a href="https://qiime2.org" target="_blank" rel="noopener noreferrer">QIIME 2</a>,
    <a href="https://moshpit.qiime2.org" target="_blank" rel="noopener noreferrer">MOSHPIT</a>,
    and other <a href="https://rachis.org" target="_blank"
      rel="noopener noreferrer"><code>rachis</code></a>-based tools. This means that you
    do not need a working
    <a href="https://news.rachis.org/en/latest/glossary/#term-rachis" target="_blank"
      rel="noopener noreferrer"><code>rachis</code></a> installation to inspect these
    <a href="https://news.rachis.org/en/latest/glossary/#term-result" target="_blank"
      rel="noopener noreferrer">results</a>.
    It also means that the files you provide are not sent beyond your browser. In other
    words, this entire site functions without a server (which makes it very inexpensive
    to operate).
  </p>
  <p>
    Additionally, <code>rachis-view</code> supports viewing externally hosted files, which
    means you can provide a link to your file (for example on Dropbox) and
    <code>rachis-view</code> will automatically download and display it. Better yet, the
    resulting pages are themselves shareable, so if a collaborator does not have
    <code>rachis</code> installed, you can simply upload your results and share your
    <code>rachis-view</code> links with your collaborator. <code>rachis-view</code> will
    automatically fetch your results and display them to your collaborator.
  </p>
  <p>
    This is all made possible through the new HTML5 <a
      href="https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API"
      target="_blank"
      rel="noopener noreferrer"
    >Service Worker API</a>.
    Because <code>rachis</code> results are actually zip files containing a
    <code>/data/</code> directory, <code>rachis-view</code> can hoist that content by
    giving its service worker a
    reference to the file. It can then serve individual HTML pages (as well as data,
    Javascript, and CSS) from that zipped directory as if they were a part of the website
    itself. This means our visualizations can become powerfully interactive and rich without
    compromising the portability of them.
  </p>
  <p>
    <code>rachis-view</code> also understands the <code>/provenance/</code> directory of
    every <code>rachis</code> result, which means in addition to rehosting interactive rich
    content, it can display the result's
    <a href="https://news.rachis.org/en/latest/glossary/#term-data-provenance" target="_blank"
      rel="noopener noreferrer">data provenance</a>: the specific
    <a href="https://news.rachis.org/en/latest/glossary/#term-action" target="_blank"
      rel="noopener noreferrer">actions</a>,
    <a href="https://news.rachis.org/en/latest/glossary/#term-parameter" target="_blank"
      rel="noopener noreferrer">parameters</a>, and even versions of the software used to
    generate the content. This means you never need to worry about losing track of what your
    visualizations represent.
  </p>
  <h2 id="troubleshooting">Troubleshooting</h2>
  <p>This section is for common errors you may encounter when using <code>rachis-view</code>.</p>
  <Panel customPanelClass="p-4 mb-4">
    <div class="grid grid-cols-2">
      <div class="border border-red-300 rounded-md bg-red-100 p-4 mr-2">
        TypeError: Failed to fetch
      </div>
      <div class="border border-red-300 rounded-md bg-red-100 p-4">
        TypeError: NetworkError when attempting to fetch resource.
      </div>
    </div>
    <p class="pt-4">
      This can happen for a variety of reasons, but the most common are either the URL
      does not exist, you&apos;ve lost your internet connection, or the server does not
      support CORS and must set the <a href="#headers">required headers</a>.
    </p>
  </Panel>
  <Panel customPanelClass="p-4 mb-4">
    <div class="border border-red-300 rounded-md bg-red-100 p-4">
      Error: Can&apos;t find end of central directory : is this a zip file ?
      If it is, see http://stuk.github.io/jszip/documentation/howto/read_zip.html
    </div>
    <p class="pt-4">
      What you have provided is not a .qza or .qzv file. It is possible that
      <code>rachis-view</code> is seeing an HTML page which may contain a .qza/.qzv file. If that is the
      case, try to find the link that is a <em>direct download</em> and provide that
      instead.
    </p>
  </Panel>
  <Panel customPanelClass="p-4 mb-4">
    <div class="border border-red-300 rounded-md bg-red-100 p-4">Error: Not a valid QIIME 2 archive.</div>
    <p class="pt-4">
      The file you have provided is a .zip file, not a .qza or .qzv file (or there is
      something terribly wrong with your .qza/.qzv file). This interface only works
      on <code>rachis</code> results (.qza and .qzv files).
    </p>
  </Panel>
  <h2 id="headers">Required Headers</h2>
  <p>
    The following headers must be returned by the server in order for view.rachis.org to
    be able to read the response. If they are not set, then the browser will deny access
    under the <a
      href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy"
      target="_blank"
      rel="noopener noreferrer"
    >Same-Origin Policy</a>.
  </p>
  <table class="table">
    <thead>
      <tr class="my-4">
        <th>Header Name</th>
        <th>Header Value</th>
        <th>Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-bottom my-4">
        <td>Access-Control-Allow-Origin</td>
        <td>https://view.rachis.org</td>
        <td>(using * as the value is also acceptable)</td>
      </tr>
      <tr class="my-4">
        <td>Access-Control-Allow-Methods</td>
        <td>GET, HEAD</td>
        <td>(more methods may be provided, but these must at least be present)</td>
      </tr>
    </tbody>
  </table>
  <p>
    Additionally, the <strong>server must provide its content using HTTPS
    </strong> otherwise the Same-Origin Policy prevents access to the data.
  </p>
  <p>
    A server set up for this site's former address, https://view.qiime2.org, needs to
    allow https://view.rachis.org instead.
  </p>
</div>

<style lang='postcss'>
  .table {
    @apply text-left
    w-full
    mb-4;
  }

  .border-bottom {
    border-bottom: 1px solid;
    @apply border-gray-300;
  }

  h2 {
    @apply pb-4;
  }

  /* app.css gives every element Arial */
  code {
    @apply font-mono;
  }

  p {
    @apply pb-4;
  }

  th {
    border-bottom: 2px solid;
    @apply border-gray-300
    py-2;
  }

  td {
    @apply py-2;
  }
</style>
