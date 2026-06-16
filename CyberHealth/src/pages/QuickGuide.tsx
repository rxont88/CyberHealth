import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
interface ChecklistItem {
  id: string;
  text: string;
}
const quickSteps: ChecklistItem[] = [
{
  id: '1',
  text: 'Включите двухфакторную аутентификацию (2FA) на почте, соцсетях и банковских приложениях'
},
{
  id: '2',
  text: 'Установите менеджер паролей (Bitwarden, 1Password) и смените все слабые пароли'
},
{
  id: '3',
  text: 'Проверьте активные сессии во всех важных аккаунтах и завершите подозрительные'
},
{
  id: '4',
  text: 'Настройте уведомления о входах с новых устройств'
},
{
  id: '5',
  text: 'Установите лимиты на переводы в банковском приложении'
},
{
  id: '6',
  text: 'Проверьте настройки приватности в соцсетях - скройте личную информацию'
},
{
  id: '7',
  text: 'Удалите подозрительные расширения браузера'
},
{
  id: '8',
  text: 'Установите антивирус и проведите полное сканирование'
}];

export function QuickGuide() {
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
  const progress = completed.size / quickSteps.length * 100;
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Инструкция за 5 минут
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Выполните эти 8 шагов прямо сейчас, чтобы значительно повысить свою
        цифровую безопасность. Это займёт всего несколько минут, но защитит вас
        от большинства угроз.
      </p>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Прогресс</span>
          <span className="text-sm font-medium text-slate-700">
            {completed.size} из {quickSteps.length}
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

      {/* Checklist */}
      <div className="space-y-3">
        {quickSteps.map((item, index) => {
          const isCompleted = completed.has(item.id);
          return (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${isCompleted ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
              
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                  
                  {isCompleted && <Check size={16} className="text-white" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-slate-500">
                      Шаг {index + 1}
                    </span>
                  </div>
                  <p
                    className={`text-sm ${isCompleted ? 'text-emerald-900 line-through' : 'text-slate-700'}`}>
                    
                    {item.text}
                  </p>
                </div>
              </div>
            </button>);

        })}
      </div>

      {/* Completion Message */}
      {completed.size === quickSteps.length &&
      <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-500 rounded-lg">
          <h3 className="text-xl font-bold text-emerald-900 mb-2">
            🎉 Отличная работа!
          </h3>
          <p className="text-emerald-800">
            Вы выполнили все базовые шаги защиты. Теперь ваши аккаунты и данные
            гораздо лучше защищены от мошенников. Продолжайте следовать
            рекомендациям из других разделов для максимальной безопасности.
          </p>
        </div>
      }

      {/* Additional Tips */}
      <div className="mt-12 p-6 bg-emerald-50 border border-emerald-200 rounded-lg">
        <h3 className="text-lg font-bold text-emerald-900 mb-3">Что дальше?</h3>
        <ul className="space-y-2 text-emerald-800 text-sm">
          <li>
            • Изучите чек-листы для конкретных сервисов:{' '}
            <Link
              to="/telegram-checklist"
              className="underline font-medium hover:text-emerald-900">
              
              Telegram
            </Link>
            ,{' '}
            <Link
              to="/vk-checklist"
              className="underline font-medium hover:text-emerald-900">
              
              ВКонтакте
            </Link>
            ,{' '}
            <Link
              to="/mail-checklist"
              className="underline font-medium hover:text-emerald-900">
              
              почта Mail
            </Link>
            ,{' '}
            <Link
              to="/ok-checklist"
              className="underline font-medium hover:text-emerald-900">
              
              Одноклассники
            </Link>
          </li>
          <li>
            •{' '}
            <Link
              to="/phishing"
              className="underline font-medium hover:text-emerald-900">
              
              Прочитайте о способах мошенничества
            </Link>
            , чтобы распознавать их
          </li>
          <li>
            • Регулярно{' '}
            <Link
              to="/session-theft"
              className="underline font-medium hover:text-emerald-900">
              
              проверяйте активные сессии
            </Link>{' '}
            и{' '}
            <Link
              to="/passwords"
              className="underline font-medium hover:text-emerald-900">
              
              обновляйте пароли
            </Link>
          </li>
          <li>• Делитесь этой информацией с близкими - защитите их тоже</li>
        </ul>
      </div>
    </div>);

}