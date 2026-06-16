import { Link } from 'react-router-dom';
import {
  Plus,
  AlertTriangle,
  Lock,
  Eye,
  CreditCard,
  CheckCircle2,
  ArrowRight } from
'lucide-react';
import { motion } from 'framer-motion';
const blockData = [
{
  id: 'block-1',
  title: 'Как обманывают',
  description:
  'Узнайте о современных методах мошенничества: фишинг, дипфейки, QR-коды',
  icon: AlertTriangle,
  color: 'bg-red-500',
  path: '/phishing'
},
{
  id: 'block-2',
  title: 'Ваши уязвимости',
  description: 'Поймите, какие ваши данные находятся под угрозой и почему',
  icon: Eye,
  color: 'bg-orange-500',
  path: '/passwords'
},
{
  id: 'block-3',
  title: 'Как проникают',
  description:
  'Изучите способы взлома: вредоносные ссылки, кража сессий, поддельные расширения',
  icon: Lock,
  color: 'bg-amber-500',
  path: '/malicious-links'
},
{
  id: 'block-4',
  title: 'Что забирают',
  description:
  'Узнайте, как мошенники крадут деньги и используют ваши аккаунты',
  icon: CreditCard,
  color: 'bg-purple-500',
  path: '/money-theft'
},
{
  id: 'block-5',
  title: 'Как защититься',
  description:
  'Практические инструкции и чек-листы для защиты ваших аккаунтов',
  icon: CheckCircle2,
  color: 'bg-emerald-500',
  path: '/quick-guide'
}];

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 lg:py-24">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6
          }}
          className="text-center">
          
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="bg-emerald-500 p-3 rounded-xl">
              <Plus className="text-white" size={40} strokeWidth={4} />
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
            Cyber Health
          </h1>

          <p className="text-xl lg:text-2xl text-slate-600 mb-4 max-w-3xl mx-auto">
            Ваш путеводитель по цифровой безопасности
          </p>

          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            Узнайте, как мошенники обманывают людей в интернете и как защитить
            себя, свои деньги и личные данные. Простые инструкции без
            технического жаргона.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quick-guide"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition-colors">
              
              Инструкция за 5 минут
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/hacked-account"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold border-2 border-slate-200 rounded-lg hover:border-slate-300 transition-colors">
              
              Меня уже взломали
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Blocks Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-16 lg:pb-24">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
          Что вы узнаете
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blockData.map((block, index) => {
            const Icon = block.icon;
            return (
              <motion.div
                key={block.id}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}>
                
                <Link
                  to={block.path}
                  className="block h-full p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg hover:border-emerald-300 transition-all group">
                  
                  <div
                    className={`${block.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    
                    <Icon className="text-white" size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {block.title}
                  </h3>

                  <p className="text-slate-600 text-sm">{block.description}</p>
                </Link>
              </motion.div>);

          })}
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-6xl mx-auto px-4 pb-16 lg:pb-24">
        <div className="bg-slate-900 rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Нужна помощь прямо сейчас?
          </h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Если вы подозреваете, что ваш аккаунт взломан или вы стали жертвой
            мошенников, действуйте немедленно
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/hacked-account"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors">
              
              Что делать, если взломали
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition-colors">
              
              Полезные ресурсы
            </Link>
          </div>
        </div>
      </section>
    </div>);

}