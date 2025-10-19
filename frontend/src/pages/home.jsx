import { useEffect, useState } from 'react';
import { fetchTestAPI } from './services/api';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTestAPI().then(data => setMessage(data.message));
  }, []);

  return (
    <div>
      <h1>Message from backend: {message}</h1>
    </div>
  );
}

export default App;
