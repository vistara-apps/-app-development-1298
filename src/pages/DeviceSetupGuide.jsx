import React, { useState } from 'react';

const deviceSetupSteps = {
  smartphone: [
    { title: 'Power On', description: 'Press and hold power button for 3 seconds' },
    { title: 'Language Selection', description: 'Choose preferred language' },
    { title: 'Wi-Fi Connection', description: 'Select and connect to Wi-Fi network' }
  ],
  tablet: [
    { title: 'Initial Setup', description: 'Follow on-screen instructions' },
    { title: 'Google/Apple Account', description: 'Sign in or create an account' },
    { title: 'Accessibility Settings', description: 'Adjust text size and display settings' }
  ]
};

const DeviceSetupGuide = () => {
  const [selectedDevice, setSelectedDevice] = useState(null);

  return (
    <div className="senior-friendly-container">
      <h2 className="senior-title">Device Setup Wizard</h2>
      <div className="device-selection">
        {Object.keys(deviceSetupSteps).map(device => (
          <button 
            key={device}
            onClick={() => setSelectedDevice(device)}
            className="senior-button"
          >
            {device.charAt(0).toUpperCase() + device.slice(1)} Setup
          </button>
        ))}
      </div>
      
      {selectedDevice && (
        <div className="setup-steps">
          <h3>Setup Steps for {selectedDevice}</h3>
          {deviceSetupSteps[selectedDevice].map((step, index) => (
            <div key={index} className="setup-step">
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DeviceSetupGuide;