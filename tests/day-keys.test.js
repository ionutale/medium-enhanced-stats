import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBackground } from './helpers/load-background.js';

function textResponse(text) {
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve(JSON.parse(text)),
    text: () => Promise.resolve(text),
  });
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

test('GET_POST_STATS buckets timestamps by UTC day, not local day', async () => {
  // ts1 is 2018-11-19 23:30 UTC, which is already 2018-11-20 in Europe/Rome.
  // ts2 is 2018-11-20 00:30 UTC (2018-11-20 in both).
  const ts1 = Date.UTC(2018, 10, 19, 23, 30);
  const ts2 = Date.UTC(2018, 10, 20, 0, 30);
  const fetchImpl = () =>
    textResponse(
      '])}while(1);</x>' +
        JSON.stringify({
          success: true,
          payload: {
            value: [
              { collectedAt: ts1, views: 2, reads: 1, upvotes: 0, claps: 0 },
              { collectedAt: ts2, views: 3, reads: 0, upvotes: 1, claps: 2 },
            ],
          },
        })
    );

  const background = await loadBackground({ fetchImpl });
  const response = await background.sendMessage({
    type: 'GET_POST_STATS',
    postId: 'p1',
  });

  assert.equal(response.error, undefined);
  assert.deepEqual(plain(response), {
    '2018-10-19': { views: 2, reads: 1, fans: 0, claps: 0 },
    '2018-10-20': { views: 3, reads: 0, fans: 1, claps: 2 },
  });
});

test('GET_POST_STATS_TODAY requests stats starting at UTC midnight', async () => {
  const urls = [];
  const fetchImpl = (url) => {
    urls.push(url);
    return textResponse(
      '])}while(1);</x>' +
        JSON.stringify({ success: true, payload: { value: [] } })
    );
  };

  const before = new Date();
  const background = await loadBackground({ fetchImpl });
  const response = await background.sendMessage({
    type: 'GET_POST_STATS_TODAY',
    postId: 'p1',
  });
  const after = new Date();

  assert.equal(response.error, undefined);
  assert.equal(urls.length, 1);

  const match = urls[0].match(/^https:\/\/medium\.com\/stats\/p1\/(\d+)\/(\d+)$/);
  assert.ok(match, `unexpected stats URL: ${urls[0]}`);

  const expectedStart = Date.UTC(
    before.getUTCFullYear(),
    before.getUTCMonth(),
    before.getUTCDate()
  );
  assert.equal(Number(match[1]), expectedStart);

  const expectedStartIfMidnightPassed = Date.UTC(
    after.getUTCFullYear(),
    after.getUTCMonth(),
    after.getUTCDate()
  );
  assert.ok(
    Number(match[1]) === expectedStart ||
      Number(match[1]) === expectedStartIfMidnightPassed
  );
});
