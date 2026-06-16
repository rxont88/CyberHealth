import {
  ArticleLayout,
  DangerBox,
  WarningBox } from
'../components/ArticleLayout';
export function QRPhishing() {
  return (
    <ArticleLayout title="QR-фишинг" currentPath="/qr-phishing">
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          QR-фишинг (quishing) - это мошенничество с использованием QR-кодов.
          Мошенники размещают поддельные коды, которые ведут на фишинговые сайты
          или автоматически скачивают вредоносное ПО.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как работает QR-фишинг
        </h2>

        <p className="text-slate-700">
          QR-коды удобны тем, что скрывают настоящий адрес ссылки. Мошенники
          используют это:
        </p>

        <ul className="space-y-3 text-slate-700">
          <li>
            <strong>Поддельные коды на парковках и в кафе:</strong> Наклеивают
            свои QR-коды поверх настоящих для оплаты парковки или заказа
          </li>
          <li>
            <strong>Фишинговые письма с QR-кодами:</strong> Отправляют письма
            якобы от банков или сервисов с кодами для «подтверждения»
          </li>
          <li>
            <strong>Поддельные объявления:</strong> Размещают коды на досках
            объявлений, обещая скидки или акции
          </li>
          <li>
            <strong>Замена кодов на терминалах:</strong> Подменяют QR-коды на
            банкоматах и платёжных терминалах
          </li>
        </ul>

        <DangerBox>
          <strong>Опасности QR-кодов:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Невозможно увидеть адрес ссылки до сканирования</li>
            <li>Могут вести на фишинговые сайты, копирующие настоящие</li>
            <li>Могут автоматически скачивать вредоносные приложения</li>
            <li>Могут инициировать платёж без вашего ведома</li>
            <li>Легко подменить физический код наклейкой</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Примеры QR-фишинга
        </h2>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Пример 1: Парковка
          </p>
          <p className="text-sm text-slate-700">
            На парковке торгового центра мошенники наклеили свои QR-коды поверх
            официальных. После сканирования открывается сайт, очень похожий на
            настоящий, где просят ввести данные карты. Деньги уходят мошенникам.
          </p>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 mt-4">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Пример 2: Письмо от «банка»
          </p>
          <p className="text-sm text-slate-700">
            Приходит письмо: «Подтвердите вашу карту, отсканировав QR-код». Код
            ведёт на поддельный сайт банка, где крадут данные для входа и коды
            из SMS.
          </p>
        </div>

        <WarningBox>
          <strong>Как безопасно использовать QR-коды:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Всегда проверяйте URL после сканирования, прежде чем переходить
            </li>
            <li>Не сканируйте коды из подозрительных писем или сообщений</li>
            <li>
              Проверяйте, не наклеен ли код поверх другого (особенно на
              парковках, в кафе)
            </li>
            <li>
              Используйте приложения-сканеры, которые показывают ссылку до
              перехода
            </li>
            <li>
              Не вводите пароли и данные карт на сайтах, открытых через QR-код
            </li>
            <li>
              При оплате через QR проверяйте получателя и сумму перед
              подтверждением
            </li>
          </ul>
        </WarningBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Признаки поддельного QR-кода
        </h2>

        <ul className="space-y-2 text-slate-700">
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              Код наклеен поверх другого или выглядит свежим на старой
              поверхности
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              После сканирования открывается подозрительный URL (не официальный
              домен)
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>Сайт сразу просит ввести личные данные или данные карты</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500 font-bold">⚠</span>
            <span>
              Код размещён в неожиданном месте (на столбе, в лифте, на случайном
              объявлении)
            </span>
          </li>
        </ul>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">
            Правило безопасности
          </h3>
          <p className="text-emerald-800">
            Сканируйте только QR-коды из надёжных источников. Если код на улице,
            в общественном месте или пришёл в сообщении - будьте особенно
            внимательны. Всегда проверяйте адрес сайта перед вводом любых
            данных.
          </p>
        </div>
      </div>
    </ArticleLayout>);

}