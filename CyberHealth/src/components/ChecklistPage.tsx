import React, { useState } from 'react';
import { Check } from 'lucide-react';
interface ChecklistItem {
  id: string;
  text: string;
  category?: string;
}
interface ChecklistPageProps {
  title: string;
  description: string;
  items: ChecklistItem[];
  currentPath: string;
  footer?: React.ReactNode;
}
export function ChecklistPage({
  title,
  description,
  items,
  footer
}: ChecklistPageProps) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const toggleItem = (id: string) => {
    setCompleted((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };
  const progress = completed.size / items.length * 100;
  const groupedItems = items.reduce(
    (acc, item) => {
      const category = item.category || 'Основное';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    },
    {} as Record<string, ChecklistItem[]>
  );
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        {title}
      </h1>
      <p className="text-lg text-slate-600 mb-8">{description}</p>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Прогресс</span>
          <span className="text-sm font-medium text-slate-700">
            {completed.size} из {items.length}
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3">
          <div
            className="bg-emerald-500 h-3 rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`
            }} />
          
        </div>
      </div>

      {/* Checklist by Category */}
      <div className="space-y-8">
        {Object.entries(groupedItems).map(([category, categoryItems]) =>
        <div key={category}>
            {Object.keys(groupedItems).length > 1 &&
          <h2 className="text-xl font-bold text-slate-900 mb-4">
                {category}
              </h2>
          }
            <div className="space-y-3">
              {categoryItems.map((item) => {
              const isCompleted = completed.has(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${isCompleted ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                  
                    <div className="flex items-start gap-3">
                      <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                      
                        {isCompleted &&
                      <Check size={16} className="text-white" />
                      }
                      </div>
                      <p
                      className={`flex-1 text-sm ${isCompleted ? 'text-emerald-900 line-through' : 'text-slate-700'}`}>
                      
                        {item.text}
                      </p>
                    </div>
                  </button>);

            })}
            </div>
          </div>
        )}
      </div>

      {/* Completion Message */}
      {completed.size === items.length &&
      <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-500 rounded-lg">
          <h3 className="text-xl font-bold text-emerald-900 mb-2">
            🎉 Отлично!
          </h3>
          <p className="text-emerald-800">
            Вы выполнили все рекомендации. Ваш аккаунт теперь гораздо лучше
            защищён от взлома и мошенничества.
          </p>
        </div>
      }

      {/* Footer (shown only after all items are completed) */}
      {completed.size === items.length && footer}
    </div>);

}