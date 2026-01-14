
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Person, TableRow } from './types';
import FinancialTable from './components/FinancialTable';
import { Plus, Edit2, Check, X, Camera } from 'lucide-react';
import html2canvas from 'html2canvas';

const DEFAULT_NAMES = [
  "Айюб", "Алишер", "Ахмадали", "Бобур", "Гайрат", "Даврон", 
  "Дилшод", "Дилшод И", "Илмиддин", "Илхом", "Лутфиддин", "Музаффар", 
  "Нухриддин", "Сардор", "Саъдулло", "Фаррух", "Фуркат", "Хожи", "Шухрат"
];

declare global {
  interface Window {
    Telegram?: any;
  }
}

const App: React.FC = () => {
  const tableRef = useRef<HTMLDivElement>(null);
  const [people, setPeople] = useState<Person[]>(() => {
    const saved = localStorage.getItem('gap_data_v2');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(() => {
    const saved = localStorage.getItem('gap_selected_id_v2');
    return saved || null;
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [isAddingPerson, setIsAddingPerson] = useState(false);
  const [newPersonName, setNewPersonName] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);

  const selectedPerson = people.find(p => p.id === selectedPersonId);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor('secondary_bg_color');
      
      if (selectedPersonId && !isEditMode) {
        tg.MainButton.setText("СОЗДАТЬ ОТЧЕТ (PNG)");
        tg.MainButton.show();
        tg.MainButton.onClick(handleShareAsImage);
      } else {
        tg.MainButton.hide();
      }
    }
  }, [selectedPersonId, isEditMode]);

  useEffect(() => {
    localStorage.setItem('gap_data_v2', JSON.stringify(people));
  }, [people]);

  const addPerson = () => {
    if (!newPersonName.trim()) return;
    const initialRecords: TableRow[] = DEFAULT_NAMES.map(name => ({
      id: crypto.randomUUID(),
      name: name,
      gap: '',
      dasturxon: '',
      kassa: ''
    }));
    const newPerson: Person = {
      id: crypto.randomUUID(),
      name: newPersonName.trim(),
      headerLabel: 'Kurs 1$=12900',
      records: initialRecords
    };
    setPeople(prev => [...prev, newPerson]);
    setNewPersonName('');
    setIsAddingPerson(false);
    setSelectedPersonId(newPerson.id);
  };

  const removePerson = useCallback((id: string) => {
    if (window.confirm(`Удалить этот блок?`)) {
      setPeople(prev => prev.filter(p => p.id !== id));
      setSelectedPersonId(prevId => prevId === id ? null : prevId);
    }
  }, []);

  const updateRecords = useCallback((personId: string, records: TableRow[]) => {
    setPeople(prev => prev.map(p => p.id === personId ? { ...p, records } : p));
  }, []);

  const updateHeaderLabel = (personId: string, label: string) => {
    setPeople(prev => prev.map(p => p.id === personId ? { ...p, headerLabel: label } : p));
  };

  const handleShareAsImage = async () => {
    if (!tableRef.current) return;
    setIsCapturing(true);
    
    try {
      await new Promise(r => setTimeout(r, 200));
      const canvas = await html2canvas(tableRef.current, {
        scale: 3, 
        useCORS: true,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          const element = clonedDoc.querySelector('.screenshot-target') as HTMLElement;
          if (element) {
             element.style.padding = '40px 20px';
             element.style.width = '480px';
          }
        }
      });
      
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `gap-${selectedPerson?.name}.png`, { type: 'image/png' });
        if (navigator.share) {
          await navigator.share({ files: [file], title: 'Gap Report' });
        }
      }, 'image/png');
    } catch (err) {
      console.error(err);
    } finally {
      setIsCapturing(false);
    }
  };

  const getSelectedIndex = () => {
    return people.findIndex(p => p.id === selectedPersonId) + 1;
  };

  return (
    <div className="flex flex-col h-full w-full max-w-lg mx-auto bg-[var(--bg-color)] shadow-2xl">
      
      {/* Header - Native Look */}
      <div className="px-4 py-3 bg-[var(--secondary-bg-color)] border-b border-gray-200 flex justify-between items-center z-10">
        <h1 className="text-lg font-bold tracking-tight">Gap Hamsoyo</h1>
        <div className="flex gap-3">
          <button onClick={handleShareAsImage} className="p-2 text-blue-600 active:opacity-50">
            <Camera size={22} />
          </button>
          <button onClick={() => setIsEditMode(!isEditMode)} className={`p-2 rounded-full ${isEditMode ? 'text-blue-600' : 'text-gray-400'}`}>
            <Edit2 size={22} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="scroll-container">
        {/* Horizontal Blocks List */}
        <div className="p-3 overflow-x-auto flex gap-2 no-scrollbar">
          {people.map((person) => (
            <div key={person.id} className="relative flex-shrink-0">
              <button
                onClick={() => !isEditMode && setSelectedPersonId(person.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full border transition-all
                  ${selectedPersonId === person.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
              >
                {person.name}
              </button>
              {isEditMode && (
                <button onClick={() => removePerson(person.id)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5">
                  <X size={10} strokeWidth={3} />
                </button>
              )}
            </div>
          ))}
          <button onClick={() => setIsAddingPerson(true)} className="px-4 py-2 text-xs font-bold rounded-full border border-dashed border-gray-400 text-gray-400 flex items-center gap-1">
            <Plus size={14} />
          </button>
        </div>

        {isAddingPerson && (
          <div className="px-4 py-2 flex gap-2">
            <input autoFocus className="flex-grow p-2 border rounded-lg text-sm" value={newPersonName} onChange={e => setNewPersonName(e.target.value)} placeholder="Новое имя..." />
            <button onClick={addPerson} className="bg-blue-600 text-white px-4 rounded-lg"><Check size={18} /></button>
          </div>
        )}

        {/* Table View */}
        {selectedPerson ? (
          <div className="screenshot-target bg-white m-2 rounded-2xl border border-gray-100 shadow-sm" ref={tableRef}>
            <div className="p-3">
              <div className="flex justify-between items-center mb-6">
                <div className="border-l-4 border-blue-600 pl-3">
                   {isCapturing ? (
                     <span className="text-xs font-bold text-gray-400">{selectedPerson.headerLabel}</span>
                   ) : (
                     <input 
                      className="text-xs font-bold text-gray-400 bg-transparent outline-none w-32"
                      value={selectedPerson.headerLabel}
                      onChange={(e) => updateHeaderLabel(selectedPerson.id, e.target.value)}
                    />
                   )}
                </div>
                <div className="text-sm font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-md">
                  {getSelectedIndex()}-{selectedPerson.name}
                </div>
              </div>
              
              <FinancialTable 
                person={selectedPerson} 
                onUpdate={(records) => updateRecords(selectedPerson.id, records)}
                isCapturing={isCapturing}
              />
              
              {isCapturing && (
                 <div className="mt-10 text-[10px] text-gray-300 text-right italic font-medium">
                   Generated by Gap Management App
                 </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400 opacity-50">
            <p className="text-sm font-medium">Выберите блок сверху</p>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <div className="py-3 text-center bg-[var(--secondary-bg-color)] border-t border-gray-100">
        <span className="text-[10px] font-bold text-gray-300 tracking-widest uppercase">@gapShodik_bot</span>
      </div>
    </div>
  );
};

export default App;
