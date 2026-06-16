import React, { useState } from 'react';
import { Search } from 'lucide-react';
interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}
const glossaryData: GlossaryTerm[] = [
{
  term: '2FA (Двухфакторная аутентификация)',
  definition:
  'Метод защиты аккаунта, требующий два подтверждения личности: пароль + код из SMS/приложения/аппаратный ключ.',
  category: 'Безопасность'
},
{
  term: 'Аппаратный ключ',
  definition:
  'Физическое устройство (например, YubiKey) для двухфакторной аутентификации. Самый надёжный метод 2FA.',
  category: 'Безопасность'
},
{
  term: 'APK-троян',
  definition:
  'Вредоносное приложение для Android, которое маскируется под полезную программу, но на самом деле ворует данные или рассылает спам от вашего имени.',
  category: 'Угрозы'
},
{
  term: 'Бот',
  definition:
  'Автоматизированная программа в мессенджерах или соцсетях. Может быть полезной или вредоносной.',
  category: 'Технологии'
},
{
  term: 'Вредоносное ПО (Malware)',
  definition:
  'Программы, созданные для нанесения вреда: вирусы, трояны, шпионское ПО, программы-вымогатели.',
  category: 'Угрозы'
},
{
  term: 'Дипфейк (Deepfake)',
  definition:
  'Поддельное видео или аудио, созданное с помощью искусственного интеллекта. Используется для обмана.',
  category: 'Угрозы'
},
{
  term: 'Дроп (Dropper)',
  definition:
  'Человек, предоставляющий свой банковский счёт для обналичивания украденных денег. Соучастник мошенничества.',
  category: 'Мошенничество'
},
{
  term: 'Менеджер паролей',
  definition:
  'Программа для безопасного хранения и генерации паролей (например, Bitwarden, 1Password).',
  category: 'Безопасность'
},
{
  term: 'Пароль',
  definition:
  'Секретная комбинация символов для доступа к аккаунту. Должен быть сложным, уникальным и длинным (12+ символов).',
  category: 'Безопасность'
},
{
  term: 'Passkey',
  definition:
  'Современная технология аутентификации без паролей, использующая криптографию и биометрию.',
  category: 'Безопасность'
},
{
  term: 'Социальная инженерия',
  definition:
  'Манипуляция людьми для получения конфиденциальной информации или совершения действий в интересах мошенников.',
  category: 'Мошенничество'
},
{
  term: 'Стиллер',
  definition:
  'Вредоносная программа, которая крадёт пароли, куки (сессии), данные карт, переписку и криптокошельки с заражённого компьютера или телефона.',
  category: 'Угрозы'
},
{
  term: 'Токен доступа (Session token)',
  definition:
  'Уникальный ключ, подтверждающий, что вы вошли в систему. Хранится в cookies или приложении.',
  category: 'Технологии'
},
{
  term: 'Троян',
  definition:
  'Вредоносная программа, маскирующаяся под полезное приложение. Крадёт данные, пароли, даёт удалённый доступ.',
  category: 'Угрозы'
},
{
  term: 'Фишинг (Phishing)',
  definition:
  'Обман с целью выманить пароли, данные карт или деньги. Мошенники выдают себя за доверенные организации.',
  category: 'Мошенничество'
},
{
  term: 'Фишинг через бота',
  definition:
  'Схема обмана, где мошенники используют ботов в мессенджерах, чтобы выманить у вас код авторизации и украсть аккаунт.',
  category: 'Мошенничество'
},
{
  term: 'CVV/CVC',
  definition:
  'Трёхзначный код безопасности на обратной стороне банковской карты. Никогда не сообщайте его по телефону или в сообщениях.',
  category: 'Финансы'
},
{
  term: 'Cookies',
  definition:
  'Небольшие файлы, хранящиеся в браузере. Содержат данные о сессиях, настройках, токены доступа.',
  category: 'Технологии'
},
{
  term: 'QR-фишинг (Quishing)',
  definition:
  'Мошенничество с использованием поддельных QR-кодов, ведущих на фишинговые сайты.',
  category: 'Мошенничество'
},
{
  term: 'SIM-swap',
  definition:
  'Подмена SIM-карты. Мошенники получают дубликат вашей SIM, перехватывают SMS с кодами и крадут деньги.',
  category: 'Угрозы'
},
{
  term: 'VPN',
  definition:
  'Виртуальная частная сеть. Шифрует интернет-трафик и скрывает ваш IP-адрес.',
  category: 'Технологии'
},
{
  term: 'XSS-атака',
  definition:
  'Внедрение вредоносного кода на сайт для кражи данных пользователей.',
  category: 'Угрозы'
}];

export function Glossary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const categories = [
  'Все',
  ...Array.from(new Set(glossaryData.map((item) => item.category)))];

  const filteredTerms = glossaryData.filter((item) => {
    const matchesSearch =
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
    selectedCategory === 'Все' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Словарь терминов
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Основные термины и понятия из мира кибербезопасности, объяснённые
        простым языком.
      </p>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={20} />
          
          <input
            type="text"
            placeholder="Поиск по терминам..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
          
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) =>
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category ? 'bg-emerald-500 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'}`}>
          
            {category}
          </button>
        )}
      </div>

      {/* Terms List */}
      {filteredTerms.length > 0 ?
      <div className="space-y-4">
          {filteredTerms.map((item) =>
        <div
          key={item.term}
          className="p-4 bg-white border border-slate-200 rounded-lg hover:border-emerald-300 transition-colors">
          
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.term}
                </h3>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded flex-shrink-0">
                  {item.category}
                </span>
              </div>
              <p className="text-slate-700">{item.definition}</p>
            </div>
        )}
        </div> :

      <div className="text-center py-12">
          <p className="text-slate-500">
            Ничего не найдено. Попробуйте изменить поисковый запрос или
            категорию.
          </p>
        </div>
      }
    </div>);

}