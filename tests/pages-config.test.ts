import { describe, expect, it } from 'vitest';
import { resolvePagesBasePath } from '$lib/config/pages';

describe('GitHub Pages base path', () => {
	it.each([
		[undefined, undefined, ''],
		['/preview', undefined, '/preview'],
		[undefined, 'octocat/project', '/project'],
		['/project', 'octocat/project', '/project'],
		['/preview', 'octocat/project', '/preview'],
		['  /  ', 'octocat/project', ''],
		[undefined, 'octocat/octocat.github.io', ''],
		['/octocat.github.io', 'Octocat/octocat.github.io', ''],
		['/preview', 'octocat/octocat.github.io', '/preview']
	])('resolves %s for %s', (configured, repository, expected) => {
		expect(resolvePagesBasePath(configured, repository)).toBe(expected);
	});
});
