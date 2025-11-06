import React from 'react';
import { useSharedData } from '../hooks/useSharedData';
import { formatDate } from '../utils/dateUtils';
import TrashIcon from './icons/TrashIcon';

const MemoryLane: React.FC = () => {
  const { data, deleteMemory } = useSharedData();

  const handleDelete = (memoryId: string, memoryTitle: string) => {
    if (window.confirm(`"${memoryTitle}" anısını silmek istediğine emin misin?`)) {
        deleteMemory(memoryId);
    }
  }

  if (data.memories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 py-10">
        <span className="text-4xl mb-2">📸</span>
        <p>Henüz hiç anı eklenmemiş.</p>
        <p>İlk anınızı ekleyerek başlayın!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
      {data.memories.map((memory) => (
        <div key={memory.id} className="bg-white/5 p-4 rounded-xl shadow-sm hover:bg-white/10 transition-colors relative group">
          <img src={memory.photoBase64} alt={memory.title} className="w-full h-40 object-cover rounded-lg mb-3" />
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-gray-200">{memory.title}</h4>
              <p className="text-sm text-gray-400">{memory.description}</p>
              <p className="text-xs text-gray-500 mt-1">{formatDate(memory.date)}</p>
            </div>
            <span className="text-3xl">{memory.emoji}</span>
          </div>
           <button 
              onClick={() => handleDelete(memory.id, memory.title)}
              className="absolute top-2 right-2 p-1.5 bg-red-800/50 rounded-full text-red-300 opacity-0 group-hover:opacity-100 hover:bg-red-800/80 transition-opacity"
              aria-label="Anıyı sil"
          >
              <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default MemoryLane;