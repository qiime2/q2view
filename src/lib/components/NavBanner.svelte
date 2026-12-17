<script lang='ts'>
  interface Props {
    autohide?: boolean;
  }

  let { autohide = false }: Props = $props();
</script>
<header class="header" class:autohide>
  <div class="contents max-width">
    <nav class="title">
      <a href="https://rachis.org"><h2><code class="font-mono">rachis</code></h2></a>
      <a href="https://qiime2.org"><h2>QIIME 2</h2></a>
      <a href="https://moshpit.qiime2.org"><h2>MOSHPIT</h2></a>
    </nav>
    <nav class="links">
      <ul>
          <li><a href="https://library.rachis.org">Library</a></li>
          <li><a href="https://view.rachis.org">View</a></li>
          <li><a href="https://forum.qiime2.org">Forum</a></li>
      </ul>
    </nav>
  </div>
</header>

<style lang="postcss">
  .autohide {
    margin-top: -25px;
    transition: margin-top ease-in-out .25s;
  }

  .autohide:hover {
    margin-top: 0px;
    transition: margin-top ease-in-out .25s;
  }

  .header {
    font-weight: bold;
    width: 100%;
    background-color: #1a414c;
    line-height: 1.25em;
    margin-bottom: 0;
    scrollbar-gutter: stable;
    overflow: hidden;
    height: 30px;
  }

  h2 {
    font-size: 18px;
    line-height: 1.75em;
  }

  .contents {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    position: relative;
    padding: 0 0.67em;
  }

  .title {
    display: flex;
    gap: 1.25em;
    margin-right: 2em;
    margin-left: .3em;
  }

  /* six links on a phone: smaller and closer together */
  @media (max-width: 480px) {
    .title {
      gap: .75em;
      margin-right: 1em;
    }

    h2 {
      font-size: 14px;
    }

    ul {
      gap: .75em !important;
    }

    ul > li {
      font-size: 12px !important;
    }
  }

  .links {
    overflow: hidden;
    margin-left: auto;
    padding-right: .2em;
  }

  a {
    color: white;
    text-decoration: none;
  }

  a:hover, a:active {
    color: white;
    text-decoration: underline;
  }

  ul {
    font-size: 14px;
    gap: 2em;
    margin: 0;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    min-height: 30px;
  }

  ul > li {
    display: flex;
    align-items: center;
    font-size: 14px;
  }

</style>