import {
  ArticleLayout,
  DangerBox,
  SafetyBox } from
'../components/ArticleLayout';
export function Stealers() {
  return (
    <ArticleLayout
      title="Стиллеры (Stealers) - программы-воры"
      currentPath="/stealers">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Стиллер - это вредоносная программа, которая незаметно устанавливается
          на ваш компьютер или телефон. Она «высасывает» все сохранённые пароли
          из браузеров, файлы cookie (сессии), данные банковских карт, переписку
          из мессенджеров и даже криптовалютные кошельки. Всё это упаковывается
          в архив и отправляется мошеннику. Вы даже не заметите, что ваши данные
          утекли.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как распознать
        </h2>

        <p className="text-slate-700">
          Стиллеры маскируются под «кряки» для игр, «бесплатные программы»,
          «обновления», «скачать видео из ВК». Вы сами запускаете установщик - и
          заражаетесь.
        </p>

        <DangerBox>
          <strong>Популярные примеры стиллеров:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              <strong>Mamont:</strong> ворует SMS и деньги через поддельный
              Telegram
            </li>
            <li>
              <strong>ClayRat:</strong> крадёт всё подряд и рассылает себя по
              контактам
            </li>
            <li>
              <strong>RedLine:</strong> один из самых популярных стиллеров,
              который собирает пароли, куки, файлы
            </li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Что делать и как защититься
        </h2>

        <SafetyBox>
          <strong>Правила защиты:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Не скачивайте файлы с сомнительных сайтов (торренты, форумы,
              файлообменники).
            </li>
            <li>Установите антивирус (Kaspersky, Dr.Web).</li>
            <li>
              Используйте менеджер паролей - стиллеры часто не могут украсть
              пароли из зашифрованных хранилищ.
            </li>
            <li>
              Регулярно проверяйте активные сессии в соцсетях и завершайте
              подозрительные.
            </li>
          </ul>
        </SafetyBox>
      </div>
    </ArticleLayout>);

}