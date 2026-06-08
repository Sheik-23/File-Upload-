import React, { useState } from 'react';
import axios from 'axios';

const MediaUploader = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [status, setStatus] = useState('idle'); // idle | uploading | success | error

  // Handle file selection and validation
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    // Optional validation: Limit file size to 10MB
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert('File size exceeds the 10MB limit.');
      return;
    }

    setFile(selectedFile);

    // Create a temporary client-side URL for instant media preview
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    setStatus('idle');
  };

  // Upload the file to your API backend
  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file first.');
      return;
    }

    setStatus('uploading');

    // Binary files must be wrapped inside FormData
    const formData = new FormData();
    formData.append('media', file); 

    try {
      // Replace with your actual backend endpoint
      const response = await axios.post('https://your-api.com', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log('Upload success:', response.data);
      setStatus('success');
    } catch (error) {
      console.error('Upload failed:', error);
      setStatus('error');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h3>Upload Media File</h3>
      
      {/* Restrict selection to common images and videos */}
      <input 
        type="file" 
        accept="image/*,video/*" 
        onChange={handleFileChange} 
      />

      {/* Render local preview depending on file type */}
      {previewUrl && file && (
        <div style={{ margin: '15px 0' }}>
          {file.type.startsWith('image/') ? (
            <img src={previewUrl} alt="Preview" style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }} />
          ) : (
            <video src={previewUrl} controls style={{ width: '100%', maxHeight: '200px' }} />
          )}
        </div>
      )}

      <button 
        onClick={handleUpload} 
        disabled={status === 'uploading'}
        style={{ marginTop: '10px', display: 'block' }}
      >
        {status === 'uploading' ? 'Uploading...' : 'Upload to Server'}
      </button>

      {status === 'success' && <p style={{ color: 'green' }}>Upload completed successfully!</p>}
      {status === 'error' && <p style={{ color: 'red' }}>Upload failed. Please try again.</p>}
    </div>
  );
};

export default MediaUploader;
