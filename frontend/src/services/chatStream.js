export async function readChatStream(body, onEvent) {
  if (!body) throw new Error('Chat response has no stream');
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  let ended = false;

  try {
    while (!ended) {
      const chunk = await reader.read();
      ended = chunk.done;
      pending += ended ? decoder.decode() : decoder.decode(chunk.value, { stream: true });

      let separator = /\r?\n\r?\n/.exec(pending);
      while (separator) {
        const data = pending.slice(0, separator.index).split(/\r?\n/)
          .filter(line => line.startsWith('data:'))
          .map(line => line.slice(5).replace(/^ /, ''))
          .join('\n');
        pending = pending.slice(separator.index + separator[0].length);
        if (data) {
          const event = JSON.parse(data);
          if (event.type === 'done') return;
          if (event.type === 'error') throw new Error(event.data);
          onEvent(event);
        }
        separator = /\r?\n\r?\n/.exec(pending);
      }
    }
    throw new Error('Chat stream ended early');
  } finally {
    if (!ended) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
