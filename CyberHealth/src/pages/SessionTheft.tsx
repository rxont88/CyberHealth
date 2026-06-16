import {
  ArticleLayout,
  DangerBox,
  SafetyBox } from
'../components/ArticleLayout';
export function SessionTheft() {
  return (
    <ArticleLayout title="Кража сессий и Passkeys" currentPath="/session-theft">
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Кража сессии - это способ получить доступ к вашему аккаунту без знания
          пароля. Мошенники крадут токены доступа (cookies, session tokens),
          которые подтверждают, что вы уже вошли в систему.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как работает кража сессий
        </h2>

        <p className="text-slate-700">
          Когда вы входите в аккаунт (ВКонтакте, почта, Telegram Web), система
          создаёт токен - уникальный ключ, подтверждающий вашу личность. Этот
          токен хранится в браузере (cookies) или приложении. Если мошенник
          украдёт токен, он сможет войти в ваш аккаунт без пароля и 2FA.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Способы кражи токенов
        </h3>

        <ul className="space-y-3 text-slate-700">
          <li>
            <strong>Вредоносные расширения браузера:</strong> Устанавливаются
            под видом полезных и крадут cookies из браузера
          </li>
          <li>
            <strong>XSS-атаки:</strong> Вредоносный код на взломанном сайте
            крадёт ваши токены
          </li>
          <li>
            <strong>Перехват трафика:</strong> В публичных Wi-Fi сетях без
            шифрования мошенники могут перехватить токены
          </li>
          <li>
            <strong>Malware на устройстве:</strong> Вирусы и трояны копируют
            файлы с токенами и отправляют мошенникам
          </li>
          <li>
            <strong>Фишинг с кражей сессии:</strong> Поддельный сайт не только
            крадёт пароль, но и токен активной сессии
          </li>
        </ul>

        <DangerBox>
          <strong>Что может сделать мошенник с украденной сессией:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Войти в ваш аккаунт без пароля и 2FA</li>
            <li>Читать переписки, почту, личные данные</li>
            <li>Рассылать спам и мошеннические сообщения от вашего имени</li>
            <li>Изменить пароль и заблокировать вам доступ</li>
            <li>Украсть деньги через привязанные платёжные методы</li>
            <li>
              Получить доступ к другим аккаунтам через восстановление пароля
            </li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как защититься от кражи сессий
        </h2>

        <SafetyBox>
          <strong>Меры защиты:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Регулярно проверяйте активные сессии в настройках аккаунтов и
              завершайте подозрительные
            </li>
            <li>
              Не устанавливайте расширения браузера из непроверенных источников
            </li>
            <li>Используйте антивирус и регулярно сканируйте систему</li>
            <li>Не входите в важные аккаунты через публичные Wi-Fi без VPN</li>
            <li>Выходите из аккаунтов на чужих устройствах</li>
            <li>Включите уведомления о входах с новых устройств</li>
            <li>Используйте режим инкогнито на чужих компьютерах</li>
          </ul>
        </SafetyBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Passkeys - новый уровень защиты
        </h2>

        <p className="text-slate-700">
          Passkeys (ключи доступа) - это современная технология аутентификации
          без паролей. Вместо пароля используется криптографический ключ,
          который хранится на вашем устройстве и защищён биометрией (отпечаток
          пальца, Face ID).
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Преимущества Passkeys
        </h3>

        <ul className="space-y-2 text-slate-700">
          <li>
            ✅ <strong>Невозможно украсть:</strong> Ключ не передаётся на
            сервер, хранится только на устройстве
          </li>
          <li>
            ✅ <strong>Защита от фишинга:</strong> Работает только на настоящем
            сайте, не на подделке
          </li>
          <li>
            ✅ <strong>Не нужно запоминать пароли:</strong> Вход по отпечатку
            пальца или Face ID
          </li>
          <li>
            ✅ <strong>Быстрее и удобнее:</strong> Один тап вместо ввода пароля
            и кода 2FA
          </li>
          <li>
            ✅ <strong>Синхронизация между устройствами:</strong> Через iCloud
            Keychain или Google Password Manager
          </li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Где уже работают Passkeys
        </h3>

        <ul className="space-y-1 text-slate-700">
          <li>• Google (Gmail, YouTube, Drive)</li>
          <li>• Apple (Apple ID)</li>
          <li>• Microsoft (аккаунт Microsoft)</li>
          <li>• PayPal</li>
          <li>• GitHub, Shopify, eBay</li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Как включить Passkeys
        </h3>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>
            Зайдите в настройки безопасности аккаунта (Google, Apple ID и т.д.)
          </li>
          <li>Найдите раздел «Passkeys» или «Ключи доступа»</li>
          <li>Нажмите «Создать passkey»</li>
          <li>
            Подтвердите создание через биометрию (отпечаток пальца, Face ID)
          </li>
          <li>
            Passkey сохранится на устройстве и синхронизируется через облако
          </li>
        </ol>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-4">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Важно знать
          </p>
          <p className="text-sm text-slate-700">
            Passkeys - это дополнение к паролям, а не полная замена (пока). Вы
            можете использовать и passkey, и пароль + 2FA одновременно. Passkey
            работает только на устройствах с биометрией (iPhone, Android с
            отпечатком, компьютеры с Windows Hello).
          </p>
        </div>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">Рекомендация</h3>
          <p className="text-emerald-800">
            Включите passkeys для всех важных аккаунтов, где это доступно. Это
            самый надёжный способ защиты от фишинга и кражи паролей. Даже если
            мошенник украдёт ваш пароль, без вашего устройства и биометрии он не
            сможет войти.
          </p>
        </div>
      </div>
    </ArticleLayout>);

}