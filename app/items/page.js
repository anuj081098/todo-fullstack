'use client';
import { useEffect, useState } from 'react';

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetch('/api/items').then(res => res.json()).then(setItems);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });
    if (res.ok) {
      const newItem = await res.json();
      setItems([...items, newItem]);
      setName('');
      setDescription('');
    }
  };

  const handleDelete = async (id) => {
    const res = await fetch(`/api/items/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setItems(items.filter(item => item._id !== id));
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Your Items</h2>
      <form onSubmit={handleCreate} className="mb-4">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="border p-2 mr-2" />
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" className="border p-2 mr-2" />
        <button type="submit" className="bg-blue-500 text-white p-2">Add Item</button>
      </form>
      <ul>
        {items.map(item => (
          <li key={item._id} className="mb-2 flex justify-between items-center">
            <span>{item.name}: {item.description}</span>
            <div>
              <a href={`/items/${item._id}/edit`} className="bg-green-500 text-white p-2 mr-2">Edit</a>
              <button onClick={() => handleDelete(item._id)} className="bg-red-500 text-white p-2">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
