import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { storage } from '../utils/storage';

function SharedNotes({ currentUser }) {
  const [notes, setNotes] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [error, setError] = useState('');

  // Load notes saat komponen mount atau currentUser berubah
  useEffect(() => {
    setNotes(storage.getNotes());
  }, []);

  const resetForm = () => {
    setNoteTitle('');
    setNoteContent('');
    setEditingId(null);
    setIsCreating(false);
    setError('');
  };

  const handleSaveNote = () => {
    if (!noteTitle.trim()) {
      setError('Title tidak boleh kosong');
      return;
    }
    if (!noteContent.trim()) {
      setError('Content tidak boleh kosong');
      return;
    }

    if (!currentUser) {
      setError('User tidak terdeteksi. Silakan login ulang.');
      return;
    }

    let updatedNotes;

    if (editingId) {
      // Edit existing note
      updatedNotes = notes.map(note =>
        note.id === editingId
          ? { ...note, title: noteTitle.trim(), content: noteContent.trim() }
          : note
      );
    } else {
      // Create new note
      const newNote = {
        id: Date.now(),
        title: noteTitle.trim(),
        content: noteContent.trim(),
        author: currentUser?.name || currentUser?.email || 'Anonymous',
        date: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        })
      };
      updatedNotes = [...notes, newNote];
    }

    setNotes(updatedNotes);
    storage.saveNotes(updatedNotes);
    resetForm();
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setIsCreating(true);
    setError('');
    // Scroll ke form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Yakin ingin menghapus note ini?')) {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      storage.saveNotes(updatedNotes);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-800">Shared Notes</h2>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all shadow-md"
        >
          <Plus size={20} />
          {isCreating ? 'Batal' : 'New Note'}
        </button>
      </div>

      {/* Form Create / Edit */}
      {isCreating && (
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            {editingId ? 'Edit Note' : 'Buat Note Baru'}
          </h3>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Judul</label>
              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                placeholder="Contoh: Untuk kamu yang selalu ada di hatiku ♡"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Isi Note</label>
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition h-48 resize-none"
                placeholder="Tuliskan apa yang ingin kamu bagikan..."
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleSaveNote}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all font-medium"
              >
                <Save size={18} />
                {editingId ? 'Update' : 'Simpan'} Note
              </button>
              <button
                onClick={resetForm}
                className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-medium"
              >
                <X size={18} />
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Daftar Notes */}
      <div className="grid md:grid-cols-2 gap-6">
        {notes.length === 0 ? (
          <div className="col-span-2 text-center py-20 text-gray-500">
            <p className="text-xl">Belum ada note.</p>
            <p className="mt-2">Yuk buat note pertama untuk pasanganmu ♡</p>
          </div>
        ) : (
          notes.map(note => (
            <div
              key={note.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 pr-8">{note.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Oleh <span className="font-medium">{note.author}</span> • {note.date}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(note)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    title="Hapus"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {note.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SharedNotes;