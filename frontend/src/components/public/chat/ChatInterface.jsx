import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Paper, Stack, Typography } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const prompts = [
  'How should I plan temple visits in Kyoto?',
  'Help me sketch a trip to Bali.',
  'What can I learn about the Maldives from the travel guides?',
];

export function ChatInterface({ messages, isTyping, onPrompt }) {
  const transcript = useRef(null);
  const [source, setSource] = useState(null);

  useEffect(() => {
    if (transcript.current && messages.length) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Box ref={transcript} sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: { xs: 2, md: 3 }, bgcolor: 'background.default' }}>
      {!messages.length ? (
        <Box sx={{ maxWidth: 580, mx: 'auto', py: { xs: 3, md: 6 } }}>
          <Typography variant="h3" component="h2" gutterBottom>Where are you headed?</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>Start with a destination or choose a question below.</Typography>
          <Stack spacing={1} alignItems="flex-start">
            {prompts.map(prompt => <Button key={prompt} variant="outlined" onClick={() => onPrompt(prompt)} sx={{ textAlign: 'left' }}>{prompt}</Button>)}
          </Stack>
        </Box>
      ) : (
        <Stack gap={2}>
          {messages.map(message => {
            const isUser = message.role === 'user';
            return (
              <Box key={message.id} sx={{ alignSelf: isUser ? 'flex-end' : 'flex-start', maxWidth: { xs: '94%', md: '85%' }, minWidth: 0 }}>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: .5 }}>{isUser ? 'You' : 'Lumina Travel'}</Typography>
                <Paper elevation={0} sx={{ p: 1.75, border: '1px solid', borderColor: isUser ? 'primary.main' : 'divider', bgcolor: isUser ? 'primary.main' : 'background.paper', color: isUser ? 'white' : 'text.primary', overflowWrap: 'anywhere' }}>
                  {isUser ? <Typography>{message.content}</Typography> : (
                    <Box className="markdown-body" sx={{ '& > :last-child': { mb: 0 } }}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]} disallowedElements={['img']}>{message.content}</ReactMarkdown>
                    </Box>
                  )}
                </Paper>
                {Boolean(message.sources?.length) && (
                  <Stack direction="row" useFlexGap flexWrap="wrap" gap={1} sx={{ mt: 1 }} aria-label="Retrieved sources">
                    <Typography variant="caption" color="text.secondary" sx={{ width: '100%' }}>Retrieved sources</Typography>
                    {message.sources.map((item, index) => (
                      <Chip key={index} label={item.source} onClick={() => setSource(item)} variant="outlined" sx={{ maxWidth: '100%' }} />
                    ))}
                  </Stack>
                )}
              </Box>
            );
          })}
          {isTyping && <Typography role="status" color="text.secondary">Preparing your response…</Typography>}
        </Stack>
      )}
      <Dialog open={Boolean(source)} onClose={() => setSource(null)} aria-labelledby="source-title" fullWidth maxWidth="sm">
        <DialogTitle id="source-title">{source?.source}</DialogTitle>
        <DialogContent sx={{ overflowWrap: 'anywhere' }}>
          {Number.isInteger(source?.page) && <Typography variant="caption">Page {source.page + 1}</Typography>}
          <Typography sx={{ whiteSpace: 'pre-wrap' }}>{source?.content}</Typography>
        </DialogContent>
        <DialogActions><Button onClick={() => setSource(null)}>Close source</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
