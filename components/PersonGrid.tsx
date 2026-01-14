
import React from 'react';
import { Person } from '../types';

interface PersonGridProps {
  people: Person[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const PersonGrid: React.FC<PersonGridProps> = ({ people, selectedId, onSelect }) => {
  return (
    <div className="grid grid-cols-3 gap-2 p-2">
      {people.map((person) => (
        <button
          key={person.id}
          onClick={() => onSelect(person.id)}
          className={`
            py-2 px-3 text-sm font-medium rounded-lg border transition-all duration-200
            ${selectedId === person.id 
              ? 'bg-blue-500 text-white border-blue-500 shadow-md transform scale-105' 
              : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
            }
          `}
        >
          {person.name}
        </button>
      ))}
    </div>
  );
};

export default PersonGrid;
