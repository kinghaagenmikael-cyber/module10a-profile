import { useState } from 'react';

function Profile(props) {
  const [showDetail, setShowDetail] = useState(false);

  const toggleDetail = () => {
    setShowDetail(!showDetail);
  };

  return (
    <div style={{ 
      maxWidth: '450px', 
      margin: '40px auto', 
      padding: '32px', 
      borderRadius: '20px', 
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif', 
      textAlign: 'center',
      border: '4px solid #9370DB'
    }}>
      <h1 style={{ 
        fontSize: '36px', 
        fontWeight: 'bold',
        color: '#ffffff',
        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
        marginBottom: '8px'
      }}>
        {props.name}
      </h1>
      <h2 style={{ 
        fontSize: '20px',
        color: '#e0e0ff',
        marginBottom: '16px',
        fontStyle: 'italic'
      }}>
        {props.occupation}
      </h2>
      <p style={{ 
        fontSize: '18px', 
        color: '#f1f1ff',
        lineHeight: '1.6',
        marginBottom: '20px'
      }}>
        {props.funFact}
      </p>

      <button 
        onClick={toggleDetail}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          fontWeight: 'bold',
          color: '#667eea',
          background: '#ffffff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s'
        }}
      >
        {showDetail ? 'Hide Details' : 'Show More'}
      </button>

      {showDetail && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          color: '#ffffff'
        }}>
          <p style={{ fontSize: '16px', lineHeight: '1.5' }}>
            Jordan holds multiple state records and dreams of competing in the Olympics. 
            When not training, Jordan enjoys coaching young athletes in the community.
          </p>
        </div>
      )}
    </div>
  );
}

export default Profile;