import { Chapter, Title } from '@dna-platform/public';
import { CodeBox } from '../../../.manual/33-the-code-box~code.tsx';
import { Version } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';

export const chapter = () => (
    <Chapter>
        <Version />
        <Title>[[ InternalToolPage Component v3 ]]</Title>
        <CodeBox
            language="typescript"
        >
            {`${''}
import React, { useEffect } from 'react';
import { useAuth } from '../services/auth';

// Import your original App.tsx components and logic here
// This is where you'll move your existing code

const InternalToolPage: React.FC = () => {
  const { user, logout } = useAuth();
  
  // Add meta tags to prevent indexing
  useEffect(() => {
    // Create and append meta robots tag
    const robotsMetaTag = document.createElement('meta');
    robotsMetaTag.name = 'robots';
    robotsMetaTag.content = 'noindex, nofollow';
    document.head.appendChild(robotsMetaTag);
    
    // Update document title
    document.title = 'Internal Maps Tool';
    
    // Clean up on component unmount
    return () => {
      document.head.removeChild(robotsMetaTag);
    };
  }, []);

  return (
    <div className="internal-tool">
      <header className="internal-header">
        <div className="header-container">
          <h1>Internal Maps Tool</h1>
          <div className="user-info">
            {user?.picture && <img src={user.picture} alt={user.name} className="user-avatar" />}
            <span>{user?.name}</span>
            <button onClick={logout} className="logout-button">Logout</button>
          </div>
        </div>
      </header>

      <div className="tool-container">
        <div className="tool-sidebar">
          {/* Your tool's navigation or controls */}
          <h2>Maps</h2>
          <ul>
            <li><button>Map View 1</button></li>
            <li><button>Map View 2</button></li>
            <li><button>Map View 3</button></li>
          </ul>
        </div>

        <main className="tool-content">
          {/* Your original App.tsx main content goes here */}
          <div className="maps-container">
            <h2>Map Display</h2>
            <p>This is where your map component would be displayed.</p>
            
            {/* IMPORTANT: Place your existing App.tsx content here */}
            {/* For example: <YourOriginalMapComponent /> */}
          </div>
        </main>
      </div>

      <footer className="internal-footer">
        <p>Internal tool - Not for public use</p>
        <p>For questions or support, contact your administrator</p>
      </footer>
    </div>
  );
};

export default InternalToolPage;
`}
        </CodeBox>
    </Chapter>
);
