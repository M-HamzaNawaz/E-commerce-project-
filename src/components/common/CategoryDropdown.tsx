import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { categories } from '../../data/Categogies';

interface CategoryDropdownProps {
  selected: string;
  onChange: (category: string) => void;
}

export const CategoryDropdown: React.FC<CategoryDropdownProps> = ({
  selected,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        {selected}
        <ChevronDown size={16} />
      </button>
      {isOpen && (
        <div className="absolute top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-48">
          <button
            onClick={() => {
              onChange('All');
              setIsOpen(false);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onChange(cat);
                setIsOpen(false);
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
