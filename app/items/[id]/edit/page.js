'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EditItemPage({ params }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/items/${params.id}`)
      .then(res => res.json())
      .then(item => {
        setName(item.name);
        setDescription(item.description);
      });
  }, [params.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`/api/items/${params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });
    if (res.ok) {
      router.push('/items');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Edit Item</h2>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="border p-2 mr-2" />
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" className="border p-2 mr-2" />
        <button type="submit" className="bg-green-500 text-white p-2">Update</button>
      </form>
    </div>
  );
}
