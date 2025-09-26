import { UserButton, useUser } from '@clerk/clerk-react';

const HomePage = () => {
  const { user } = useUser();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#007bff',
        color: 'white',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2>💬 MyChat</h2>
        <UserButton afterSignOutUrl="/login" />
      </header>

      {/* Chat container */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1rem', overflow: 'auto' }}>
        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
          <div style={{ background: '#f1f0f0', padding: '0.8rem', borderRadius: '10px', marginBottom: '0.5rem', maxWidth: '60%' }}>
            👋 Welcome {user?.firstName || user?.username}!
          </div>
          <div style={{ background: '#007bff', color: 'white', padding: '0.8rem', borderRadius: '10px', marginLeft: 'auto', maxWidth: '60%' }}>
            This is a dummy message.
          </div>
        </div>

        {/* Input box */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            placeholder="Type a message..."
            style={{ flex: 1, padding: '0.8rem', border: '1px solid #ccc', borderRadius: '20px' }}
          />
          <button style={{ padding: '0.8rem 1.5rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '20px' }}>
            Send
          </button>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
