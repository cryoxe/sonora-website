<script lang="ts">
	import SettingsTable from '$lib/components/docs/SettingsTable.svelte';
	import { tables } from '$lib/data/settings';
</script>

<svelte:head>
	<title>Settings reference · Sonora docs</title>
</svelte:head>

<h1>Settings reference</h1>
<p>
	Every key of <a href="/docs/settings">settings.toml</a>, by table. Most have a control in the app.
	The ones marked <strong>File only</strong> don't.
</p>

{#each tables as table (table.name)}
	<h2 id={table.name}>[{table.name}]</h2>
	<SettingsTable settings={table.settings} mark />
{/each}

<h2 id="panels">[panels]</h2>
<p>
	The buttons in the title bar, the sidebar and the player bar. Arrange them in the app, under
	<a href="/docs/appearance#bars">Customize panels</a>.
</p>

<h2 id="keybinds">[keybinds]</h2>
<p>
	Your own <a href="/docs/shortcuts">shortcuts</a>. Set them in the app, which writes them here. An
	empty list leaves a shortcut without a key.
</p>
