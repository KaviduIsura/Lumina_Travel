import assert from 'node:assert/strict';
import test from 'node:test';
import { readChatStream } from '../src/services/chatStream.js';

function bodyFromChunks(chunks) {
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(chunk);
      controller.close();
    },
  });
}

test('streams citations and UTF-8 tokens across fragmented CRLF boundaries', async () => {
  const encoded = new TextEncoder().encode(
    'data: {"type":"sources","data":[{"source":"guide.csv"}]}\r\n\r\n' +
    'data: {"type":"token","data":"Café"}\r\n\r\ndata: {"type":"done"}\r\n\r\n'
  );
  const events = [];
  await readChatStream(bodyFromChunks(Array.from(encoded, byte => Uint8Array.of(byte))), event => events.push(event));
  assert.deepEqual(events, [
    { type: 'sources', data: [{ source: 'guide.csv' }] },
    { type: 'token', data: 'Café' },
  ]);
});

test('reports explicit errors and streams missing their terminal event', async () => {
  const encoder = new TextEncoder();
  await assert.rejects(readChatStream(bodyFromChunks([
    encoder.encode('data: {"type":"error","data":"timed out"}\n\n'),
  ]), () => {}), /timed out/);
  await assert.rejects(readChatStream(bodyFromChunks([]), () => {}), /ended early/);
});

test('allows cancelling a pending stream read', async () => {
  let controller;
  const stream = new ReadableStream({ start(value) { controller = value; } });
  const reading = readChatStream(stream, () => {});
  controller.error(new DOMException('Stopped', 'AbortError'));
  await assert.rejects(reading, { name: 'AbortError' });
  assert.equal(stream.locked, false);
});
