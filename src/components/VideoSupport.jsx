import React, { useState } from 'react';
import Video from '@twilio/video-react';

const VideoSupport = () => {
  const [roomName, setRoomName] = useState('');
  const [token, setToken] = useState(null);

  const connectToVideoRoom = async () => {
    try {
      const response = await fetch('/api/video-token', {
        method: 'POST',
        body: JSON.stringify({ roomName })
      });
      const data = await response.json();
      setToken(data.token);
    } catch (error) {
      console.error('Video Connection Error:', error);
    }
  };

  return (
    <div className="senior-friendly-container">
      {!token ? (
        <div>
          <input 
            type="text" 
            placeholder="Enter Room Name"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            className="senior-input"
          />
          <button onClick={connectToVideoRoom} className="senior-button">
            Start Video Support
          </button>
        </div>
      ) : (
        <Video token={token} roomName={roomName} />
      )}
    </div>
  );
};

export default VideoSupport;