import { ExternalLink } from 'lucide-react';
interface Resource {
  title: string;
  description: string;
  url: string;
}
interface ResourceCategory {
  category: string;
  resources: Resource[];
}
const resourcesData: ResourceCategory[] = [
{
  category: 'Проверка утечек данных',
  resources: [
  {
    title: 'Have I Been Pwned',
    description: 'Проверка email на участие в утечках данных',
    url: 'https://haveibeenpwned.com'
  },
  {
    title: 'LeakCheck',
    description: 'Поиск ваших данных в утечках (email, телефон, пароли)',
    url: 'https://leakcheck.io'
  }]

},
{
  category: 'Менеджеры паролей',
  resources: [
  {
    title: 'Bitwarden',
    description: 'Бесплатный менеджер паролей с открытым исходным кодом',
    url: 'https://bitwarden.com'
  },
  {
    title: '1Password',
    description: 'Платный, очень надёжный менеджер паролей',
    url: 'https://1password.com'
  }]

},
{
  category: 'Двухфакторная аутентификация',
  resources: [
  {
    title: 'Google Authenticator',
    description: 'Приложение для генерации кодов 2FA (iOS, Android)',
    url: 'https://support.google.com/accounts/answer/1066447'
  },
  {
    title: 'Authy',
    description: 'Удобное приложение 2FA с облачным бэкапом',
    url: 'https://authy.com'
  },
  {
    title: 'Microsoft Authenticator',
    description: 'Приложение 2FA от Microsoft',
    url: 'https://www.microsoft.com/en-us/security/mobile-authenticator-app'
  }]

},
{
  category: 'Антивирусы',
  resources: [
  {
    title: 'Kaspersky Free',
    description: 'Бесплатный антивирус от Лаборатории Касперского',
    url: 'https://www.kaspersky.ru/free-antivirus'
  },
  {
    title: 'Dr.Web',
    description: 'Российский антивирус с бесплатной версией',
    url: 'https://www.drweb.ru'
  }]

},
{
  category: 'Безопасные браузеры и расширения',
  resources: [
  {
    title: 'uBlock Origin',
    description: 'Лучший блокировщик рекламы и трекеров',
    url: 'https://ublockorigin.com'
  },
  {
    title: 'HTTPS Everywhere',
    description: 'Принудительное использование HTTPS',
    url: 'https://www.eff.org/https-everywhere'
  },
  {
    title: 'Privacy Badger',
    description: 'Блокировка скрытых трекеров',
    url: 'https://privacybadger.org'
  }]

},
{
  category: 'Официальные службы помощи',
  resources: [
  {
    title: 'Центробанк - Финансовая культура',
    description: 'Информация о финансовой безопасности и мошенничестве',
    url: 'https://fincult.info'
  },
  {
    title: 'МВД России - Киберпреступность',
    description: 'Информация о киберпреступлениях и как их избежать',
    url: 'https://мвд.рф'
  },
  {
    title: 'Роскомнадзор - Персональные данные',
    description: 'Защита персональных данных',
    url: 'https://rkn.gov.ru'
  }]

},
{
  category: 'Обучение и статьи',
  resources: [
  {
    title: 'Лаборатория Касперского - Блог',
    description: 'Статьи о кибербезопасности на русском языке',
    url: 'https://www.kaspersky.ru/blog'
  },
  {
    title: 'Хабр - Информационная безопасность',
    description: 'Статьи и новости о безопасности',
    url: 'https://habr.com/ru/hub/infosecurity'
  }]

}];

export function Resources() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
        Полезные ресурсы
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Подборка проверенных сервисов, инструментов и источников информации для
        защиты ваших данных и повышения цифровой грамотности.
      </p>

      <div className="space-y-8">
        {resourcesData.map((category) =>
        <div key={category.category}>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              {category.category}
            </h2>

            <div className="grid gap-4">
              {category.resources.map((resource) =>
            <a
              key={resource.title}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white border border-slate-200 rounded-lg hover:border-emerald-300 hover:shadow-md transition-all group">
              
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {resource.description}
                      </p>
                      <p className="text-xs text-slate-400 mt-2">
                        {new URL(resource.url).hostname}
                      </p>
                    </div>
                    <ExternalLink
                  size={20}
                  className="text-slate-400 group-hover:text-emerald-500 flex-shrink-0 mt-1" />
                
                  </div>
                </a>
            )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 p-6 bg-amber-50 border border-amber-200 rounded-lg">
        <h3 className="font-bold text-amber-900 mb-2">⚠️ Важно</h3>
        <p className="text-sm text-amber-800">
          Всегда проверяйте URL сайтов перед вводом личных данных. Мошенники
          создают поддельные версии популярных сервисов. Переходите на сайты
          напрямую, а не по ссылкам из писем или сообщений.
        </p>
      </div>
    </div>);

}