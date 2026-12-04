export function resolvePagesBasePath(
	configuredPath: string | undefined,
	githubRepository?: string
): '' | `/${string}` {
	const explicit = configuredPath?.trim() as `/${string}` | undefined;
	if (explicit === '/') return '';

	const repository = /^([^/]+)\/([^/]+)$/.exec(githubRepository ?? '');
	if (!repository) return explicit || '';

	const [, owner, name] = repository;
	const projectPath = `/${name}` as const;
	const rootSite = name.toLowerCase() === `${owner.toLowerCase()}.github.io`;
	// The stock workflow passes /<repository> even for a GitHub Pages root site.
	if (rootSite && (!explicit || explicit.toLowerCase() === projectPath.toLowerCase())) return '';
	return explicit || projectPath;
}
