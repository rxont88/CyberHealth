import React, { useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
interface Step {
  id: string;
  text: string;
  details: string;
}
const steps: Step[] = [
{
  id: '1',
  text: 'Смените пароль немедленно',
  details:
  'Настройки → Безопасность → Изменить пароль. Используйте максимально сложный пароль (12+ символов, буквы, цифры, спецсимволы)'
},
{
  id: '2',
  text: 'Завершите все активные сессии',
  details:
  'Настройки → Безопасность → История входов → Завершить все сеансы. Это разлогинит мошенников'
},
{
  id: '3',
  text: 'Включите двухфакторную аутентификацию',
  details:
  'Настройки → Безопасность → Двухфакторная аутентификация. Используйте приложение-аутентификатор (не СМС!)'
},
{
  id: '4',
  text: 'Проверьте историю действий',
  details:
  'Просмотрите все действия в аккаунте за последние дни. Если мошенники подали заявки на кредиты или услуги - немедленно отзовите их'
},
{
  id: '5',
  text: 'Установите запрет на кредиты',
  details:
  'В разделе "Мои финансы" установите самозапрет на выдачу кредитов через Госуслуги, чтобы предотвратить мошенничество'
},
{
  id: '6',
  text: 'Обратитесь в поддержку',
  details:
  'Если обнаружили подозрительные действия или оформленные кредиты - немедленно обратитесь в службу поддержки Госуслуг и в банки'
}];

export function GosuslugiHacked() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const toggleStep = (id: string) => {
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
  const progress = completed.size / steps.length * 100;
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-12">
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg flex items-start gap-4 mb-8">
        <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={32} />
        <div>
          <h2 className="font-bold text-red-900 text-xl mb-2">
            Критическая угроза!
          </h2>
          <p className="text-red-800">
            Взлом Госуслуг может привести к оформлению кредитов и микрозаймов на
            ваше имя. Действуйте немедленно!
          </p>
        </div>
      </div>

      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Взломали Госуслуги: Восстановление доступа
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Выполните все шаги по порядку, чтобы вернуть контроль над аккаунтом и
        предотвратить финансовый ущерб.
      </p>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Прогресс</span>
          <span className="text-sm font-medium text-slate-700">
            {completed.size} из {steps.length}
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

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = completed.has(step.id);
          return (
            <button
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`w-full text-left p-5 rounded-lg border-2 transition-all ${isCompleted ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
              
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                  
                  {isCompleted && <Check size={18} className="text-white" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Шаг {index + 1}
                    </span>
                  </div>
                  <p
                    className={`font-semibold mb-2 ${isCompleted ? 'text-emerald-900 line-through' : 'text-slate-900'}`}>
                    
                    {step.text}
                  </p>
                  <p
                    className={`text-sm ${isCompleted ? 'text-emerald-800' : 'text-slate-600'}`}>
                    
                    {step.details}
                  </p>
                </div>
              </div>
            </button>);

        })}
      </div>

      {/* Completion Message */}
      {completed.size === steps.length &&
      <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-500 rounded-lg">
          <h3 className="text-xl font-bold text-emerald-900 mb-2">
            🎉 Доступ восстановлен!
          </h3>
          <p className="text-emerald-800 mb-4">
            Вы выполнили все необходимые действия. Ваш аккаунт Госуслуг теперь
            защищён от повторного взлома.
          </p>
          <p className="text-sm text-emerald-700">
            Рекомендуем также пройти{' '}
            <a
            href="/gosuslugi-checklist"
            className="underline font-semibold hover:text-emerald-900">
            
              полный чек-лист безопасности Госуслуг
            </a>
            , чтобы максимально защитить свой аккаунт.
          </p>
        </div>
      }
    </div>);

}