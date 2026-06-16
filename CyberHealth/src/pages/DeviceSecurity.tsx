import {
  ArticleLayout,
  DangerBox,
  SafetyBox } from
'../components/ArticleLayout';
export function DeviceSecurity() {
  return (
    <ArticleLayout
      title="Защита данных при продаже устройства"
      currentPath="/device-security">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Продажа или передача старого телефона, компьютера или планшета без
          правильной очистки данных - это прямой путь к утечке личной
          информации, паролей и доступа к вашим аккаунтам.
        </p>

        <DangerBox>
          <strong>
            Что остаётся на устройстве, если просто удалить файлы:
          </strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Сохранённые пароли в браузерах и приложениях</li>
            <li>
              История переписок, фото, видео (даже удалённые можно восстановить)
            </li>
            <li>Данные банковских приложений и платёжных систем</li>
            <li>Активные сессии в соцсетях и почте</li>
            <li>Cookies и токены доступа к аккаунтам</li>
            <li>Резервные копии и синхронизированные данные</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как правильно подготовить устройство к продаже
        </h2>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Смартфон (iPhone)
        </h3>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>Сделайте резервную копию данных в iCloud или на компьютер</li>
          <li>Выйдите из iCloud: Настройки → [Ваше имя] → Выйти</li>
          <li>Выйдите из iMessage и FaceTime</li>
          <li>Отвяжите Apple Watch, если есть</li>
          <li>
            Сбросьте устройство: Настройки → Основные → Перенос или сброс iPhone
            → Стереть контент и настройки
          </li>
          <li>
            Удалите устройство из списка доверенных в Apple ID (icloud.com)
          </li>
        </ol>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Смартфон (Android)
        </h3>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>Сделайте резервную копию в Google Drive</li>
          <li>
            Удалите аккаунт Google: Настройки → Аккаунты → Google → Удалить
            аккаунт
          </li>
          <li>Извлеките SIM-карту и карту памяти</li>
          <li>
            Сбросьте устройство: Настройки → Система → Сброс → Удалить все
            данные (сброс к заводским настройкам)
          </li>
          <li>
            Убедитесь, что шифрование включено перед сбросом (Настройки →
            Безопасность)
          </li>
        </ol>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Компьютер (Windows)
        </h3>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>Сделайте резервную копию важных файлов</li>
          <li>Выйдите из всех аккаунтов (Microsoft, браузеры, приложения)</li>
          <li>Деактивируйте лицензии платных программ</li>
          <li>
            Используйте встроенный сброс: Параметры → Обновление и безопасность
            → Восстановление → Вернуть компьютер в исходное состояние → Удалить
            всё
          </li>
          <li>
            Для полной очистки используйте программу DBAN (Darik's Boot and
            Nuke) - перезаписывает диск несколько раз
          </li>
        </ol>

        <h3 className="text-xl font-bold text-slate-900 mt-6">
          Компьютер (Mac)
        </h3>

        <ol className="space-y-2 text-slate-700 list-decimal ml-6">
          <li>Сделайте резервную копию через Time Machine</li>
          <li>Выйдите из iCloud, iMessage, iTunes</li>
          <li>Деактивируйте FileVault (если включён)</li>
          <li>
            Перезагрузите в режиме восстановления (Command + R при загрузке)
          </li>
          <li>
            Используйте Дисковую утилиту → Стереть (выберите формат APFS или Mac
            OS Extended)
          </li>
          <li>Переустановите macOS</li>
        </ol>

        <SafetyBox>
          <strong>Дополнительные меры безопасности:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Смените пароли всех важных аккаунтов после продажи устройства
            </li>
            <li>
              Отзовите доступ устройства в настройках аккаунтов Google, Apple,
              Microsoft
            </li>
            <li>
              Проверьте активные сессии в соцсетях и почте, завершите
              подозрительные
            </li>
            <li>
              Если на устройстве были банковские приложения - сообщите банку о
              смене устройства
            </li>
          </ul>
        </SafetyBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Что делать с SIM-картой и картами памяти
        </h2>

        <ul className="space-y-2 text-slate-700">
          <li>
            <strong>SIM-карта:</strong> Обязательно извлеките и уничтожьте или
            оставьте себе. На ней хранятся контакты и SMS
          </li>
          <li>
            <strong>Карта памяти:</strong> Извлеките, отформатируйте несколько
            раз или физически уничтожьте
          </li>
          <li>
            <strong>Жёсткий диск:</strong> Если продаёте отдельно - используйте
            программы безвозвратного удаления (DBAN, Eraser)
          </li>
        </ul>

        <DangerBox>
          <strong>Важно:</strong> Простое удаление файлов или форматирование НЕ
          удаляет данные полностью. Специальные программы могут восстановить
          информацию. Используйте сброс к заводским настройкам с шифрованием или
          программы безвозвратного удаления.
        </DangerBox>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">
            Чек-лист перед продажей
          </h3>
          <ul className="text-emerald-800 space-y-2">
            <li>✅ Резервная копия сделана</li>
            <li>✅ Вышли из всех аккаунтов</li>
            <li>✅ Устройство отвязано от Apple ID / Google Account</li>
            <li>✅ Выполнен сброс к заводским настройкам</li>
            <li>✅ SIM-карта и карта памяти извлечены</li>
            <li>✅ Пароли важных аккаунтов изменены</li>
            <li>✅ Активные сессии завершены</li>
          </ul>
        </div>
      </div>
    </ArticleLayout>);

}