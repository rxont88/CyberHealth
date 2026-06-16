import React, { useEffect, useState } from 'react';
import { AlertCircle, FileText } from 'lucide-react';

interface Block {
  id: number;
  block_key: string | null;
  title: string | null;
  content: string | null;
  block_type: string;
  sort_order: number;
  updated: string | null;
}

interface PageData {
  id: number;
  slug: string;
  title: string | null;
  description: string | null;
  blocks: Block[];
}

interface CmsBlocksProps {
  pageSlug: string;
  fallback?: React.ReactNode;
  className?: string;
}

function clean(text: string | null | undefined): string {
  return (text || '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .trim();
}

function paragraphs(text: string | null | undefined): string[] {
  return clean(text)
    .split(/\n\s*\n/g)
    .map((p) => p.trim())
    .filter(Boolean);
}

function listItems(text: string | null | undefined): string[] {
  return clean(text)
    .split('\n')
    .map((item) => item.replace(/^[-*]\s*/, '').trim())
    .filter(Boolean);
}

function WarningContent({ content }: { content: string }) {
  const lines = clean(content).split('\n').map((l) => l.trim()).filter(Boolean);
  const bulletLines = lines.filter((l) => /^[-*]\s+/.test(l));

  if (bulletLines.length === lines.length && lines.length > 0) {
    return (
      <ul className="list-disc ml-5 space-y-1 text-sm text-amber-800">
        {bulletLines.map((line, idx) => (
          <li key={idx}>{line.replace(/^[-*]\s+/, '')}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className="space-y-2 text-sm text-amber-800">
      {paragraphs(content).map((p, idx) => (
        <p key={idx} className="whitespace-pre-wrap">{p}</p>
      ))}
    </div>
  );
}


function MixedContent({ content }: { content: string }) {
  const blocks = clean(content)
    .split(/\n\s*\n/g)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        const isList = lines.length > 0 && lines.every((line) => /^[-*]\s+/.test(line));

        if (isList) {
          return (
            <ul key={idx} className="list-disc ml-6 space-y-2 text-slate-700 leading-relaxed">
              {lines.map((line, itemIdx) => (
                <li key={itemIdx}>{line.replace(/^[-*]\s+/, '')}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-slate-700 leading-relaxed whitespace-pre-wrap">
            {block}
          </p>
        );
      })}
    </div>
  );
}

export function CmsBlocks({ pageSlug, fallback, className = '' }: CmsBlocksProps) {
  const [data, setData] = useState<PageData | null>(null);
  const [hasBlocks, setHasBlocks] = useState(false);

  useEffect(() => {
    const isPreview = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('cms_preview') === '1';
    const apiUrl = isPreview
      ? `/api/admin/cms/pages/${pageSlug}/blocks`
      : `/api/cms/pages/${pageSlug}/blocks`;

    fetch(apiUrl)
      .then((r) => {
        if (r.status === 404) return null;
        if (!r.ok) throw new Error('Ошибка сети');
        return r.json();
      })
      .then((d) => {
        if (d && d.blocks && d.blocks.length > 0) {
          setData(d);
          setHasBlocks(true);
        } else {
          setHasBlocks(false);
        }
      })
      .catch(() => {
        setHasBlocks(false);
      });
  }, [pageSlug]);

  if (!hasBlocks) {
    return <>{fallback}</>;
  }

  const firstType = data!.blocks[0]?.block_type || '';
  const shouldShowPageTitle = pageSlug !== 'home' && !['heading', 'h1'].includes(firstType);

  return (
    <div className={`space-y-6 ${className}`}>
      {shouldShowPageTitle && data!.title && (
        <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
          {data!.title}
        </h1>
      )}
      {data!.blocks.map((block) => (
        <BlockRenderer key={block.id} block={block} />
      ))}
    </div>
  );
}

function BlockRenderer({ block }: { block: Block }) {
  const type = block.block_type || 'text';
  const title = clean(block.title);
  const content = clean(block.content);

  if (type === 'section') {
    return (
      <section className="space-y-4">
        {title && (
          <h3 className="text-xl font-bold text-slate-900 mt-6">
            {title}
          </h3>
        )}
        <MixedContent content={content} />
      </section>
    );
  }

  if (type === 'heading' || type === 'h1') {
    return (
      <h1 className="text-3xl lg:text-4xl font-bold text-slate-900">
        {title || content}
      </h1>
    );
  }

  if (type === 'h2') {
    return (
      <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">
        {title || content}
      </h2>
    );
  }

  if (type === 'warning') {
    return (
      <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg">
        <h3 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
          <AlertCircle size={18} /> {title || 'Важно'}
        </h3>
        <WarningContent content={content} />
      </div>
    );
  }

  if (type === 'list') {
    const items = listItems(content);
    return (
      <div>
        {title && (
          <h3 className="text-lg font-bold text-slate-900 mb-3">{title}</h3>
        )}
        <ul className="list-disc ml-6 space-y-2 text-slate-700 leading-relaxed">
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (type === 'paragraph' || type === 'text') {
    // Защита от старых сохранений, где строка "## Заголовок" попала как обычный текст.
    if (!title && /^#{1,6}\s*/.test(block.content || '')) {
      const headingText = clean(block.content);
      return (
        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">
          {headingText}
        </h2>
      );
    }

    return (
      <div>
        {title && (
          <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        )}
        <div className="space-y-4">
          {paragraphs(content).map((p, i) => (
            <p key={i} className="text-slate-700 leading-relaxed whitespace-pre-wrap">
              {p}
            </p>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
        {title && (
          <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
            <FileText size={18} className="text-emerald-600" />
            {title}
          </h3>
        )}
        <div className="space-y-4">
          {paragraphs(content).map((p, i) => (
            <p key={i} className="text-slate-700 leading-relaxed whitespace-pre-wrap">
              {p}
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {title && <h3 className="font-bold text-slate-900 mb-2">{title}</h3>}
      <div className="space-y-4">
        {paragraphs(content).map((p, i) => (
          <p key={i} className="text-slate-700 leading-relaxed whitespace-pre-wrap">{p}</p>
        ))}
      </div>
    </div>
  );
}
