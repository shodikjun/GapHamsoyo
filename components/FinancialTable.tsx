
import React from 'react';
import { TableRow, Person } from '../types';
import { Plus } from 'lucide-react';

interface FinancialTableProps {
  person: Person;
  onUpdate: (records: TableRow[]) => void;
  isCapturing?: boolean;
}

const FinancialTable: React.FC<FinancialTableProps> = ({ person, onUpdate, isCapturing }) => {
  const addRow = () => {
    const newRow: TableRow = {
      id: crypto.randomUUID(),
      name: '',
      gap: '',
      dasturxon: '',
      kassa: ''
    };
    onUpdate([...person.records, newRow]);
  };

  const handleCellChange = (id: string, field: keyof TableRow, value: string) => {
    const updated = person.records.map(r => 
      r.id === id ? { ...r, [field]: value } : r
    );
    onUpdate(updated);
  };

  const calculateTotal = (field: keyof Omit<TableRow, 'id' | 'name'>) => {
    return person.records.reduce((sum, row) => {
      const val = parseFloat(row[field]) || 0;
      return sum + val;
    }, 0);
  };

  return (
    <div className="w-full">
      <table className="w-full border-collapse border border-gray-100 table-fixed">
        <thead>
          <tr className="bg-[#2b65e2] text-white">
            <th className="border border-[#2b65e2] py-3 w-[10%] text-center font-bold text-[10px] uppercase">№</th>
            <th className="border border-[#2b65e2] py-3 px-3 text-left font-bold w-[40%] text-[10px] uppercase">Janobi oliy</th>
            <th className="border border-[#2b65e2] py-3 text-center w-[16%] text-[10px] uppercase">Pul</th>
            <th className="border border-[#2b65e2] py-3 text-center w-[16%] text-[10px] uppercase">Dast</th>
            <th className="border border-[#2b65e2] py-3 text-center w-[18%] text-[10px] uppercase">Fond</th>
          </tr>
        </thead>
        <tbody>
          {person.records.map((row, index) => (
            <tr key={row.id} className={index % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}>
              <td className="border border-gray-100 text-center font-medium text-gray-400 py-2.5 text-[11px]">
                {index + 1}
              </td>
              <td className="border border-gray-100 p-0 relative h-[38px]">
                {isCapturing ? (
                  <div className="px-3 py-2 text-gray-800 font-semibold text-[12px] truncate">
                    {row.name || ''}
                  </div>
                ) : (
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => handleCellChange(row.id, 'name', e.target.value)}
                    className="w-full h-full px-3 py-2 outline-none bg-transparent text-gray-800 font-semibold text-[12px] placeholder-gray-200"
                    placeholder="..."
                  />
                )}
              </td>
              <td className="border border-gray-100 p-0 h-[38px]">
                {isCapturing ? (
                  <div className="text-center py-2 text-gray-800 font-bold text-[12px]">
                    {row.gap || ''}
                  </div>
                ) : (
                  <input
                    type="text"
                    inputMode="numeric"
                    value={row.gap}
                    onChange={(e) => handleCellChange(row.id, 'gap', e.target.value)}
                    className="w-full h-full py-2 text-center outline-none bg-transparent text-gray-800 font-bold text-[12px]"
                  />
                )}
              </td>
              <td className="border border-gray-100 p-0 h-[38px]">
                {isCapturing ? (
                  <div className="text-center py-2 text-gray-800 font-bold text-[12px]">
                    {row.dasturxon || ''}
                  </div>
                ) : (
                  <input
                    type="text"
                    inputMode="numeric"
                    value={row.dasturxon}
                    onChange={(e) => handleCellChange(row.id, 'dasturxon', e.target.value)}
                    className="w-full h-full py-2 text-center outline-none bg-transparent text-gray-800 font-bold text-[12px]"
                  />
                )}
              </td>
              <td className="border border-gray-100 p-0 h-[38px]">
                {isCapturing ? (
                  <div className="text-center py-2 text-gray-800 font-bold text-[12px]">
                    {row.kassa || ''}
                  </div>
                ) : (
                  <input
                    type="text"
                    inputMode="numeric"
                    value={row.kassa}
                    onChange={(e) => handleCellChange(row.id, 'kassa', e.target.value)}
                    className="w-full h-full py-2 text-center outline-none bg-transparent text-gray-800 font-bold text-[12px]"
                  />
                )}
              </td>
            </tr>
          ))}
          
          {person.records.length > 0 && (
            <tr className="bg-[#fdfdfd] font-bold">
              <td colSpan={2} className="border border-gray-100 text-right py-3.5 px-4 text-[11px] uppercase text-gray-500 tracking-wider">
                итого:
              </td>
              <td className="border border-gray-100 text-center py-3.5 text-[#d32f2f] text-[15px] font-black">
                {calculateTotal('gap') || 0}
              </td>
              <td className="border border-gray-100 text-center py-3.5 text-[#d32f2f] text-[15px] font-black">
                {calculateTotal('dasturxon') || 0}
              </td>
              <td className="border border-gray-100 text-center py-3.5 text-[#d32f2f] text-[15px] font-black">
                {calculateTotal('kassa') || 0}
              </td>
            </tr>
          )}

          <tr className="no-screenshot">
            <td colSpan={5} className="p-0 border-t border-gray-100">
              <button
                type="button"
                onClick={addRow}
                className="w-full py-4 flex items-center justify-center gap-2 text-blue-600 hover:bg-blue-50 transition-colors text-[11px] font-bold uppercase tracking-widest"
              >
                <Plus size={16} /> Добавить строку
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default FinancialTable;
