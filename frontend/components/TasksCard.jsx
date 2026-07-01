import useSWR from 'swr';
import { useState } from 'react';
const fetcher = url => fetch(url).then(r => r.json());

export default function TasksCard() {
  const { data, mutate } = useSWR('/api/tasks', fetcher);
  const [title, setTitle] = useState('');

  async function create() {
    await fetch('/api/tasks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title })});
    setTitle('');
    mutate();
  }

  return (
    <div style={{ background: '#fff', padding: 12, borderRadius: 8 }}>
      <h4>Tasks</h4>
      <div>
        {data?.map(t => <div key={t.id} style={{ padding: 6, borderBottom: '1px solid #f0f0f0' }}>{t.title}</div>) || 'No tasks yet'}
      </div>
      <div style={{ marginTop: 8 }}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New task" />
        <button onClick={create} style={{ marginLeft: 8 }}>Add</button>
      </div>
    </div>
  );
}
