import React, { useCallback, useState } from 'react';
import { Box, Typography, Paper, Divider, Button, List, ListItem, ListItemIcon, ListItemText, CircularProgress, Chip, Tooltip, IconButton, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Alert, Checkbox, FormControlLabel, TextField } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { api } from '../../services/api';

export const KnowledgeBase = ({ onUploadSuccess }) => {
  const [token, setToken] = useState('');
  if (token) {
    return <DocumentManager token={token} onLock={() => setToken('')} onUploadSuccess={onUploadSuccess} />;
  }

  return (
    <Paper
      component="form"
      sx={{ p: 3, maxWidth: 480 }}
      onSubmit={(event) => {
        event.preventDefault();
        setToken(new FormData(event.currentTarget).get('token').trim());
      }}
    >
      <TextField fullWidth required name="token" type="password" label="Admin access token" />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>Unlock knowledge base</Button>
    </Paper>
  );
};

function DocumentManager({ token, onLock, onUploadSuccess }) {
  const theme = useTheme();
  
  const [isUploading, setIsUploading] = useState(false);
  const [activeDocs, setActiveDocs] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [notice, setNotice] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Modal State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [docToDelete, setDocToDelete] = useState(null);
  
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [filesToUpload, setFilesToUpload] = useState(null);

  const fetchDocuments = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await api.getDocuments(token);
      if (data && data.documents) {
        setActiveDocs(data.documents.map((name, idx) => ({ id: idx, name, status: 'ready' })));
      }
    } catch (error) {
      setErrorMessage(error.message);
      setActiveDocs([]);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  React.useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const handleDeleteClick = (filename) => {
    setDocToDelete(filename);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!docToDelete) return;
    try {
      setErrorMessage('');
      setNotice('');
      await api.deleteDocument(docToDelete, token);
      setActiveDocs(prev => prev.filter(doc => doc.name !== docToDelete));
      setNotice(`${docToDelete} deleted.`);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setDeleteDialogOpen(false);
      setDocToDelete(null);
    }
  };

  const handleFileUpload = (event) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    setFilesToUpload(Array.from(files));
    setIsPublic(false);
    setUploadDialogOpen(true);
    // Reset the input so the same file selection triggers onChange again if needed
    event.target.value = '';
  };

  const confirmUpload = async () => {
    if (!filesToUpload || filesToUpload.length === 0) return;
    
    setUploadDialogOpen(false);
    setIsUploading(true);
    try {
      setErrorMessage('');
      setNotice('');
      for (const file of filesToUpload) {
        await api.uploadDocument(file, token, isPublic);
      }
      setNotice(isPublic ? 'Public documents indexed.' : 'Private documents saved.');
      if (onUploadSuccess) onUploadSuccess();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      await fetchDocuments();
      setIsUploading(false);
      setFilesToUpload(null);
    }
  };

  const cancelUpload = () => {
    setUploadDialogOpen(false);
    setFilesToUpload(null);
  };

  return (
    <>
      <Paper 
        elevation={2} 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          borderRadius: 4,
          overflow: 'hidden'
        }}
      >
        <Box sx={{ p: 3, pb: 2 }}>
          <Typography variant="h6" fontWeight="600" color="primary.main" gutterBottom>
            Knowledge Base
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Upload PDF, DOCX, CSV, JSON, or HTML files. Private files are stored locally. Public files can be quoted by the travel assistant. OpenAI mode sends public text to the embedding provider.
          </Typography>

          <Button onClick={onLock} sx={{ mb: 2 }}>Lock knowledge base</Button>
          {errorMessage && <Alert severity="error" sx={{ mb: 2 }}>{errorMessage}</Alert>}
          {notice && <Alert severity="success" sx={{ mb: 2 }}>{notice}</Alert>}
          <Button
            component="label"
            variant="contained"
            color="primary"
            startIcon={isUploading ? <CircularProgress size={20} color="inherit" /> : <UploadFileIcon />}
            fullWidth
            disabled={isUploading}
            sx={{ 
              py: 1.5, 
              borderRadius: 2,
              bgcolor: 'primary.main',
              boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)',
              '&:hover': {
                bgcolor: 'primary.dark',
              }
            }}
          >
            {isUploading ? 'Uploading...' : 'Upload Documents'}
            <input
              type="file"
              multiple
              hidden
              onChange={handleFileUpload}
              accept=".pdf,.docx,.csv,.json,.html,.htm"
            />
          </Button>
        </Box>

        <Divider sx={{ opacity: 0.5 }} />

        <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2" fontWeight="600">
              Active Context
            </Typography>
            <Chip size="small" label={`${activeDocs.length} files`} color="secondary" variant="outlined" />
          </Box>

          <List disablePadding>
            {activeDocs.map((doc) => (
              <ListItem 
                key={doc.id}
                disablePadding
                sx={{ 
                  mb: 1, 
                  p: 1.5, 
                  borderRadius: 2, 
                  bgcolor: theme.palette.mode === 'light' ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
                  border: '1px solid',
                  borderColor: theme.palette.mode === 'light' ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)',
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <InsertDriveFileIcon color="action" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary={doc.name} 
                  primaryTypographyProps={{ variant: 'body2', fontWeight: 500, noWrap: true }}
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Tooltip title="Processed">
                     <CheckCircleOutlineIcon color="success" sx={{ fontSize: 16 }} />
                  </Tooltip>
                  <Tooltip title="Delete Document">
                    <IconButton size="small" color="error" aria-label={`Delete ${doc.name}`} onClick={() => handleDeleteClick(doc.name)}>
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </ListItem>
            ))}
            {activeDocs.length === 0 && !isLoading && (
              <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, fontStyle: 'italic' }}>
                No documents added to context yet.
              </Typography>
            )}
            {isLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress size={24} />
              </Box>
            )}
          </List>
        </Box>
      </Paper>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete <b>{docToDelete}</b> from the Knowledge Base? This action will remove it from the AI's context and cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} color="inherit" sx={{ textTransform: 'none' }}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained" sx={{ textTransform: 'none' }}>Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Upload Confirmation Dialog */}
      <Dialog
        open={uploadDialogOpen}
        onClose={cancelUpload}
      >
        <DialogTitle>Confirm Upload</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to upload and process {filesToUpload?.length} document(s)? This will embed them into the Knowledge Base context immediately.
          </DialogContentText>
          {filesToUpload && filesToUpload.length > 0 && (
            <List dense sx={{ mt: 1, bgcolor: 'rgba(0,0,0,0.02)', borderRadius: 1 }}>
              {Array.from(filesToUpload).map((f, i) => (
                <ListItem key={i}><ListItemText primary={f.name} secondary={`${(f.size / 1024).toFixed(1)} KB`} /></ListItem>
              ))}
            </List>
          )}
          <FormControlLabel
            control={<Checkbox checked={isPublic} onChange={(event) => setIsPublic(event.target.checked)} />}
            label="Allow the public travel assistant to retrieve and quote these files"
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={cancelUpload} color="inherit" sx={{ textTransform: 'none' }}>Cancel</Button>
          <Button onClick={confirmUpload} color="primary" variant="contained" sx={{ textTransform: 'none' }}>Confirm & Upload</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
