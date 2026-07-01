import { useState } from 'react';

export default function VaultDemo() {
  const [secret, setSecret] = useState('');
  const [hint, setHint] = useState('');
  const [pass, setPass] = useState('');
  const [items, setItems] = useState([]);

  async function encryptAndStore() {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey('raw', enc.encode(pass), { name: 'PBKDF2' }, false, ['deriveKey']);
    const key = await window.crypto.subtle.deriveKey({ name: 'PBKDF2', salt: enc.encode('lifeos-demo-salt'), iterations: 100000, hash: 'SHA-256' }, keyMaterial, { name: 'AES-GCM', length: 256 }, true, ['encrypt']);
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(secret));
    const payload = btoa(String.fromCharCode(...new Uint8Array(ciphertext)));
    await fetch('/api/vault/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'password', ciphertext: payload, hint })});
    setSecret(''); setHint('');
    const res = await fetch('/api/vault/items'); const js = await res.json(); setItems(js);
  }

  return (
    <div style={{ background: '#fff', padding: 12, borderRadius: 8 }}>
      <h4>Vault (demo E2EE)</h4>
      <div><input placeholder="Passphrase (demo only)" value={pass} onChange={e=>setPass(e.target.value)} /></div>
      <textarea value={secret} onChange={e=>setSecret(e.target.value)} placeholder="Secret value" />
      <input placeholder="Hint" value={hint} onChange={e=>setHint(e.target.value)} />
      <button onClick={encryptAndStore}>Encrypt & Store</button>
      <div style={{ marginTop: 8 }}>
        <strong>Items:</strong>
        <ul>{items.map(it => <li key={it.id}>{it.type} — {it.hint} — {new Date(it.createdAt).toLocaleString()}</li>)}</ul>
      </div>
    </div>
  );
}
