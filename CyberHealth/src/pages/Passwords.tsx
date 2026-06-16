import React, { useState } from 'react';
import {
  ArticleLayout,
  DangerBox,
  SafetyBox } from
'../components/ArticleLayout';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Copy,
  Check } from
'lucide-react';
export function Passwords() {
  const [testPassword, setTestPassword] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const checkPasswordStrength = (password: string) => {
    return {
      length: password.length >= 12,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      numbers: /[0-9]/.test(password),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
      noDictionary:
      password.length > 0 &&
      !/^(password|qwerty|admin|user|test|123456)/i.test(password)
    };
  };
  const generatePassword = () => {
    const length = 16;
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const all = uppercase + lowercase + numbers + special;
    let password = '';
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];
    for (let i = password.length; i < length; i++) {
      password += all[Math.floor(Math.random() * all.length)];
    }
    password = password.
    split('').
    sort(() => Math.random() - 0.5).
    join('');
    setGeneratedPassword(password);
    setCopied(false);
  };
  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const strength = checkPasswordStrength(testPassword);
  const allCriteriaMet = Object.values(strength).every((v) => v);
  return (
    <ArticleLayout
      title="Слабые пароли и отсутствие 2FA"
      currentPath="/passwords">
      
      <div className="space-y-6">
        <p className="text-lg text-slate-700 leading-relaxed">
          Пароль - это первая линия защиты ваших аккаунтов. Слабый пароль или
          его отсутствие делает взлом тривиальной задачей. Двухфакторная
          аутентификация (2FA) - это второй уровень защиты, который критически
          важен.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Почему слабые пароли опасны
        </h2>

        <DangerBox>
          <strong>Самые частые ошибки с паролями:</strong>
          <ul className="mt-2 space-y-1 ml-4 list-disc">
            <li>
              Использование простых паролей: 123456, password, qwerty, имя + год
              рождения
            </li>
            <li>Один и тот же пароль для всех сайтов и сервисов</li>
            <li>
              Пароли, содержащие личную информацию (дата рождения, имя питомца,
              номер телефона)
            </li>
            <li>Короткие пароли (менее 12 символов)</li>
            <li>Пароли без специальных символов и цифр</li>
          </ul>
        </DangerBox>

        <p className="text-slate-700">
          Мошенники используют автоматические программы, которые перебирают
          миллионы комбинаций в секунду. Простой пароль взламывается мгновенно.
          Если вы используете один пароль везде, то взлом одного сайта открывает
          доступ ко всем вашим аккаунтам.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Проверка паролей на сложность
        </h2>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Введите пароль для проверки
          </label>
          <input
            type="text"
            value={testPassword}
            onChange={(e) => setTestPassword(e.target.value)}
            placeholder="Введите пароль..."
            className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all font-mono" />
          

          <div className="mt-6 space-y-3">
            <CriteriaItem
              met={strength.length}
              text="Минимум 12-16 символов (чем длиннее, тем лучше)" />
            
            <CriteriaItem
              met={strength.uppercase && strength.lowercase}
              text="Комбинация заглавных и строчных букв" />
            
            <CriteriaItem
              met={strength.numbers && strength.special}
              text="Цифры и специальные символы" />
            
            <CriteriaItem
              met={strength.noDictionary}
              text="Не содержит словарных слов и личной информации" />
            
            <CriteriaItem
              met={testPassword.length > 0}
              text="Уникален для каждого сервиса"
              info />
            
            <CriteriaItem
              met={testPassword.length > 0 && !/(.)\1{2,}/.test(testPassword)}
              text="Не основан на предсказуемых шаблонах" />
            
          </div>

          {testPassword &&
          <div
            className={`mt-6 p-4 rounded-lg border ${allCriteriaMet ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
            
              <p
              className={`text-sm font-medium ${allCriteriaMet ? 'text-emerald-800' : 'text-red-800'}`}>
              
                {allCriteriaMet ?
              '✓ Пароль соответствует всем критериям безопасности' :
              '✗ Пароль не соответствует некоторым критериям'}
              </p>
            </div>
          }
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-slate-900">
            Генератор случайных паролей
          </h3>

          <div className="flex items-center gap-3">
            <input
              type="text"
              value={generatedPassword}
              readOnly
              placeholder="Нажмите на иконку для генерации пароля"
              className="flex-1 bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 font-mono" />
            

            <button
              onClick={generatePassword}
              className="p-3 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded-lg transition-colors"
              title="Сгенерировать новый пароль">
              
              <RefreshCw className="w-5 h-5 text-emerald-700" />
            </button>

            <button
              onClick={copyToClipboard}
              disabled={!generatedPassword}
              className={`p-3 border rounded-lg transition-colors ${generatedPassword ? 'bg-emerald-100 hover:bg-emerald-200 border-emerald-300' : 'bg-slate-100 border-slate-200 cursor-not-allowed'}`}
              title="Скопировать пароль">
              
              {copied ?
              <Check className="w-5 h-5 text-emerald-700" /> :

              <Copy
                className={`w-5 h-5 ${generatedPassword ? 'text-emerald-700' : 'text-slate-400'}`} />

              }
            </button>
          </div>

          {generatedPassword &&
          <p className="mt-3 text-sm text-slate-600">
              Сгенерирован безопасный пароль длиной 16 символов
            </p>
          }
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Менеджеры паролей
        </h2>

        <p className="text-slate-700">
          Запомнить десятки сложных уникальных паролей невозможно. Используйте
          менеджер паролей - программу, которая безопасно хранит все ваши пароли
          и генерирует новые.
        </p>

        <ul className="space-y-2 text-slate-700">
          <li>
            <strong>1Password</strong> - платный, очень надёжный, удобный
          </li>
          <li>
            <strong>Bitwarden</strong> - бесплатный, с открытым исходным кодом
          </li>
          <li>
            <strong>Встроенные менеджеры</strong> - в браузерах Chrome, Safari,
            Firefox (базовая защита)
          </li>
        </ul>

        <p className="text-slate-700 mt-4">
          С менеджером паролей вам нужно запомнить только один мастер-пароль.
          Все остальные будут сложными, уникальными и автоматически заполняться.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Двухфакторная аутентификация (2FA)
        </h2>

        <p className="text-slate-700">
          2FA - это второй уровень защиты. Даже если мошенник узнает ваш пароль,
          он не сможет войти без второго фактора (код из приложения, SMS или
          аппаратный ключ).
        </p>

        <SafetyBox>
          <strong>Типы 2FA (от самого надёжного к менее надёжному):</strong>
          <ul className="mt-2 space-y-1 ml-4 list-decimal">
            <li>
              <strong>Аппаратные ключи</strong> (YubiKey, Titan) - физическое
              устройство, максимальная защита
            </li>
            <li>
              <strong>Приложения-аутентификаторы</strong> (Google Authenticator,
              Authy, Microsoft Authenticator) - генерируют коды офлайн
            </li>
            <li>
              <strong>SMS-коды</strong> - удобно, но уязвимо к перехвату
              SIM-карты
            </li>
          </ul>
        </SafetyBox>

        <h2 className="text-2xl font-bold text-slate-900 mt-8">
          Где обязательно включить 2FA
        </h2>

        <ul className="space-y-2 text-slate-700">
          <li>✅ Электронная почта (Gmail, Mail.ru, Yandex)</li>
          <li>✅ Банковские приложения и онлайн-банкинг</li>
          <li>✅ Социальные сети (ВКонтакте, Telegram, Одноклассники)</li>
          <li>✅ Облачные хранилища (Google Drive, Яндекс.Диск, iCloud)</li>
          <li>✅ Платёжные системы и криптовалютные кошельки</li>
        </ul>

        <DangerBox>
          <strong>Важно:</strong> Сохраните резервные коды восстановления 2FA в
          надёжном месте (не на телефоне). Если потеряете доступ к
          приложению-аутентификатору, эти коды помогут восстановить доступ к
          аккаунту.
        </DangerBox>

        <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 mt-8">
          <h3 className="font-bold text-emerald-900 mb-3">Действуйте сейчас</h3>
          <ol className="text-emerald-800 space-y-2 list-decimal ml-6">
            <li>Установите менеджер паролей</li>
            <li>Смените все слабые и повторяющиеся пароли на уникальные</li>
            <li>Включите 2FA на всех важных аккаунтах</li>
            <li>Сохраните резервные коды в надёжном месте</li>
          </ol>
        </div>
      </div>
    </ArticleLayout>);

}
function CriteriaItem({
  met,
  text,
  info




}: {met: boolean;text: string;info?: boolean;}) {
  return (
    <div className="flex items-start gap-3">
      {info ?
      <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" /> :
      met ?
      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" /> :

      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
      }
      <span className={`text-sm ${met ? 'text-slate-700' : 'text-slate-500'}`}>
        {text}
      </span>
    </div>);

}