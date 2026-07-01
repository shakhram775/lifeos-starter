import { useState } from 'react';

export default function ChatWidget() {
  const [convId, setConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  async function startConversation() {
    const res = await fetch('/api/conversations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Demo' })});
    const conv = await res.json();
    setConvId(conv.id);
  }

  async function sendMessage() {
    if (!convId) await startConversation();
    const res = await fetch(`/api/conversations/${convId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'user', text })
    });
    const result = await res.json();
    setMessages(prev => [...prev, { role: 'user', text }, { role: 'assistant', text: result.assistant.text }]);
    setText('');
  }

  return (
    <div style={{ background: '#fff', padding: 12, borderRadius: 8 }}>
      <h3>AI Chat (demo)</h3>
      <div style={{ height: 200, overflow: 'auto', border: '1px solid #eee', padding: 8 }}>
        {messages.map((m, i) => <div key={i}><strong>{m.role}:</strong> {m.text}</div>)}
      </div>
      <div style={{ marginTop: 8 }}>
        <input value={text} onChange={e => setText(e.target.value)} style={{ width: '70%' }} />
        <button onClick={sendMessage} style={{ marginLeft: 8 }}>Send</button>
      </div>
    </div>
  );
}
