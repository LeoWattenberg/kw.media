import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = JSON.parse(readFileSync(new URL('../src/data/pages/creator-money.json', import.meta.url), 'utf8'));
const html = page.translations.en.blocks[0].html;
const entries = [...html.matchAll(/<li id="([A-J])(\d+)"><span class="source-key">([A-J]\d+)<\/span> <span><a href="([^"]+)">/g)];

// The codes are burned into the video's graphics, so they must never be renumbered.
test('source codes shown in the video keep pointing to the same source', () => {
	const pinned = {
		A4: 'developer.apple.com/support/apps-in-the-eu',
		B24: 'help.twitch.tv/s/article/plus-program',
		B59: 'help.kick.com/en/articles/15159722',
		D5: 'support.google.com/youtube/answer/12843009',
		E2: 'support.google.com/youtube/answer/12504220',
		F14: 'collabstr.com/2026-influencer-marketing-report',
		I37: 'support.google.com/youtube/answer/10391362',
	};
	const urls = new Map(entries.map(([, letter, number, , url]) => [`${letter}${number}`, url]));

	for (const [code, url] of Object.entries(pinned)) {
		assert.ok(urls.get(code)?.includes(url), `${code} should link to ${url}, got ${urls.get(code)}`);
	}
});

test('every source has one unique code and an https link', () => {
	assert.equal(entries.length, 354);
	assert.equal((html.match(/class="source-key"/g) ?? []).length, entries.length);
	assert.equal(new Set(entries.map((entry) => entry[3])).size, entries.length);

	for (const [, letter, number, label, url] of entries) {
		assert.equal(label, `${letter}${number}`);
		assert.match(url, /^https:\/\//);
	}
});

test('codes count up within each chapter and every chapter link has a target', () => {
	for (const letter of 'ABCDEFGHIJ') {
		const numbers = entries.filter((entry) => entry[1] === letter).map((entry) => Number(entry[2]));
		assert.deepEqual(numbers, numbers.toSorted((a, b) => a - b));
		assert.ok(numbers.length > 0 && numbers.at(-1) <= 99);
		assert.ok(html.includes(`href="#chapter-${letter.toLowerCase()}"`));
		assert.ok(html.includes(`id="chapter-${letter.toLowerCase()}"`));
	}
});
