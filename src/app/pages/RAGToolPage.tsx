import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, Brain, FileText, Sparkles, Loader2, Upload, File, X, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

interface RAGResponse {
  answer: string;
  timestamp: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export default function RAGToolPage() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<RAGResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [conversation, setConversation] = useState<Array<{question: string, answer: string, timestamp: string}>>([]);
  const [uploadedFiles, setUploadedFiles] = useState<Array<UploadedFile>>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = async (files: FileList) => {
    const file = files[0];
    
    // Check file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 
                         'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'text/plain'];
    
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload PDF, DOCX, PPTX, or TXT files only.');
      return;
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB.');
      return;
    }

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:3001/api/rag/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer mock-token-${currentUser?.id || 'guest'}`
        },
        body: formData
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      const result = await response.json();
      
      const newFile: UploadedFile = {
        id: result.document.id,
        name: result.document.name,
        size: result.document.size,
        type: result.document.type,
        uploadedAt: result.document.uploadedAt
      };

      setUploadedFiles(prev => [...prev, newFile]);
      console.log('File uploaded successfully:', result);

    } catch (error) {
      console.error('Upload error:', error);
      alert(`Failed to upload file: ${error.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = async (fileId: string) => {
    try {
      const response = await fetch(`http://localhost:3001/api/rag/documents/${fileId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer mock-token-${currentUser?.id || 'guest'}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete file');
      }

      setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete file. Please try again.');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('word')) return '📝';
    if (type.includes('presentation')) return '📊';
    return '📄';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    if (uploadedFiles.length === 0) {
      alert('Please upload at least one document before asking questions.');
      return;
    }

    setIsLoading(true);
    setResponse(null);

    try {
      const response = await fetch('http://localhost:3001/api/rag/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer mock-token-${currentUser?.id || 'guest'}`
        },
        body: JSON.stringify({ question: query })
      });

      if (!response.ok) {
        throw new Error('Failed to get response from RAG system');
      }

      const data = await response.json();
      const ragResponse: RAGResponse = {
        answer: data.answer,
        timestamp: data.timestamp
      };

      setResponse(ragResponse);
      setConversation(prev => [...prev, {
        question: query,
        answer: ragResponse.answer,
        timestamp: ragResponse.timestamp
      }]);

      // Save to database (handled by backend)
      console.log('Query processed and saved:', {
        userId: currentUser?.id,
        query,
        response: ragResponse.answer,
        softwareUsed: 'RAG',
        timestamp: ragResponse.timestamp
      });

    } catch (error) {
      console.error('Error querying RAG:', error);
      setResponse({
        answer: "Sorry, I encountered an error while processing your question. Please check if the backend server is running and try again.",
        timestamp: new Date().toISOString()
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/explore');
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
              className="p-2 rounded-xl transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <ArrowLeft size={18} className="text-slate-400" />
            </motion.button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(20,184,166,0.2), rgba(20,184,166,0.1))',
                  border: '1px solid rgba(20,184,166,0.3)',
                  boxShadow: '0 0 15px rgba(20,184,166,0.2)',
                }}
              >
                <Brain size={20} style={{ color: '#14b8a6' }} />
              </div>
              <div>
                <h1 className="font-orbitron text-2xl text-white">RAG (In Short)</h1>
                <p className="text-slate-400 text-sm">Intelligent Knowledge Retrieval</p>
              </div>
            </div>
          </div>
          <p className="text-slate-400">
            Upload documents and ask questions to get intelligent answers from your knowledge base.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Upload & Query */}
          <div className="lg:col-span-2 space-y-6">
            {/* File Upload Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div
                className={`rounded-2xl p-6 border-2 transition-all duration-200 ${
                  dragActive ? 'border-teal-500 bg-teal-500/5' : 'border-dashed border-slate-600'
                }`}
                style={{
                  background: dragActive 
                    ? 'rgba(20,184,166,0.05)' 
                    : 'rgba(255,255,255,0.03)',
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="text-center">
                  <Upload size={48} className="mx-auto mb-4" style={{ color: '#14b8a6' }} />
                  <h3 className="text-white text-lg font-medium mb-2">
                    {isUploading ? 'Uploading...' : 'Upload Documents'}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Drag & drop PDF, DOCX, PPTX, or TXT files here, or click to browse
                  </p>
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".pdf,.docx,.pptx,.txt"
                    onChange={handleFileInput}
                    disabled={isUploading}
                  />
                  <motion.label
                    htmlFor="file-upload"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all duration-200"
                    style={{
                      background: 'linear-gradient(135deg, rgba(20,184,166,0.2), rgba(20,184,166,0.1))',
                      border: '1px solid rgba(20,184,166,0.3)',
                      color: '#14b8a6',
                    }}
                  >
                    <File size={16} />
                    {isUploading ? 'Uploading...' : 'Choose Files'}
                  </motion.label>
                </div>
              </div>
            </motion.div>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl p-4"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: '#14b8a6' }} />
                  Uploaded Documents ({uploadedFiles.length})
                </h4>
                <div className="space-y-2">
                  {uploadedFiles.map(file => (
                    <div key={file.id} className="flex items-center justify-between p-3 rounded-lg"
                      style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{getFileIcon(file.type)}</span>
                        <div>
                          <p className="text-slate-300 text-sm font-medium">{file.name}</p>
                          <p className="text-slate-600 text-xs">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeFile(file.id)}
                        className="p-1 rounded-lg text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <X size={16} />
                      </motion.button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Query Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div
                className="rounded-2xl p-6"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="block text-slate-300 text-sm mb-2">
                      <FileText size={16} className="inline mr-2" style={{ color: '#14b8a6' }} />
                      Ask something from your uploaded documents...
                    </label>
                    <textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="What would you like to know? Ask any question about your uploaded documents..."
                      className="w-full h-32 rounded-xl p-4 text-slate-200 placeholder-slate-600 outline-none resize-none transition-all duration-200"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                      onFocus={e => {
                        e.target.style.borderColor = 'rgba(20,184,166,0.3)';
                        e.target.style.boxShadow = '0 0 20px rgba(20,184,166,0.1)';
                      }}
                      onBlur={e => {
                        e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={!query.trim() || isLoading || uploadedFiles.length === 0}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2"
                    style={{
                      background: isLoading || uploadedFiles.length === 0
                        ? 'rgba(255,255,255,0.05)' 
                        : 'linear-gradient(135deg, rgba(20,184,166,0.2), rgba(20,184,166,0.1))',
                      border: '1px solid rgba(20,184,166,0.3)',
                      color: (isLoading || uploadedFiles.length === 0) ? '#64748b' : '#14b8a6',
                    }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Ask Question
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Response Section */}
            <AnimatePresence mode="wait">
              {isLoading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 size={20} className="animate-spin" style={{ color: '#14b8a6' }} />
                    <span className="text-slate-300">Searching knowledge base...</span>
                  </div>
                  <div className="space-y-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-3 rounded-full" 
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          width: `${Math.random() * 40 + 60}%`,
                        }} 
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {response && !isLoading && (
                <motion.div
                  key="response"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-2xl p-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(20,184,166,0.05), rgba(255,255,255,0.02))',
                    border: '1px solid rgba(20,184,166,0.15)',
                  }}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
                        boxShadow: '0 0 15px rgba(20,184,166,0.3)',
                      }}
                    >
                      <Brain size={16} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium mb-2">AI Response</h3>
                      <p className="text-slate-300 leading-relaxed">{response.answer}</p>
                      <p className="text-slate-600 text-xs mt-3">
                        {new Date(response.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Conversation History */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div
              className="rounded-2xl p-4"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                <Sparkles size={16} style={{ color: '#14b8a6' }} />
                Conversation History
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {conversation.length === 0 ? (
                  <p className="text-slate-600 text-sm">Upload documents and start asking questions!</p>
                ) : (
                  conversation.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="border-l-2 pl-3 py-2"
                      style={{ borderColor: 'rgba(20,184,166,0.3)' }}
                    >
                      <p className="text-slate-300 text-sm mb-1">{item.question}</p>
                      <p className="text-slate-600 text-xs line-clamp-2">{item.answer}</p>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
