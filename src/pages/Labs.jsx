import React from 'react';
import { Link } from 'react-router-dom';

const Category = ({ title, labs }) => (
  <section className="mb-8">
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-lg font-semibold">{title}</h3>
      <Link to="/labs/new" className="text-sm text-primary-600 hover:underline">Create new lab</Link>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {labs.length === 0 ? (
        <div className="text-sm text-gray-500">No labs yet.</div>
      ) : labs.map((lab) => (
        <article key={lab.id} className="bg-white border rounded-md p-4 shadow-sm">
          <h4 className="font-medium text-sm mb-1">{lab.title}</h4>
          <p className="text-sm text-gray-600">{lab.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default function Labs() {
  // نمونه داده موقت تا UI درست دیده شود؛ بعداً به API/Firestore وصل کن
  const demo = [
    { id: '1', category: 'Gravity', title: 'test', description: 'test firebase react app' },
    { id: '2', category: 'Electricity', title: 'test', description: 'Calculate voltage in a circuit' },
    { id: '3', category: 'Electricity', title: 'test', description: 'test' },
  ];

  // گروه‌بندی ساده بر اساس category
  const groups = demo.reduce((acc, lab) => {
    acc[lab.category] = acc[lab.category] || [];
    acc[lab.category].push(lab);
    return acc;
  }, {});

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Labs</h1>
          <Link to="/labs/new" className="text-sm px-3 py-2 bg-primary-500 text-white rounded">Create new lab</Link>
        </div>
      </header>
<div className="bg-red-500 text-white p-3">TAILWIND TEST</div>
      <div className="space-y-6">
        {Object.keys(groups).map((cat) => (
          <Category key={cat} title={cat} labs={groups[cat]} />
        ))}
      </div>
    </div>
  );
}