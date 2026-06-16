import {
  ArticleLayout,
  DangerBox,
  WarningBox,
  SafetyBox } from
'../components/ArticleLayout';
export function ScreenSharing() {
  return (
    <ArticleLayout
      title="Атака через демонстрацию экрана"
      currentPath="/screen-sharing">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Демонстрация экрана (screen sharing) - удобная функция для работы и
          общения, но мошенники используют её для кражи данных, паролей и денег.
          Один сеанс демонстрации может стоить вам всех сбережений.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как работает атака
        </h2>

        <p className="text-slate-700">
          Мошенник звонит вам, представляясь сотрудником банка, техподдержки или
          государственной службы. Под предлогом «помощи», «проверки
          безопасности» или «возврата денег» просит включить демонстрацию экрана
          через AnyDesk, TeamViewer, Zoom или другую программу.
        </p>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-4">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Типичный сценарий
          </p>
          <p className="text-sm text-slate-700 italic mb-2">
            «Здравствуйте, это служба безопасности банка. С вашей карты пытаются
            списать деньги. Чтобы отменить операцию, установите программу
            AnyDesk и покажите мне экран. Я помогу вам защитить счёт.»
          </p>
          <p className="text-sm text-red-600">
            ⚠️ Банки НИКОГДА не просят устанавливать программы удалённого
            доступа и показывать экран
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Что видит и делает мошенник
        </h2>

        <DangerBox>
          <strong>Когда вы показываете экран, мошенник может:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Видеть всё, что происходит на вашем экране в реальном времени
            </li>
            <li>Видеть коды из SMS, push-уведомлений, приложений</li>
            <li>Видеть пароли, если вы их вводите</li>
            <li>Видеть номера карт, CVV, баланс счетов</li>
            <li>
              Диктовать вам действия: «Откройте банковское приложение», «Введите
              код из SMS»
            </li>
            <li>
              Запросить удалённое управление и самостоятельно совершать операции
            </li>
          </ul>
        </DangerBox>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Программы удалённого доступа
        </h3>

        <p className="text-slate-700">
          Мошенники чаще всего просят установить:
        </p>

        <ul className="space-y-1 text-slate-700">
          <li>
            • <strong>AnyDesk</strong> - самая популярная у мошенников
          </li>
          <li>
            • <strong>TeamViewer</strong>
          </li>
          <li>
            • <strong>Chrome Remote Desktop</strong>
          </li>
          <li>
            • <strong>Ammyy Admin</strong>
          </li>
          <li>
            • <strong>Supremo</strong>
          </li>
        </ul>

        <p className="text-slate-700 mt-4">
          Эти программы легальны и полезны для настоящей техподдержки, но в
          руках мошенников становятся инструментом кражи.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как происходит кража денег
        </h2>

        <ol className="space-y-3 text-slate-700 list-decimal ml-6">
          <li>
            <strong>Установка программы:</strong> Мошенник диктует, где скачать
            AnyDesk и как установить
          </li>
          <li>
            <strong>Подключение:</strong> Вы сообщаете код доступа, мошенник
            подключается к вашему экрану
          </li>
          <li>
            <strong>«Проверка безопасности»:</strong> Просит открыть банковское
            приложение «для проверки»
          </li>
          <li>
            <strong>Кража кодов:</strong> Видит коды подтверждения из SMS и
            push-уведомлений на экране
          </li>
          <li>
            <strong>Перевод денег:</strong> Диктует действия или сам переводит
            деньги на свои счета
          </li>
          <li>
            <strong>Блокировка доступа:</strong> Меняет пароли, чтобы вы не
            могли остановить операции
          </li>
        </ol>

        <WarningBox>
          <strong>Красные флаги атаки через демонстрацию экрана:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Звонок от «банка», «техподдержки», «полиции» с просьбой установить
              программу
            </li>
            <li>
              Требование показать экран для «проверки», «возврата денег»,
              «блокировки мошенников»
            </li>
            <li>
              Срочность и давление: «Действуйте немедленно, иначе потеряете
              деньги»
            </li>
            <li>Просьба открыть банковское приложение или сайт банка</li>
            <li>Диктовка действий: «Нажмите сюда», «Введите код из SMS»</li>
          </ul>
        </WarningBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как защититься
        </h2>

        <SafetyBox>
          <strong>Правила безопасности:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              НИКОГДА не устанавливайте программы удалённого доступа по просьбе
              звонящего
            </li>
            <li>
              НИКОГДА не показывайте экран с банковским приложением или сайтом
              банка
            </li>
            <li>Банки, полиция, техподдержка НЕ просят показывать экран</li>
            <li>
              При подозрительном звонке - положите трубку и перезвоните в банк
              сами
            </li>
            <li>
              Не сообщайте коды из SMS и push-уведомлений никому, даже
              «сотрудникам банка»
            </li>
            <li>
              Если уже установили программу - немедленно удалите её и смените
              пароли
            </li>
          </ul>
        </SafetyBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Что делать, если уже показали экран
        </h2>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>
            <strong>Немедленно завершите сеанс</strong> и закройте программу
          </li>
          <li>
            <strong>Удалите программу удалённого доступа</strong> (AnyDesk,
            TeamViewer и т.д.)
          </li>
          <li>
            <strong>Заблокируйте карты</strong> через банковское приложение или
            по телефону горячей линии
          </li>
          <li>
            <strong>Смените все пароли</strong> от банковских приложений, почты,
            соцсетей
          </li>
          <li>
            <strong>Проверьте операции</strong> по счетам и картам
          </li>
          <li>
            <strong>Обратитесь в банк</strong> и сообщите о случившемся
          </li>
          <li>
            <strong>Напишите заявление в полицию</strong> (возможен возврат
            денег через суд)
          </li>
        </ol>

        <div className="bg-red-50 p-6 rounded-lg border border-red-200 mt-8">
          <h3 className="font-bold text-red-900 mb-3">Критически важно</h3>
          <p className="text-red-800">
            Демонстрация экрана = полный доступ к вашим данным и деньгам. Ни
            один банк, ни одна служба поддержки НИКОГДА не попросит вас
            установить программу удалённого доступа. Это 100% мошенничество.
            Положите трубку немедленно.
          </p>
        </div>
      </div>
    </ArticleLayout>);

}