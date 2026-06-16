import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Mail,
  Users,
  Building2,
  AlertTriangle } from
'lucide-react';
const resources = [
{
  id: 'telegram',
  name: 'Telegram',
  icon: MessageSquare,
  path: '/telegram-hacked',
  color: 'bg-blue-500',
  hoverColor: 'hover:bg-blue-600'
},
{
  id: 'vk',
  name: 'ВКонтакте',
  icon: Users,
  path: '/vk-hacked',
  color: 'bg-indigo-500',
  hoverColor: 'hover:bg-indigo-600'
},
{
  id: 'ok',
  name: 'Одноклассники',
  icon: Users,
  path: '/ok-hacked',
  color: 'bg-orange-500',
  hoverColor: 'hover:bg-orange-600'
},
{
  id: 'mail',
  name: 'Почта Mail.ru',
  icon: Mail,
  path: '/mail-hacked',
  color: 'bg-cyan-500',
  hoverColor: 'hover:bg-cyan-600'
},
{
  id: 'gosuslugi',
  name: 'Госуслуги',
  icon: Building2,
  path: '/gosuslugi-hacked',
  color: 'bg-red-500',
  hoverColor: 'hover:bg-red-600'
},
{
  id: 'whatsapp',
  name: 'WhatsApp',
  icon: MessageSquare,
  path: '/whatsapp-hacked',
  color: 'bg-green-500',
  hoverColor: 'hover:bg-green-600'
}];

export function HackedAccount() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg flex items-start gap-4 mb-8">
        <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={32} />
        <div>
          <h2 className="font-bold text-red-900 text-xl mb-2">
            Действуйте быстро!
          </h2>
          <p className="text-red-800">
            Чем быстрее вы отреагируете, тем больше шансов вернуть контроль над
            аккаунтом и минимизировать ущерб. Выберите ресурс, который был
            взломан, и следуйте инструкциям.
          </p>
        </div>
      </div>

      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Что делать, если аккаунт взломали
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Выберите ресурс, чтобы получить пошаговую инструкцию по восстановлению
        доступа и защите аккаунта.
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <Link
              key={resource.id}
              to={resource.path}
              className={`block p-6 bg-white border-2 border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-lg transition-all group`}>
              
              <div className="flex items-center gap-4">
                <div
                  className={`${resource.color} w-14 h-14 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  
                  <Icon className="text-white" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    {resource.name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    Инструкция по восстановлению
                  </p>
                </div>
              </div>
            </Link>);

        })}
      </div>

      <div className="mt-12 bg-slate-100 p-6 rounded-lg border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-3">
          Общие рекомендации при взломе
        </h3>
        <ul className="space-y-2 text-slate-700 text-sm">
          <li>
            ✅ Немедленно предупредите друзей и знакомых через другие каналы
            связи
          </li>
          <li>
            ✅ Если взломан банковский аккаунт - заблокируйте все карты через
            горячую линию
          </li>
          <li>
            ✅ Смените пароли на всех связанных аккаунтах (особенно на почте)
          </li>
          <li>
            ✅ Проверьте устройство антивирусом - взлом мог произойти через
            вирус
          </li>
          <li>
            ✅ После восстановления включите двухфакторную аутентификацию везде
          </li>
        </ul>
      </div>
    </div>);

}