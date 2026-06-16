import React, { useEffect, useState } from 'react';
import { ExternalLink, Newspaper, Shield, AlertCircle } from 'lucide-react';

interface Section {
  subtitle: string;
  details: string;
}

interface Article {
  id: number;
  title: string;
  image: string;
  url: string;
  updated: string;
  status: string;
  sections: Section[];
}

export function SecurityNews() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/articles')
      .then((r) => {
        if (!r.ok) throw new Error('Ошибка сети');
        return r.json();
      })
      .then((data) => {
        setArticles(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setError(
          'Не удалось загрузить новости. Убедитесь, что сервер парсера запущен: cd server && python main.py'
        );
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center text-slate-500">
        Загрузка новостей...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="p-6 bg-red-50 border border-red-200 rounded-xl flex items-start gap-4">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={24} />
          <div>
            <h3 className="font-bold text-red-900 mb-1">Ошибка подключения</h3>
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-emerald-500 p-2 rounded-lg">
          <Newspaper className="text-white" size={24} />
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold text-slate-900">
          Новости безопасности
        </h1>
      </div>

      <p className="text-lg text-slate-600 mb-8">
        Актуальные материалы по кибербезопасности, собранные автоматическим парсером. Все статьи проходят модерацию в админ-панели перед публикацией.
      </p>

      {articles.length === 0 ? (
        <div className="p-8 bg-white border border-slate-200 rounded-xl text-center">
          <Shield className="mx-auto text-slate-300 mb-3" size={48} />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            Пока нет одобренных статей
          </h3>
          <p className="text-slate-500 mb-4">
            Воспользуйтесь админ-панелью, чтобы спарсить статьи и одобрить их для публикации.
          </p>
          <a
            href="http://127.0.0.1:8000/admin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
          >
            Открыть админ-панель <ExternalLink size={16} />
          </a>
        </div>
      ) : (
        <div className="space-y-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-emerald-300 hover:shadow-md transition-all"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h2 className="text-xl font-bold text-slate-900">
                    {art.title}
                  </h2>
                  {art.url && art.url !== 'manual' && (
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-emerald-600 transition-colors flex-shrink-0 mt-1"
                      title="Открыть оригинал"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                  <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md font-medium">
                    Одобрено
                  </span>
                  {art.updated && <span>Обновлено: {art.updated}</span>}
                </div>

                <div className="space-y-4">
                  {art.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="pl-4 border-l-2 border-emerald-200"
                    >
                      <h3 className="text-sm font-semibold text-emerald-800 mb-1">
                        {sec.subtitle}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {sec.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-10 p-6 bg-slate-50 border border-slate-200 rounded-xl">
        <p className="text-sm text-slate-600">
          Статьи собираются автоматическим парсером и проходят предварительную модерацию перед публикацией.
        </p>
      </div>
    </div>
  );
}
