import {
  ArticleLayout,
  WarningBox,
  DangerBox } from
'../components/ArticleLayout';
export function DataExposure() {
  return (
    <ArticleLayout
      title="Что о вас знают мошенники"
      currentPath="/data-exposure">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Мошенники собирают информацию о вас из открытых источников, утечек
          данных и социальных сетей. Чем больше они знают, тем убедительнее их
          обман и тем легче вас взломать.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Откуда мошенники берут ваши данные
        </h2>

        <ul className="space-y-3 text-slate-700">
          <li>
            <strong>Социальные сети:</strong> Ваши фото, место работы, учёбы,
            хобби, родственники, друзья, даты рождения
          </li>
          <li>
            <strong>Утечки баз данных:</strong> Пароли, email, номера телефонов
            из взломанных сайтов (продаются в даркнете)
          </li>
          <li>
            <strong>Публичные записи:</strong> Адреса, данные о недвижимости,
            судебные дела, регистрации компаний
          </li>
          <li>
            <strong>Покупки и регистрации:</strong> Данные от
            интернет-магазинов, форумов, сервисов доставки
          </li>
          <li>
            <strong>Телефонные справочники:</strong> Имя, адрес, номер телефона
            из старых баз данных
          </li>
        </ul>

        <DangerBox>
          <strong>Что мошенники могут узнать о вас за 10 минут:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Полное имя, дату рождения, город проживания</li>
            <li>Место работы, должность, образование</li>
            <li>Имена родственников, детей, супругов</li>
            <li>Номер телефона, email-адреса</li>
            <li>Клички домашних животных (часто используются в паролях)</li>
            <li>Увлечения, любимые места, привычки</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как эта информация используется
        </h2>

        <div className="space-y-4">
          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-2">
              Пример 1: Целевой фишинг
            </p>
            <p className="text-sm text-slate-700">
              Мошенник видит в вашем профиле, что вы работаете в компании X. Он
              пишет: «Здравствуйте, Мария! Я из отдела кадров компании X. Нам
              нужно обновить ваши данные для зарплатной ведомости. Перейдите по
              ссылке...» Вы доверяете, потому что он знает ваше имя и место
              работы.
            </p>
          </div>

          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-2">
              Пример 2: Подбор пароля
            </p>
            <p className="text-sm text-slate-700">
              Из соцсетей известно, что вашу собаку зовут Барсик, и она родилась
              в 2018 году. Мошенник пробует пароли: barsik2018, Barsik2018,
              barsik18 - и один из них подходит.
            </p>
          </div>

          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-2">
              Пример 3: Социальная инженерия
            </p>
            <p className="text-sm text-slate-700">
              Мошенник звонит: «Здравствуйте, это служба безопасности банка. Мы
              видим подозрительную операцию с вашей карты, которая заканчивается
              на 4567. Это вы переводили деньги в Казахстан?» Вы паникуете,
              потому что номер карты правильный (он был в утечке).
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как проверить, что о вас знают
        </h2>

        <WarningBox>
          <strong>Полезные сервисы для проверки утечек:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              <strong>Have I Been Pwned</strong> (haveibeenpwned.com) - проверка
              email на участие в утечках
            </li>
            <li>
              <strong>LeakCheck</strong> - поиск ваших данных в утечках (email,
              телефон)
            </li>
            <li>
              Поиск по своему имени и телефону в Google - что находится в
              открытом доступе
            </li>
          </ul>
        </WarningBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как защитить свои данные
        </h2>

        <ol className="space-y-3 text-slate-700 list-decimal ml-6">
          <li>
            <strong>Ограничьте видимость профилей в соцсетях:</strong> Сделайте
            профили закрытыми, скройте дату рождения, место работы, номер
            телефона
          </li>
          <li>
            <strong>Не публикуйте лишнее:</strong> Билеты на самолёт (с
            номерами), фото документов, адреса, планы поездок
          </li>
          <li>
            <strong>Используйте разные email для разных целей:</strong> Один для
            банков, другой для соцсетей, третий для покупок
          </li>
          <li>
            <strong>Не используйте личную информацию в паролях:</strong> Имена,
            даты рождения, клички животных легко угадать
          </li>
          <li>
            <strong>Проверяйте настройки приватности:</strong> Регулярно
            пересматривайте, кто видит ваши посты и информацию
          </li>
          <li>
            <strong>Будьте осторожны с опросами и тестами:</strong> «Узнай свой
            эльфийский псевдоним» - это сбор данных для подбора паролей
          </li>
        </ol>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">Золотое правило</h3>
          <p className="text-emerald-800">
            Всё, что вы публикуете в интернете, остаётся там навсегда и может
            быть использовано против вас. Прежде чем что-то опубликовать,
            спросите себя: «Может ли это помочь мошеннику меня обмануть?»
          </p>
        </div>
      </div>
    </ArticleLayout>);

}