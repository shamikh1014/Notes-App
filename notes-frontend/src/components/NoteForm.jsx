import React, { useState, useEffect } from 'react';

export default function NoteForm({ onSubmit, initial = { title: '', description: '' } }) {
  const [form, setForm] = useState(initial);

  // update form when switching from add → edit
  useEffect(() => {
    setForm(initial);
  }, [initial]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
        setForm({ title: '', description: '' }); // reset after add
      }}
    >
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <button type="submit">Save</button>
    </form>
  );
}
