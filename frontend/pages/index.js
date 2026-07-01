import useSWR from 'swr';
import ChatWidget from '../components/ChatWidget';
import TasksCard from '../components/TasksCard';
import VaultDemo from '../components/VaultDemo';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function Home() {
  const { data } = useSWR('/api/dashboard', fetcher, { refreshInterval: 5000 });

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <header>
        <h1>LifeOS — Demo Dashboard</h1>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <section>
          <h2>Today's Schedule</h2>
          <div style={{ background: '#fff', padding: 12, borderRadius: 8 }}>
            {data?.schedule?.map((e) => (
              <div key={e.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                <strong>{e.title}</strong><div>{new Date(e.start_at).toLocaleString()}</div>
              </div>
            )) || <div>Loading...</div>}
          </div>

          <h2 style={{ marginTop: 20 }}>Tasks</h2>
          <TasksCard />
        </section>

        <aside>
          <ChatWidget />
          <div style={{ height: 20 }} />
          <VaultDemo />
        </aside>
      </main>
    </div>
  );
}
