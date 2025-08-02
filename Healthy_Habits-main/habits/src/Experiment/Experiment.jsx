import React from 'react';
import './Experiment.css';

function Experiment() {
  const tips = [
    "Drink plenty of water to stay hydrated.",
    "Get at least 7-8 hours of sleep each night.",
    "Incorporate fruits and vegetables into your daily diet.",
    "Exercise regularly to maintain a healthy body and mind.",
    "Practice mindfulness or meditation to reduce stress."
  ];

  return (
    <div className="healthy-tips">
      <h2 className="tips-title">Healthy Tips</h2>
      <ul className="tips-list">
        {tips.map((tip, index) => (
          <li key={index} className="tip-item">{tip}</li>
        ))}
      </ul>
    </div>
  );
}

export default Experiment;
