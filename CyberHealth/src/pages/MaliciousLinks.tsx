import {
  ArticleLayout,
  DangerBox,
  WarningBox } from
'../components/ArticleLayout';
export function MaliciousLinks() {
  return (
    <ArticleLayout
      title="Вредоносные ссылки, файлы, боты"
      currentPath="/malicious-links">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Вредоносные ссылки, файлы и боты - основные инструменты для заражения
          устройств, кражи данных и получения доступа к вашим аккаунтам. Один
          неосторожный клик может стоить вам денег и личной информации.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Вредоносные ссылки
        </h2>

        <p className="text-slate-700">
          Мошенники маскируют опасные ссылки под безобидные. Переход по такой
          ссылке может:
        </p>

        <ul className="space-y-2 text-slate-700">
          <li>• Скачать вирус или троян на ваше устройство</li>
          <li>• Перенаправить на фишинговый сайт для кражи паролей</li>
          <li>• Украсть cookies и токены доступа к аккаунтам</li>
          <li>• Подписать вас на платные услуги</li>
          <li>• Запустить скрипт для майнинга криптовалюты</li>
        </ul>

        <DangerBox>
          <strong>Признаки опасной ссылки:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Сокращённая ссылка (bit.ly, clck.ru) - скрывает настоящий адрес
            </li>
            <li>
              Домен с опечатками: vkontakte.ru вместо vk.com, gooogle.com вместо
              google.com
            </li>
            <li>Странные символы в URL: vk.com.phishing-site.ru</li>
            <li>
              Ссылка пришла от незнакомца или из подозрительного сообщения
            </li>
            <li>Обещания лёгких денег, призов, скандальных фото</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Вредоносные файлы
        </h2>

        <p className="text-slate-700">
          Файлы могут содержать вирусы, трояны, программы-вымогатели (шифруют
          ваши данные и требуют выкуп). Опасные типы файлов:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-4">
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <p className="font-semibold text-red-900 mb-2">Очень опасные</p>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• .exe, .bat, .cmd - исполняемые файлы</li>
              <li>• .scr - заставки (часто вирусы)</li>
              <li>• .vbs, .js - скрипты</li>
              <li>• .apk - приложения Android</li>
            </ul>
          </div>
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <p className="font-semibold text-amber-900 mb-2">
              Потенциально опасные
            </p>
            <ul className="text-sm text-amber-800 space-y-1">
              <li>• .doc, .docx, .xls - могут содержать макросы</li>
              <li>• .pdf - могут содержать вредоносный код</li>
              <li>• .zip, .rar - архивы с вирусами внутри</li>
            </ul>
          </div>
        </div>

        <WarningBox>
          <strong>Как защититься от вредоносных файлов:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Не скачивайте файлы из подозрительных источников</li>
            <li>Проверяйте файлы антивирусом перед открытием</li>
            <li>Не открывайте вложения в письмах от незнакомцев</li>
            <li>Отключите автозапуск макросов в Word и Excel</li>
            <li>Скачивайте программы только с официальных сайтов</li>
          </ul>
        </WarningBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Вредоносные APK-файлы (трояны для Android)
        </h2>

        <p className="text-slate-700">
          Мошенники распространяют под видом полезных приложений файлы с
          расширением .apk (установочные файлы для Android). Это может быть
          «обновление Telegram Premium», «официальный клиент банка», «приложение
          для розыгрыша», «голосование в конкурсе», «расшифровка фото». После
          установки приложение запрашивает доступ к СМС, контактам, уведомлениям
          и начинает воровать данные или рассылать вредоносные ссылки всем вашим
          контактам.
        </p>

        <DangerBox>
          <strong>Как распознать:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              APK-файл присылают в личные сообщения или публикуют в
              Telegram-каналах.
            </li>
            <li>Просят скачать не из Google Play, а по ссылке.</li>
            <li>У приложения странное название или мало скачиваний.</li>
            <li>
              При установке запрашивает доступ к СМС и контактам (хотя для
              калькулятора или игры это не нужно).
            </li>
          </ul>
        </DangerBox>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-4">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Пример: Троян Mamont
          </p>
          <p className="text-sm text-slate-700 italic">
            Маскировался под «обход ограничений Telegram». После установки крал
            SMS и push-уведомления, чтобы перехватывать коды подтверждения из
            банков.
          </p>
          <p className="text-sm text-red-600 mt-2">
            ⚠️ Никогда не устанавливайте APK-файлы из чатов, каналов и
            сомнительных сайтов. В настройках телефона отключите «Установку из
            неизвестных источников».
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Вредоносные боты
        </h2>

        <p className="text-slate-700">
          Боты в мессенджерах (Telegram, ВКонтакте) могут выдавать себя за
          полезные сервисы, но на самом деле:
        </p>

        <ul className="space-y-2 text-slate-700">
          <li>• Крадут токены доступа к вашему аккаунту</li>
          <li>• Собирают личные данные (номер телефона, email, контакты)</li>
          <li>• Рассылают спам от вашего имени</li>
          <li>• Подписывают на платные услуги</li>
          <li>• Выманивают деньги под видом услуг</li>
        </ul>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-4">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Пример опасного бота
          </p>
          <p className="text-sm text-slate-700 italic">
            «Узнай, кто просматривал твой профиль ВКонтакте! Просто дай боту
            доступ к твоему аккаунту»
          </p>
          <p className="text-sm text-red-600 mt-2">
            ⚠️ Бот получает полный доступ к вашему аккаунту и может рассылать
            спам, красть переписки, менять пароль
          </p>
        </div>

        <DangerBox>
          <strong>Признаки опасного бота:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Просит доступ к вашему аккаунту или токен</li>
            <li>
              Обещает невозможное (узнать, кто смотрел профиль, накрутить
              подписчиков бесплатно)
            </li>
            <li>Требует оплату криптовалютой или переводом на карту</li>
            <li>Присылает ссылки для «подтверждения» или «активации»</li>
            <li>Много орфографических ошибок, странные формулировки</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Что делать, если кликнули на опасную ссылку
        </h2>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>
            <strong>Не вводите никаких данных</strong> на открывшемся сайте
          </li>
          <li>
            <strong>Закройте вкладку</strong> и очистите кеш браузера
          </li>
          <li>
            <strong>Проверьте устройство антивирусом</strong> (полное
            сканирование)
          </li>
          <li>
            <strong>Смените пароли</strong> важных аккаунтов, если вводили их на
            подозрительном сайте
          </li>
          <li>
            <strong>Проверьте активные сессии</strong> в соцсетях и почте,
            завершите подозрительные
          </li>
          <li>
            <strong>Следите за банковскими операциями</strong> в ближайшие дни
          </li>
        </ol>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">
            Правило безопасности
          </h3>
          <p className="text-emerald-800">
            Не кликайте на ссылки и не скачивайте файлы, если не уверены в
            источнике на 100%. Лучше пропустить интересное предложение, чем
            потерять доступ к аккаунтам или деньги.
          </p>
        </div>
      </div>
    </ArticleLayout>);

}