import React, { useState } from 'react';
import { Box, IconButton, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export function MessageInput({ initialValue = '', onSendMessage, disabled }) {
  const [value, setValue] = useState(initialValue);

  function submit(event) {
    event.preventDefault();
    const text = value.trim();
    if (!text || disabled) return;
    onSendMessage(text);
    setValue('');
  }

  return (
    <Box component="form" onSubmit={submit} sx={{ display: 'flex', alignItems: 'end', gap: 1.5, p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
      <TextField
        label="Ask about your trip"
        fullWidth multiline maxRows={4}
        value={value}
        onChange={event => setValue(event.target.value)}
        slotProps={{ htmlInput: { maxLength: 4000 } }}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) submit(event);
        }}
      />
      <IconButton type="submit" aria-label="Send message" color="primary" disabled={disabled || !value.trim()} sx={{ width: 48, height: 48, mb: .5 }}>
        <SendIcon />
      </IconButton>
    </Box>
  );
}
