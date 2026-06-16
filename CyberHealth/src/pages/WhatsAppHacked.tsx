import React, { useState } from 'react';
import { AlertTriangle, Check, Smartphone, Monitor } from 'lucide-react';
interface Step {
  id: string;
  text: string;
  details: string;
}
const mobileSteps: Step[] = [
{
  id: 'm1',
  text: 'Повторная авторизация',
  details:
  'Откройте WhatsApp на телефоне → «Войти снова» → «Продолжить». Введите свой номер и введите 6-значный код из SMS. Это автоматически выбьет взломщиков отовсюду. Особый случай: Если затребован ПИН-код, который вы не ставили (его поставил хакер), доступ к чатам он уже потерял, но вам придется подождать 7 дней для полного входа'
},
{
  id: 'm2',
  text: 'Блокировка входа',
  details:
  'Настройки → Аккаунт → Двухшаговая проверка → Нажмите «Включить» и создайте свой личный 6-значный ПИН-код'
},
{
  id: 'm3',
  text: 'Информационная контратака',
  details:
  'Мошенники в WhatsApp бьют по пожилым родственникам. Срочно позвоните близким или напишите в SMS: «Меня взломали, денег не прошу!»'
}];

const webSteps: Step[] = [
{
  id: 'w1',
  text: 'Сброс чужих сессий',
  details:
  'Если вы зашли в WhatsApp на телефоне, но видите чужую активность на ПК: Настройки (в iOS - шестеренка внизу, в Android - три точки вверху) → «Связанные устройства». Поочередно нажимайте на незнакомые устройства и выбирайте «Выйти»'
},
{
  id: 'w2',
  text: 'Защита',
  details:
  'На телефоне немедленно перейдите в Настройки → Аккаунт → Двухшаговая проверка и включите её, задав ПИН-код'
}];

export function WhatsAppHacked() {
  const [selectedDevice, setSelectedDevice] = useState<'mobile' | 'web' | null>(
    null
  );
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
  const currentSteps = selectedDevice === 'mobile' ? mobileSteps : webSteps;
  const progress = selectedDevice ?
  completed.size / currentSteps.length * 100 :
  0;
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-12">
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg flex items-start gap-4 mb-8">
        <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={32} />
        <div>
          <h2 className="font-bold text-red-900 text-xl mb-2">
            Действуйте быстро!
          </h2>
          <p className="text-red-800">
            Не пишите сразу в поддержку с требованием заблокировать аккаунт -
            потеряете переписку навсегда.
          </p>
        </div>
      </div>

      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Угнали WhatsApp: Восстановление доступа
      </h1>

      {!selectedDevice ?
      <div>
          <p className="text-lg text-slate-600 mb-8">
            Выберите устройство, с которого вы будете восстанавливать доступ:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <button
            onClick={() => setSelectedDevice('mobile')}
            className="p-6 bg-white border-2 border-slate-200 rounded-xl hover:border-emerald-500 hover:shadow-lg transition-all group text-left">
            
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-green-500 w-14 h-14 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Smartphone className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  Мобильное приложение
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Основной способ восстановления через телефон
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Время на исполнение: 90 секунд
              </p>
            </button>

            <button
            onClick={() => setSelectedDevice('web')}
            className="p-6 bg-white border-2 border-slate-200 rounded-xl hover:border-emerald-500 hover:shadow-lg transition-all group text-left">
            
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-green-600 w-14 h-14 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Monitor className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  WhatsApp Web
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Если видите чужую активность на компьютере
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Время на исполнение: 90 секунд
              </p>
            </button>
          </div>
        </div> :

      <div>
          <button
          onClick={() => {
            setSelectedDevice(null);
            setCompleted(new Set());
          }}
          className="mb-6 text-sm text-slate-600 hover:text-slate-900 transition-colors">
          
            ← Вернуться к выбору устройства
          </button>

          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 mb-6">
            <p className="text-sm font-semibold text-slate-900">
              {selectedDevice === 'mobile' ?
            'Мобильное приложение (основной способ)' :
            'Веб-версия / WhatsApp Web'}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Время на исполнение: 90 секунд
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">
                Прогресс
              </span>
              <span className="text-sm font-medium text-slate-700">
                {completed.size} из {currentSteps.length}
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
            {currentSteps.map((step, index) => {
            const isCompleted = completed.has(step.id);
            return (
              <button
                key={step.id}
                onClick={() => toggleStep(step.id)}
                className={`w-full text-left p-5 rounded-lg border-2 transition-all ${isCompleted ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                
                  <div className="flex items-start gap-4">
                    <div
                    className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                    
                      {isCompleted &&
                    <Check size={18} className="text-white" />
                    }
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-slate-500">
                          Действие {index + 1}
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
          {completed.size === currentSteps.length &&
        <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-500 rounded-lg">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">
                🎉 Доступ восстановлен!
              </h3>
              <p className="text-emerald-800">
                Вы выполнили все необходимые действия. Ваш аккаунт WhatsApp
                теперь защищён от повторного взлома.
              </p>
            </div>
        }
        </div>
      }
    </div>);

}