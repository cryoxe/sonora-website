<script lang="ts">
	import Code from '$lib/components/docs/Code.svelte';

	const bookmark =
		"javascript:void(location.href='sonora://open?url='+encodeURIComponent(location.href))";
</script>

<svelte:head>
	<title>Links · Sonora docs</title>
</svelte:head>

<h1>Links</h1>
<h2 id="sharing">Sharing a link</h2>
<p>
	Under <strong>Copy link</strong> in the menu of a song, album or artist, the service's own name
	copies its link. <strong>Sonora</strong> copies a <code>sono.rs</code> link, a page that opens the music
	on whatever service your friend uses.
</p>

<h2 id="opening">Opening a link</h2>
<p>Paste a music service link into Sonora's search field to open it.</p>

<h2 id="browser">From your browser</h2>
<p>
	Make a bookmark with this as its address. Clicking it on a music page opens that page in Sonora.
</p>
<Code text={bookmark} />

<h2 id="other-apps">From other apps</h2>
<p>
	Link to <code>sonora://open?url=&lt;encoded-url&gt;</code>, or pass the link to the
	<a href="/docs/command-line">command line</a>.
</p>
<Code text={'sonora "https://music.youtube.com/channel/UCJls2FMEbRYxi28jcuKe2vA"'} />
