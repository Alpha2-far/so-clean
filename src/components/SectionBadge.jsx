import React from 'react';

export default function SectionBadge({ text, icon: Icon }) {
  return (
    <div className="inline-flex items-center gap-2 bg-bg-secondary px-4 py-2 rounded-full mb-4">
      {Icon && <Icon className="w-5 h-5 text-highlight" />}
      <span className="font-semibold text-text uppercase tracking-wider text-sm">{text}</span>
    </div>
  );
}
