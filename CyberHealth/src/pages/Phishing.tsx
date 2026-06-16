import {
  ArticleLayout,
  WarningBox,
  DangerBox } from
'../components/ArticleLayout';
import { AlertTriangle } from 'lucide-react';
import { CmsBlocks } from '../components/CmsBlocks';
export function Phishing() {
  return (
    <ArticleLayout
      title="Фишинг и социальная инженерия"
      currentPath="/phishing">
      <CmsBlocks pageSlug="phishing" fallback={
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Фишинг - это обман, при котором мошенники выдают себя за доверенные
          организации или знакомых людей, чтобы выманить у вас пароли, данные
          карт или деньги. Социальная инженерия - это манипуляция, заставляющая
          вас действовать под давлением эмоций.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Как это работает
        </h2>

        <p className="text-slate-700">
          Мошенники создают поддельные сайты, письма или сообщения, которые
          выглядят как настоящие. Они могут притворяться:
        </p>

        <ul className="space-y-2 text-slate-700">
          <li className="flex items-start gap-2">
            <AlertTriangle
              size={20}
              className="text-amber-500 mt-1 flex-shrink-0" />
            
            <span>
              <strong>Банком или платёжной системой</strong> - просят
              «подтвердить операцию» или «разблокировать карту»
            </span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle
              size={20}
              className="text-amber-500 mt-1 flex-shrink-0" />
            
            <span>
              <strong>Службой поддержки соцсети</strong> - требуют «восстановить
              доступ» или «избежать блокировки»
            </span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle
              size={20}
              className="text-amber-500 mt-1 flex-shrink-0" />
            
            <span>
              <strong>Знакомым или родственником</strong> - пишут со взломанного
              аккаунта с просьбой о помощи
            </span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle
              size={20}
              className="text-amber-500 mt-1 flex-shrink-0" />
            
            <span>
              <strong>Государственными органами</strong> - угрожают штрафами или
              блокировкой счетов
            </span>
          </li>
        </ul>

        <DangerBox>
          <strong>Красные флаги фишинга:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Срочность и давление: «действуйте немедленно», «в течение часа»,
              «иначе заблокируем»
            </li>
            <li>Просьба перейти по ссылке и ввести пароль или данные карты</li>
            <li>
              Странный адрес отправителя или URL сайта (vk-security.ru вместо
              vk.com)
            </li>
            <li>Грамматические ошибки, странные формулировки</li>
            <li>Неожиданные сообщения о выигрышах, возвратах, штрафах</li>
          </ul>
        </DangerBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Примеры фишинга
        </h2>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Пример 1: Поддельное письмо от банка
          </p>
          <p className="text-sm text-slate-700 italic">
            «Уважаемый клиент! Обнаружена подозрительная операция по вашей карте
            на сумму 15 000 ₽. Для отмены перейдите по ссылке и подтвердите, что
            это не вы: [ссылка]»
          </p>
          <p className="text-sm text-red-600 mt-2">
            ⚠️ Банки никогда не просят подтверждать операции по ссылкам из писем
            или SMS
          </p>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Пример 2: Взломанный аккаунт друга
          </p>
          <p className="text-sm text-slate-700 italic">
            «Привет! Срочно нужна помощь, попал в сложную ситуацию. Можешь
            перевести 5000 на карту? Завтра верну»
          </p>
          <p className="text-sm text-red-600 mt-2">
            ⚠️ Всегда проверяйте такие просьбы звонком или личной встречей
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Фишинг через ботов и мини-приложения (Telegram, VK)
        </h2>

        <p className="text-slate-700">
          Вам приходит сообщение от «друга» (аккаунт взломан) или в популярном
          канале: «Проголосуй за мою дочку в конкурсе рисунков», «Участвуй в
          розыгрыше iPhone», «Получи бесплатный Telegram Premium», «Подтверди,
          что не бот». Вы переходите по ссылке, открывается бот или
          мини-приложение, которое просит авторизоваться через Telegram или VK.
          Вы вводите код - и мошенники получают доступ к вашему аккаунту.
        </p>

        <DangerBox>
          <strong>Как распознать:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>Просят ввести код из СМС или Telegram.</li>
            <li>
              Ссылка ведёт на странный адрес (не t.me, не vk.com, не ok.ru).
            </li>
            <li>
              Бот или приложение запрашивает права «на чтение сообщений» или
              «доступ к аккаунту».
            </li>
            <li>
              Вас торопят («осталось 10 минут», «голосование заканчивается»,
              «аккаунт заблокируют»).
            </li>
          </ul>
        </DangerBox>

        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
          <p className="text-sm font-semibold text-slate-900 mb-2">
            Типичная ситуация
          </p>
          <p className="text-sm text-slate-700 italic">
            Приходит сообщение: «Друг! Проголосуй за мою племянницу, ей не
            хватает 3 голосов до победы, помоги». Вы переходите по ссылке,
            открывается страница входа во ВКонтакте (подделка), вводите логин и
            пароль - аккаунт украден.
          </p>
          <p className="text-sm text-red-600 mt-2">
            ⚠️ Никогда не вводите код подтверждения в ботах и мини-приложениях.
            Официальные сервисы так не делают.
          </p>
        </div>

        <WarningBox>
          <strong>Как защититься:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Никогда не переходите по ссылкам из подозрительных сообщений
            </li>
            <li>
              Проверяйте URL сайта перед вводом данных (должен начинаться с
              https://)
            </li>
            <li>
              При звонке от «банка» или «поддержки» - положите трубку и
              перезвоните сами по официальному номеру
            </li>
            <li>
              Не вводите пароли и коды на сайтах, куда вас привела ссылка из
              письма или SMS
            </li>
            <li>Включите двухфакторную аутентификацию везде, где возможно</li>
          </ul>
        </WarningBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Социальная инженерия
        </h2>

        <p className="text-slate-700">
          Мошенники используют психологические приёмы, чтобы заставить вас
          действовать необдуманно:
        </p>

        <ul className="space-y-2 text-slate-700">
          <li>
            <strong>Страх:</strong> «Ваш счёт заблокируют», «Вас обвиняют в
            преступлении»
          </li>
          <li>
            <strong>Жадность:</strong> «Вы выиграли миллион», «Эксклюзивное
            предложение только сегодня»
          </li>
          <li>
            <strong>Любопытство:</strong> «Посмотрите, кто просматривал ваш
            профиль»
          </li>
          <li>
            <strong>Доверие:</strong> Выдают себя за знакомых, коллег,
            официальные службы
          </li>
          <li>
            <strong>Срочность:</strong> «Действуйте немедленно, иначе потеряете
            деньги»
          </li>
        </ul>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">
            Золотое правило безопасности
          </h3>
          <p className="text-emerald-800">
            Если вас торопят, пугают или обещают лёгкие деньги - это
            мошенничество. Остановитесь, проверьте информацию самостоятельно
            через официальные каналы.
          </p>
        </div>
        </div>
      } />
    </ArticleLayout>);

}