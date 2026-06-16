import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getPageNavigation } from '../data/navigation';
interface ArticleLayoutProps {
  title: string;
  children: React.ReactNode;
  currentPath: string;
}
export function ArticleLayout({
  title,
  children,
  currentPath
}: ArticleLayoutProps) {
  const { prev, next } = getPageNavigation(currentPath);
  return (
    <article className="max-w-3xl mx-auto px-4 py-8 lg:py-12">
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8">
        {title}
      </h1>

      <div className="prose prose-slate max-w-none">{children}</div>

      {/* Navigation */}
      <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between gap-4">
        {prev ?
        <Link
          to={prev.path}
          className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors group">
          
            <ChevronLeft
            size={20}
            className="text-slate-400 group-hover:text-slate-600" />
          
            <div className="text-left">
              <div className="text-xs text-slate-500">Предыдущая</div>
              <div className="text-sm font-medium text-slate-900">
                {prev.title}
              </div>
            </div>
          </Link> :

        <div />
        }

        {next &&
        <Link
          to={next.path}
          className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors group">
          
            <div className="text-right">
              <div className="text-xs text-slate-500">Следующая</div>
              <div className="text-sm font-medium text-slate-900">
                {next.title}
              </div>
            </div>
            <ChevronRight
            size={20}
            className="text-slate-400 group-hover:text-slate-600" />
          
          </Link>
        }
      </div>
    </article>);

}
export function WarningBox({ children }: {children: React.ReactNode;}) {
  return (
    <div className="my-6 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
      <div className="text-sm text-amber-900">{children}</div>
    </div>);

}
export function DangerBox({ children }: {children: React.ReactNode;}) {
  return (
    <div className="my-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
      <div className="text-sm text-red-900">{children}</div>
    </div>);

}
export function SafetyBox({ children }: {children: React.ReactNode;}) {
  return (
    <div className="my-6 p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg">
      <div className="text-sm text-emerald-900">{children}</div>
    </div>);

}