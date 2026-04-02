import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch('/api/drive')
      .then(res => res.json())
      .then(data => setPhotos(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem', letterSpacing: '2px' }}>DARKENCUTS</h1>
        <p>Premium Photo Retouching Studio</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {photos.map((photo) => (
          <motion.div key={photo.id} whileHover={{ scale: 1.05 }} style={{ borderRadius: '8px', overflow: 'hidden' }}>
            <img src={photo.thumbnailLink.replace('=s220', '=s1000')} alt="Retouched Work" style={{ width: '100%', height: 'auto' }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}