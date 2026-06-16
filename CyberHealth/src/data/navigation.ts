export interface NavPage {
  id: string;
  title: string;
  path: string;
}

export interface NavBlock {
  id: string;
  title: string;
  pages: NavPage[];
}

export const navigationData: NavBlock[] = [
{
  id: 'block-1',
  title: 'Как обманывают',
  pages: [
  { id: 'home', title: 'Главная', path: '/' },
  {
    id: 'phishing',
    title: 'Фишинг и социальная инженерия',
    path: '/phishing'
  },
  {
    id: 'deepfakes',
    title: 'Дипфейки и поддельный голос',
    path: '/deepfakes'
  },
  { id: 'qr-phishing', title: 'QR-фишинг', path: '/qr-phishing' },
  { id: 'stealers', title: 'Стиллеры (программы-воры)', path: '/stealers' }]

},
{
  id: 'block-2',
  title: 'Ваши уязвимости',
  pages: [
  {
    id: 'passwords',
    title: 'Слабые пароли и отсутствие 2FA',
    path: '/passwords'
  },
  {
    id: 'data-exposure',
    title: 'Что о вас знают мошенники',
    path: '/data-exposure'
  },
  {
    id: 'device-security',
    title: 'Защита данных при продаже устройства',
    path: '/device-security'
  }]

},
{
  id: 'block-3',
  title: 'Как проникают',
  pages: [
  {
    id: 'malicious-links',
    title: 'Вредоносные ссылки, файлы, боты',
    path: '/malicious-links'
  },
  {
    id: 'session-theft',
    title: 'Кража сессий и Passkeys',
    path: '/session-theft'
  },
  {
    id: 'screen-sharing',
    title: 'Атака через демонстрацию экрана',
    path: '/screen-sharing'
  },
  {
    id: 'fake-extensions',
    title: 'Поддельные расширения браузера',
    path: '/fake-extensions'
  }]

},
{
  id: 'block-4',
  title: 'Что забирают',
  pages: [
  {
    id: 'money-theft',
    title: 'Финансы: как крадут деньги',
    path: '/money-theft'
  },
  { id: 'droppers', title: 'Дропперство', path: '/droppers' }]

},
{
  id: 'block-5',
  title: 'Как защититься',
  pages: [
  {
    id: 'quick-guide',
    title: 'Инструкция за 5 минут',
    path: '/quick-guide'
  },
  {
    id: 'telegram-checklist',
    title: 'Чек-лист Telegram',
    path: '/telegram-checklist'
  },
  {
    id: 'vk-checklist',
    title: 'Чек-лист ВКонтакте',
    path: '/vk-checklist'
  },
  {
    id: 'ok-checklist',
    title: 'Чек-лист Одноклассники',
    path: '/ok-checklist'
  },
  {
    id: 'mail-checklist',
    title: 'Чек-лист Почта Mail.ru',
    path: '/mail-checklist'
  },
  {
    id: 'whatsapp-checklist',
    title: 'Чек-лист WhatsApp',
    path: '/whatsapp-checklist'
  },
  {
    id: 'hacked-account',
    title: 'Что делать, если аккаунт уже взломали',
    path: '/hacked-account'
  },
  { id: 'resources', title: 'Полезные ресурсы', path: '/resources' },
  { id: 'glossary', title: 'Словарь', path: '/glossary' }]

},
{
  id: 'block-6',
  title: 'Мониторинг',
  pages: [
    { id: 'security-news', title: 'Новости безопасности', path: '/security-news' }]

}];


export function getAllPages(): NavPage[] {
  return navigationData.flatMap((block) => block.pages);
}

export function getPageNavigation(currentPath: string): {
  prev: NavPage | null;
  next: NavPage | null;
} {
  const allPages = getAllPages();
  const currentIndex = allPages.findIndex((page) => page.path === currentPath);

  return {
    prev: currentIndex > 0 ? allPages[currentIndex - 1] : null,
    next:
    currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null
  };
}