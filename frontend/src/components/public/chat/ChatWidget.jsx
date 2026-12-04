import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import { ChatInterface } from './ChatInterface';
import { MessageInput } from './MessageInput';
import { brand } from '../../../theme/publicTheme';
import { api } from '../../../services/api';
import { readChatStream } from '../../../services/chatStream';

export const ChatWidget = () => {
  const [searchParams] = useSearchParams();
  const draft = searchParams.get('prompt')?.slice(0, 4000) ?? '';
  const inFlight = useRef(null);
  useEffect(() => () => inFlight.current?.abort(), []);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState(null);

  const handleSendMessage = async (text) => {
    if (inFlight.current) return;
    const controller = new AbortController();
    inFlight.current = controller;
    const userMessage = { id: crypto.randomUUID(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    const aiMessageId = crypto.randomUUID();
    setMessages((prev) => [...prev, { id: aiMessageId, role: 'ai', content: '', sources: [] }]);

    try {
      let activeSession = sessionId ?? await api.createChatSession(controller.signal);
      setSessionId(activeSession);
      let response;
      try {
        response = await api.streamChat(text, activeSession, controller.signal);
      } catch (error) {
        if (error.status !== 404) throw error;
        activeSession = await api.createChatSession(controller.signal);
        setSessionId(activeSession);
        response = await api.streamChat(text, activeSession, controller.signal);
      }

      await readChatStream(response.body, event => {
        if (event.type !== 'token' && event.type !== 'sources') return;
        setMessages(previous => previous.map(message => {
          if (message.id !== aiMessageId) return message;
          return event.type === 'token'
            ? { ...message, content: message.content + event.data }
            : { ...message, sources: event.data };
        }));
      });
    } catch (error) {
      const stopped = error.name === 'AbortError';
      setMessages((prev) => prev.map(msg => 
        msg.id === aiMessageId 
          ? { ...msg, failed: !stopped, content: [
            msg.content,
            stopped ? 'Response stopped.' : 'The assistant could not complete this response.',
          ].filter(Boolean).join('\n\n') }
          : msg
      ));
    } finally {
      inFlight.current = null;
      setIsTyping(false);
    }
  };

  function retryLastQuestion() {
    const question = messages.at(-2)?.content;
    if (!question) return;
    setMessages(previous => previous.slice(0, -2));
    handleSendMessage(question);
  }

  function newConversation() {
    setMessages([]);
    setSessionId(null);
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(250px, 1fr) minmax(0, 2.3fr)' }, gap: { xs: 2, md: 4 } }}>
        <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, bgcolor: brand.navy, color: brand.ivory, alignSelf: 'start' }}>
          <ExploreOutlinedIcon sx={{ color: brand.sand, mb: 2 }} />
          <Typography variant="h1" sx={{ fontSize: 'clamp(2.2rem, 4vw, 4rem)' }}>AI Trip Planner</Typography>
          <Typography sx={{ color: '#e5e2da', mt: 2 }}>
            Ask a travel question or start an itinerary with information from the public knowledge base.
          </Typography>
          <Button onClick={newConversation} disabled={isTyping || !messages.length} variant="outlined" color="inherit"
            sx={{ mt: 3, '&.Mui-disabled': { color: '#b5bec4', borderColor: '#7b8c9b' } }}>
            New conversation
          </Button>
        </Paper>
        <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', minWidth: 0, height: { xs: 'min(650px, 82dvh)', md: 'max(500px, 74dvh)' }, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, minHeight: 60, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography fontWeight={600}>Conversation</Typography>
            {!isTyping && messages.at(-1)?.failed && <Button onClick={retryLastQuestion}>Retry response</Button>}
            {isTyping && <Button onClick={() => inFlight.current?.abort()}>Stop response</Button>}
          </Stack>
          <ChatInterface messages={messages} isTyping={isTyping} onPrompt={handleSendMessage} />
          <MessageInput key={draft} initialValue={draft} onSendMessage={handleSendMessage} disabled={isTyping} />
        </Paper>
      </Box>
    </Container>
  );
};
