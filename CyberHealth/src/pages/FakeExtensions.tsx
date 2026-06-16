import {
  ArticleLayout,
  DangerBox,
  SafetyBox } from
'../components/ArticleLayout';
export function FakeExtensions() {
  return (
    <ArticleLayout
      title="Поддельные расширения браузера"
      currentPath="/fake-extensions">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Расширения браузера (extensions, плагины) могут быть очень полезными,
          но поддельные расширения - это троянский конь в вашем браузере. Они
          крадут пароли, cookies, данные карт и следят за всем, что вы делаете
          онлайн.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как работают поддельные расширения
        </h2>

        <p className="text-slate-700">
          Вредоносное расширение маскируется под полезный инструмент:
          блокировщик рекламы, VPN, переводчик, тему оформления, инструмент для
          соцсетей. После установки оно получает широкие права доступа и
          начинает:
        </p>

        <DangerBox>
          <strong>Что делают вредоносные расширения:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Крадут cookies и токены доступа к аккаунтам</li>
            <li>Перехватывают пароли, которые вы вводите</li>
            <li>Читают данные банковских карт при оплате</li>
            <li>Подменяют содержимое веб-страниц (фишинг)</li>
            <li>Показывают рекламу и перенаправляют на мошеннические сайты</li>
            <li>Следят за вашей активностью и продают данные</li>
            <li>Майнят криптовалюту, используя ресурсы вашего компьютера</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Примеры поддельных расширений
        </h2>

        <div className="space-y-4">
          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-2">
              Пример 1: Поддельный AdBlock
            </p>
            <p className="text-sm text-slate-700">
              Расширение называется «AdBlock Plus Pro» (похоже на настоящий
              AdBlock Plus). Обещает блокировать всю рекламу. На самом деле
              крадёт cookies и пароли, показывает свою рекламу.
            </p>
          </div>

          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-2">
              Пример 2: «Узнай, кто смотрел твой профиль»
            </p>
            <p className="text-sm text-slate-700">
              Расширение для ВКонтакте обещает показать, кто просматривал ваш
              профиль. Требует доступ к аккаунту. Крадёт токен доступа и
              рассылает спам от вашего имени.
            </p>
          </div>

          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-2">
              Пример 3: Бесплатный VPN
            </p>
            <p className="text-sm text-slate-700">
              «Бесплатный VPN для Chrome» с тысячами установок. Вместо защиты
              перехватывает весь трафик, крадёт пароли и данные карт.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как распознать поддельное расширение
        </h2>

        <ul className="space-y-2 text-slate-700">
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              <strong>Название с опечатками:</strong> AdBlock Plus Pro, uBlock
              Originn, Grammarly Premium Free
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              <strong>
                Мало отзывов или подозрительно много 5-звёздочных:
              </strong>{' '}
              Накрутка рейтинга
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              <strong>Требует слишком много разрешений:</strong> «Читать и
              изменять все данные на всех сайтах»
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              <strong>Неизвестный разработчик:</strong> Нет сайта, контактов,
              информации о компании
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              <strong>Обещает невозможное:</strong> Бесплатный премиум, накрутка
              подписчиков, просмотр скрытых профилей
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              <strong>Грамматические ошибки в описании</strong>
            </span>
          </li>
        </ul>

        <SafetyBox>
          <strong>Как безопасно устанавливать расширения:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Устанавливайте только из официальных магазинов (Chrome Web Store,
              Firefox Add-ons)
            </li>
            <li>
              Проверяйте название и разработчика - ищите официальный сайт
              расширения
            </li>
            <li>Читайте отзывы, особенно негативные</li>
            <li>
              Проверяйте, какие разрешения запрашивает расширение (должны
              соответствовать функциям)
            </li>
            <li>Ищите информацию о расширении в интернете перед установкой</li>
            <li>
              Устанавливайте только необходимые расширения - чем меньше, тем
              безопаснее
            </li>
          </ul>
        </SafetyBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Проверка установленных расширений
        </h2>

        <p className="text-slate-700">
          Регулярно проверяйте список установленных расширений и удаляйте
          подозрительные:
        </p>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-4">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Как проверить расширения
          </p>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>
              • <strong>Chrome:</strong> Меню → Расширения → Управление
              расширениями (или chrome://extensions)
            </li>
            <li>
              • <strong>Firefox:</strong> Меню → Дополнения и темы (или
              about:addons)
            </li>
            <li>
              • <strong>Safari:</strong> Safari → Настройки → Расширения
            </li>
            <li>
              • <strong>Edge:</strong> Меню → Расширения (или edge://extensions)
            </li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Что делать, если установили вредоносное расширение
        </h2>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>
            <strong>Немедленно удалите расширение</strong> из браузера
          </li>
          <li>
            <strong>Очистите кеш и cookies</strong> браузера
          </li>
          <li>
            <strong>Смените все пароли</strong> (почта, соцсети, банки)
          </li>
          <li>
            <strong>Проверьте активные сессии</strong> в аккаунтах и завершите
            подозрительные
          </li>
          <li>
            <strong>Проверьте компьютер антивирусом</strong>
          </li>
          <li>
            <strong>Проверьте банковские операции</strong> за последние дни
          </li>
          <li>
            <strong>Включите 2FA</strong> на всех важных аккаунтах, если ещё не
            включена
          </li>
        </ol>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">Рекомендация</h3>
          <p className="text-emerald-800 mb-3">
            Используйте только проверенные расширения от известных
            разработчиков. Лучшие расширения для безопасности:
          </p>
          <ul className="text-emerald-800 space-y-1">
            <li>
              • <strong>uBlock Origin</strong> - блокировщик рекламы (не путать
              с подделками!)
            </li>
            <li>
              • <strong>HTTPS Everywhere</strong> - принудительное шифрование
            </li>
            <li>
              • <strong>Privacy Badger</strong> - блокировка трекеров
            </li>
            <li>
              • <strong>Bitwarden</strong> - менеджер паролей
            </li>
          </ul>
        </div>
      </div>
    </ArticleLayout>);

}