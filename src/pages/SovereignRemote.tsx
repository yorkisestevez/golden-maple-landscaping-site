import React, { useState, useRef } from 'react';

const SovereignRemote: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startScan = async () => {
    setIsScanning(true);
    setLastAction("Scanning environment...");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied", err);
      setLastAction("Error: Camera access required.");
    }
  };

  const captureAndControl = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
        const imageData = canvasRef.current.toDataURL('image/jpeg');
        
        // Simulating Vision AI recognition
        setLastAction("Identifying device...");
        setTimeout(() => {
          setLastAction("Device: Shop Lights. Action: TOGGLE POWER. [Sent to Sovereign Core]");
        }, 1500);
      }
    }
  };

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1 style={{ letterSpacing: '2px', fontWeight: 'bold' }}>SOVEREIGN REMOTE</h1>
      <p style={{ color: '#888' }}>V1.0 - Vision Control Active</p>

      <div style={{ position: 'relative', width: '100%', maxWidth: '400px', height: '400px', margin: '20px auto', border: '2px solid #333', borderRadius: '20px', overflow: 'hidden', backgroundColor: '#111' }}>
        {isScanning ? (
          <video ref={videoRef} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#444' }}>
            <span style={{ fontSize: '48px' }}>📸</span>
          </div>
        )}
        <canvas ref={canvasRef} style={{ display: 'none' }} width="400" height="400" />
      </div>

      <div style={{ marginTop: '20px' }}>
        {!isScanning ? (
          <button 
            onClick={startScan}
            style={{ backgroundColor: '#fff', color: '#000', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', borderRadius: '50px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,255,255,0.2)' }}
          >
            ACTIVATE CAMERA
          </button>
        ) : (
          <button 
            onClick={captureAndControl}
            style={{ backgroundColor: '#ff3b30', color: '#fff', border: 'none', padding: '20px', fontSize: '24px', borderRadius: '50%', cursor: 'pointer', width: '80px', height: '80px', boxShadow: '0 0 20px rgba(255,59,48,0.5)' }}
          >
            🔘
          </button>
        )}
      </div>

      {lastAction && (
        <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#111', borderRadius: '10px', border: '1px solid #222' }}>
          <p style={{ margin: 0, color: '#00ff00', fontSize: '14px', textTransform: 'uppercase' }}>Command Log:</p>
          <p style={{ margin: '5px 0 0', fontSize: '16px' }}>{lastAction}</p>
        </div>
      )}

      <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
         <button style={{ backgroundColor: '#222', color: '#fff', border: '1px solid #333', padding: '15px', borderRadius: '10px' }}>Manual Overide</button>
         <button style={{ backgroundColor: '#222', color: '#fff', border: '1px solid #333', padding: '15px', borderRadius: '10px' }}>Device List</button>
      </div>
    </div>
  );
};

export default SovereignRemote;
