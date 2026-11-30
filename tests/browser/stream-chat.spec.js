import { expect, test } from '@playwright/test';

// The stream tools read chat over an IRC-style WebSocket: anonymously from Twitch, or from
// SimpleYTH (YouTube, plus Twitch if linked) with the streamer's SimpleYTH API key.
// Both servers are mocked here, so no test talks to the real services.
const SYTH_URL = 'wss://syth.games-on-sale.de/kwmedia';
const TWITCH_URL = /^wss:\/\/irc-ws\.chat\.twitch\.tv(:443)?\/?$/;
const KEY = 'syth_test_not_a_real_key_000000';
const KEY_STORE = 'kwm-syth-key';

// Records every frame a tool sends, answers JOIN like the real server, and lets a test push lines.
async function mockServer(page, url, roomstate) {
	const server = { frames: [], sockets: [], send: (line) => server.sockets.at(-1).send(`${line}\r\n`) };
	await page.routeWebSocket(url, (ws) => {
		server.sockets.push(ws);
		ws.onMessage((message) => {
			const text = String(message);
			server.frames.push(text);
			if (text.startsWith('JOIN ') && roomstate) ws.send(`${roomstate}\r\n`);
		});
	});
	return server;
}

const lines = (server) => server.frames.map((frame) => frame.replace(/\r\n$/, ''));

async function connectSyth(page, channel = 'Defender833') {
	await page.locator('[data-seg=chatSrc] [data-val=syth]').click();
	await page.locator('[data-key=chatChannel]').fill(channel);
	await page.locator('#chatKey').fill(KEY);
	await page.locator('#btnChat').click();
}

async function storageOutsideKeyStore(page) {
	return page.evaluate((store) => Object.keys(localStorage).filter((key) => key !== store).map((key) => localStorage.getItem(key)).join('\n'), KEY_STORE);
}

test.describe('stream tool chat sources', () => {
	test('kit tools read YouTube chat through SimpleYTH without leaking the key', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL, ':tmi.simpleyth ROOMSTATE #defender833');
		await mockServer(page, TWITCH_URL);
		await page.goto('/stream-tools/chat-hotwords/?lang=en');

		await expect(page.locator('#chatKey')).toBeHidden();
		await expect(page.locator('#chatChLabel')).toHaveText('Twitch channel');
		await page.locator('[data-seg=chatSrc] [data-val=syth]').click();
		await expect(page.locator('#chatChLabel')).toHaveText('Channel in SimpleYTH');
		await expect(page.locator('#chatKey')).toBeVisible();
		await expect(page.locator('#chatKey')).toHaveAttribute('type', 'password');
		await expect(page.locator('#chatKey')).not.toHaveAttribute('data-key');

		await connectSyth(page);
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #Defender833 via SimpleYTH');

		// Every line ends with CRLF, and the key goes out once, as PASS, before JOIN.
		expect(syth.frames.length).toBe(4);
		for (const frame of syth.frames) expect(frame).toMatch(/\r\n$/);
		expect(lines(syth)[0]).toBe('CAP REQ :twitch.tv/tags twitch.tv/commands');
		expect(lines(syth)[1]).toBe(`PASS ${KEY}`);
		expect(lines(syth)[2]).toMatch(/^NICK justinfan\d+$/);
		expect(lines(syth)[3]).toBe('JOIN #Defender833');

		// YouTube messages reach the tool; a repeated message id counts only once.
		syth.send('@badges=;display-name=Zuschauerin;id=LCC.aaa111;user-id=UCaaaaaaaaaaaaaaaaaaaaaa :zuschauerin!zuschauerin@youtube PRIVMSG #defender833 :pizza');
		syth.send('@badges=;display-name=Zweiter;id=LCC.aaa111;user-id=UCbbbbbbbbbbbbbbbbbbbbbb :zweiter!zweiter@youtube PRIVMSG #defender833 :pizza');
		const row = page.locator('#stage .hw-row:not(.gone)', { hasText: 'pizza' });
		await expect(row.locator('.ct')).toHaveText('×1');
		syth.send('@badges=;display-name=Dritte;id=LCC.ccc333;user-id=UCcccccccccccccccccccccc :dritte!dritte@youtube PRIVMSG #defender833 :pizza');
		await expect(row.locator('.ct')).toHaveText('×2');

		// Keepalive is answered with CRLF.
		syth.send('PING :tmi.simpleyth');
		await expect.poll(() => syth.frames.at(-1)).toBe('PONG :tmi.simpleyth\r\n');

		// The key lives only in its own storage entry, never in the saved tool state or the address.
		expect(await page.evaluate((store) => localStorage.getItem(store), KEY_STORE)).toBe(KEY);
		await expect.poll(() => storageOutsideKeyStore(page)).toContain('"chatSrc":"syth"');
		expect(await storageOutsideKeyStore(page)).not.toContain(KEY);
		expect(page.url()).not.toContain(KEY);
	});

	test('a rejected SimpleYTH key stops the connection with a clear error', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL);
		await page.goto('/stream-tools/death-counter/?lang=en');
		await connectSyth(page);
		await expect.poll(() => syth.frames.length).toBe(4);

		syth.send(':tmi.simpleyth NOTICE * :Login authentication failed');
		await expect(page.locator('#chatStatus')).toHaveText('SimpleYTH rejected the key – check it in the dashboard under /Api');
		await expect(page.locator('#btnChat')).toHaveText('Connect');
		// No retries with the same key: the message stays and no new socket opens.
		await page.waitForTimeout(2500);
		expect(syth.sockets.length).toBe(1);
		await expect(page.locator('#chatStatus')).toHaveText('SimpleYTH rejected the key – check it in the dashboard under /Api');
	});

	test('an internal SimpleYTH error reconnects with the reason on screen', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL, ':tmi.simpleyth ROOMSTATE #defender833');
		await page.goto('/stream-tools/spin-wheel/?lang=de');
		// The wheel only shows its chat card in chat-entry mode.
		await page.locator('[data-seg=mode] [data-val=chat]').click();
		await connectSyth(page);
		await expect(page.locator('#chatStatus')).toHaveText('Verbunden mit #Defender833 über SimpleYTH');

		syth.send(':tmi.simpleyth NOTICE * :Chat unavailable: internal error');
		await expect(page.locator('#chatStatus')).toHaveText('Chat unavailable: internal error – versuche es erneut …');
		await expect.poll(() => syth.sockets.length, { timeout: 5000 }).toBe(2);
		await expect(page.locator('#chatStatus')).toHaveText('Verbunden mit #Defender833 über SimpleYTH');
	});

	test('the saved SimpleYTH connection comes back after a reload, as in OBS', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL, ':tmi.simpleyth ROOMSTATE #defender833');
		await page.goto('/stream-tools/stream-scenes/?lang=en');
		await connectSyth(page);
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #Defender833 via SimpleYTH');
		await expect.poll(() => storageOutsideKeyStore(page)).toContain('"chatAuto":true');

		await page.reload();
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #Defender833 via SimpleYTH');
		expect(syth.sockets.length).toBe(2);
		await expect(page.locator('#chatKey')).toHaveValue(KEY);
	});

	test('switching back to Twitch closes SimpleYTH and keeps the key away from Twitch', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL, ':tmi.simpleyth ROOMSTATE #defender833');
		const twitch = await mockServer(page, TWITCH_URL, '@emote-only=0 :tmi.twitch.tv ROOMSTATE #defender833');
		await page.goto('/stream-tools/tournament-bracket/?lang=en');
		await connectSyth(page);
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #Defender833 via SimpleYTH');

		await page.locator('[data-seg=chatSrc] [data-val=twitch]').click();
		await expect(page.locator('#chatStatus')).toHaveText('Not connected');
		await expect(page.locator('#chatKey')).toBeHidden();
		await page.locator('#btnChat').click();
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #defender833');

		expect(lines(twitch)).toEqual(['CAP REQ :twitch.tv/tags twitch.tv/commands', 'PASS SCHMOOPIIE', expect.stringMatching(/^NICK justinfan\d+$/), 'JOIN #defender833']);
		for (const frame of twitch.frames) expect(frame).toMatch(/\r\n$/);
		expect(twitch.frames.join('')).not.toContain(KEY);
		expect(syth.sockets.length).toBe(1);
	});

	test('the tier list counts YouTube votes by channel id', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL, ':tmi.simpleyth ROOMSTATE #defender833');
		await page.addInitScript(() => {
			if (sessionStorage.getItem('seeded')) return;
			sessionStorage.setItem('seeded', '1');
			localStorage.setItem('kwm-tierlist-v1', JSON.stringify({ items: { p1: { type: 'text', text: 'Pizza', bg: '#ff6900' } }, pool: ['p1'], current: 'p1' }));
		});
		await page.goto('/stream-tools/tier-list/?lang=en');
		await connectSyth(page);
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #Defender833 via SimpleYTH – chat can vote');
		for (const frame of syth.frames) expect(frame).toMatch(/\r\n$/);
		expect(lines(syth)[1]).toBe(`PASS ${KEY}`);

		const tier = await page.evaluate(() => window.__kwm.state.tiers[0].label);
		syth.send(`@badges=;display-name=Eins;id=LCC.v1;user-id=UCaaaaaaaaaaaaaaaaaaaaaa :eins!eins@youtube PRIVMSG #defender833 :${tier}`);
		syth.send(`@badges=;display-name=Zwei;id=LCC.v1;user-id=UCbbbbbbbbbbbbbbbbbbbbbb :zwei!zwei@youtube PRIVMSG #defender833 :${tier}`);
		syth.send(`@badges=;display-name=Drei;id=LCC.v3;user-id=UCcccccccccccccccccccccc :drei!drei@youtube PRIVMSG #defender833 :${tier}`);
		await expect.poll(() => page.evaluate(() => window.__kwm.votes.total)).toBe(2);
		await expect.poll(() => page.evaluate(() => localStorage.getItem('kwm-tierlist-v1') || '')).toContain('"chatSrc":"syth"');
		expect(await storageOutsideKeyStore(page)).not.toContain(KEY);
	});

	test('stream bingo checks a card when a YouTube viewer calls bingo', async ({ page }) => {
		const syth = await mockServer(page, SYTH_URL, ':tmi.simpleyth ROOMSTATE #defender833');
		await page.goto('/stream-tools/stream-bingo/?lang=en');
		await connectSyth(page);
		await expect(page.locator('#chatStatus')).toHaveText('Connected to #Defender833 via SimpleYTH');
		for (const frame of syth.frames) expect(frame).toMatch(/\r\n$/);

		syth.send('@badges=;display-name=Bingo\\sFan;id=LCC.b1;user-id=UCaaaaaaaaaaaaaaaaaaaaaa :bingofan!bingofan@youtube PRIVMSG #defender833 :!bingo');
		await expect.poll(() => page.evaluate(() => window.__kwm.log[0]?.p.u)).toBe('Bingo Fan');

		syth.send(':tmi.simpleyth NOTICE * :Chat unavailable: invalid channel');
		await expect(page.locator('#chatStatus')).toHaveText('#Defender833 doesn’t belong to this SimpleYTH key');
		await expect.poll(() => page.evaluate(() => localStorage.getItem('kwm-bingo-v1') || '')).toContain('"chatSrc":"syth"');
		expect(await storageOutsideKeyStore(page)).not.toContain(KEY);
	});
});
