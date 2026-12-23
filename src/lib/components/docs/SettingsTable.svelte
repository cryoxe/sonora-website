<script lang="ts">
	import type { Setting } from '$lib/data/settings';

	/**
	 * A table of settings.toml keys with their defaults and the values they take. A row that names
	 * its `table` shows it before the key, for lists that mix several tables.
	 */
	let { settings, mark = false }: { settings: (Setting & { table?: string })[]; mark?: boolean } =
		$props();
</script>

<table>
	<tbody>
		{#each settings as setting (`${setting.table}.${setting.key}`)}
			<tr>
				<td>
					{#if setting.table}<code>[{setting.table}]</code>{' '}{/if}<code>{setting.key}</code>
				</td>
				<td>
					{setting.about}
					{#if setting.options}
						<span class="line">
							Values: {#each setting.options as option (option)}<code>{option}</code>{' '}{/each}
						</span>
					{/if}
					<span class="line">Default: <code>{setting.value}</code></span>
					{#if mark && setting.fileOnly}<span class="line"><strong>File only</strong></span>{/if}
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	.line {
		display: block;
		margin-top: 4px;
		line-height: 1.9;
	}

	/* A long key and its description do not fit side by side on a phone, so they stack. */
	@media (max-width: 900px) {
		td {
			display: block;
		}

		td:first-child {
			padding-bottom: 0;
			border-bottom: none;
		}
	}
</style>
