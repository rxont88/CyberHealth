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
  text: 'Экстренное выбивание',
  details:
  'В меню слева выберите «Настройки» → «Безопасность и VK ID» → «История посещений» → «Сменить пароль». Введите старый и новый пароли, передвиньте вправо ползунок «Выйти на других устройствах» и нажмите «Сохранить»'
},
{
  id: 'm2',
  text: 'Восстановление доступа',
  details:
  'Если пароль изменен, на экране входа нажмите «Не получается войти?». Запросите код на телефон или почту, введите его и задайте новый пароль. Если не выходит - нажмите на ссылку вызова Службы поддержки ОК'
},
{
  id: 'm3',
  text: 'Жесткая смена пароля',
  details:
  'Если старый пароль утерян: Настройки → Безопасность и VK ID → Пароль → Нажмите «Забыли пароль?», подтвердите отправку кода на номер, введите его и установите новый пароль, активировав ползунок «Выйти на всех устройствах»'
},
{
  id: 'm4',
  text: 'Контратака',
  details:
  'Зайдите в раздел сообщений, удалите фишинговые ссылки и разошлите друзьям опровержения. Обновите статус на главной странице'
}];

const desktopSteps: Step[] = [
{
  id: 'd1',
  text: 'Экстренное выбивание',
  details:
  'Нажмите на фото профиля (справа вверху) → «Изменить настройки» → «Безопасность и VK ID» → «История посещений». Пролистайте вниз и напротив «Выйти из ОК на других устройствах» нажмите «Выйти». Введите текущий пароль и подтвердите выход'
},
{
  id: 'd2',
  text: 'Восстановление доступа',
  details:
  'На странице входа нажмите «Не получается войти?» → выберите восстановление по номеру/почте. Введите код и смените пароль. Важно: Если профиль удален хакерами, у вас есть 183 дня, чтобы восстановить его по этой же схеме. Если привязан VK ID - войдите через быструю кнопку. Если нет доступа к телефону - нажмите «Обратитесь в Службу поддержки»'
},
{
  id: 'd3',
  text: 'Жесткая смена пароля',
  details:
  'Если зашли, но старый пароль изменен хакерами: Фото профиля → Изменить настройки → Безопасность и VK ID → Пароль → Нажмите «Не помните старый пароль». Получите код по SMS, введите его, укажите новый пароль и сдвиньте ползунок «Выйти на всех устройствах» вправо (чтобы стал оранжевым). Нажмите «Сохранить»'
},
{
  id: 'd4',
  text: 'Контратака',
  details:
  'Удалите со стены рекламные посты мошенников и опубликуйте статус: «Внимание, страница была взломана, ничего не нажимайте в сообщениях от меня!»'
}];

export function OKHacked() {
  const [selectedDevice, setSelectedDevice] = useState<
    'mobile' | 'desktop' | null>(
    null);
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
  const currentSteps = selectedDevice === 'mobile' ? mobileSteps : desktopSteps;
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
            Хакеры рассылают от вашего имени ссылки на фальшивые госопросы и
            выплаты.
          </p>
        </div>
      </div>

      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Угнали Одноклассники: Восстановление доступа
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
                <div className="bg-orange-500 w-14 h-14 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Smartphone className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  Мобильное приложение
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Восстановление через мобильную версию
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Время на исполнение: 120 секунд
              </p>
            </button>

            <button
            onClick={() => setSelectedDevice('desktop')}
            className="p-6 bg-white border-2 border-slate-200 rounded-xl hover:border-emerald-500 hover:shadow-lg transition-all group text-left">
            
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-orange-600 w-14 h-14 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Monitor className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  Полная версия сайта
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Восстановление через компьютер
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Время на исполнение: 120 секунд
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
            'Мобильное приложение / Моб. версия' :
            'Полная версия сайта (С компьютера)'}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Время на исполнение: 120 секунд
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
              <p className="text-emerald-800 mb-4">
                Вы выполнили все необходимые действия. Ваш аккаунт в
                Одноклассниках теперь защищён от повторного взлома.
              </p>
              <p className="text-sm text-emerald-700">
                Рекомендуем также пройти{' '}
                <a
              href="/ok-checklist"
              className="underline font-semibold hover:text-emerald-900">
              
                  полный чек-лист безопасности Одноклассников
                </a>
                , чтобы максимально защитить свой аккаунт.
              </p>
            </div>
        }
        </div>
      }
    </div>);

}