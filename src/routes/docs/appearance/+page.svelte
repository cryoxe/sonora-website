<script lang="ts">
	import Code from '$lib/components/docs/Code.svelte';
	import MenuPath from '$lib/components/docs/MenuPath.svelte';

	const plain = `[appearance]
backdrops = false`;
</script>

<svelte:head>
	<title>Appearance · Sonora docs</title>
</svelte:head>

<h1>Appearance</h1>
<p>
	Colors, icons, corners and sizes are in <MenuPath steps={['Settings', 'Appearance']} />. To change
	the colors, see <a href="/docs/themes">Themes</a>.
</p>

<h2 id="backdrops">Colors behind the header</h2>
<p>
	Album and playlist pages show their blurred cover behind the header, artist pages show a banner,
	and other pages show your accent color. A bright cover can hide your
	<a href="#background">background image</a>. To turn all of them off, add this to
	<a href="/docs/settings">settings.toml</a>:
</p>
<Code label="settings.toml" lang="toml" text={plain} />

<h2 id="background">Background image</h2>
<p>
	Pick a picture or an animated GIF in
	<MenuPath steps={['Settings', 'Appearance', 'Background image']} /> to show it behind the whole app.
	Lower <strong>Opacity</strong> to see more of it.
</p>

<h2 id="bars">Buttons and bars</h2>
<p>
	Right-click the title bar and choose <strong>Customize panels</strong>. Drag buttons between the
	title bar, the sidebar and the player bar, drag them onto the page to remove them, or drag in new
	ones such as Equalizer and Quick search.
</p>

<h2 id="mini-player">Mini player</h2>
<p>
	The mini player is a small window that stays on top of other apps, with the cover, lyrics and
	queue. To open it, add the <strong>Open mini player</strong> button from
	<a href="#bars">Customize panels</a>. On macOS it's also in the Sonora menu.
</p>

<h2 id="size">Size</h2>
<p>
	<strong>Interface scale</strong> makes everything bigger or smaller, icons included.
	<strong>Font size</strong> changes only the text and what scales with it.
</p>
