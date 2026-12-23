/** `summary` is the one line the introduction shows for the page. */
export type DocPage = { slug: string; title: string; summary: string };

/** The docs pages in reading order, grouped for the sidebar. The first page is where /docs lands. */
export const groups: { label: string; pages: DocPage[] }[] = [
	{
		label: 'Start here',
		pages: [
			{
				slug: 'introduction',
				title: 'Introduction',
				summary: 'What the docs cover and where to start.'
			}
		]
	},
	{
		label: 'Using Sonora',
		pages: [
			{
				slug: 'providers',
				title: 'Providers',
				summary:
					'How signing in works for each service, their quirks, the audio quality you get, and internet radio.'
			},
			{
				slug: 'downloads',
				title: 'Downloads and offline',
				summary:
					'Saving songs to play without a connection, offline mode, and the played-track cache.'
			},
			{
				slug: 'sound',
				title: 'Sound',
				summary: 'Output device, sample rate and buffer, and the parametric equalizer.'
			},
			{
				slug: 'sessions',
				title: 'Sessions',
				summary: 'Listening with friends on any service through Sonora Sessions, and Spotify Jams.'
			},
			{
				slug: 'shortcuts',
				title: 'Shortcuts',
				summary:
					'Every keyboard shortcut, how to change them, and the ones that only exist on macOS.'
			},
			{
				slug: 'command-line',
				title: 'Command line',
				summary: 'Controlling Sonora from a terminal, a script or a status bar.'
			},
			{
				slug: 'scrobbling',
				title: 'Scrobbling',
				summary:
					'Linking Last.fm, Libre.fm, ListenBrainz, Maloja and teal.fm, and when a play counts.'
			},
			{
				slug: 'links',
				title: 'Links',
				summary: 'Opening music links in Sonora, and sharing links that open on any service.'
			}
		]
	},
	{
		label: 'Customizing',
		pages: [
			{
				slug: 'appearance',
				title: 'Appearance',
				summary:
					'The background image, the colors behind page headers, moving buttons, and the mini player.'
			},
			{
				slug: 'themes',
				title: 'Themes',
				summary: 'Installing community themes, and writing your own as a JSON file.'
			},
			{
				slug: 'settings',
				title: 'Settings file',
				summary: 'Where settings.toml is, the keys only it has, and the Nix modules.'
			},
			{
				slug: 'settings-reference',
				title: 'Settings reference',
				summary: 'Every key of settings.toml, its default and what it does.'
			}
		]
	},
	{
		label: 'When something breaks',
		pages: [
			{
				slug: 'logs',
				title: 'Logs',
				summary: 'Where the log file is and how to get a debug log.'
			},
			{
				slug: 'help',
				title: 'Getting help',
				summary: 'Where to ask questions and what a good bug report needs.'
			}
		]
	},
	{
		label: 'About',
		pages: [
			{
				slug: 'vision',
				title: 'Vision',
				summary: 'What Sonora is for, and what it will never be.'
			},
			{
				slug: 'ai',
				title: 'AI',
				summary: "Where AI tools help build Sonora, and where they don't."
			}
		]
	}
];

export const pages = groups.flatMap((group) => group.pages);
