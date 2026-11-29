import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = React.memo(
  ({ latex, displayMode = false, className = '' }) => {
    const html = useMemo(() => {
      try {
        return katex.renderToString(latex, {
          displayMode,
          throwOnError: false,
          strict: 'ignore',
          trust: true,
        });
      } catch {
        return latex;
      }
    }, [latex, displayMode]);

    return (
      <span
        className={className}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
);

MathBlock.displayName = 'MathBlock';

interface Segment {
  type: 'text' | 'inline' | 'block';
  content: string;
}

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuffer = '';

  const flushText = () => {
    if (textBuffer.length > 0) {
      segments.push({ type: 'text', content: textBuffer });
      textBuffer = '';
    }
  };

  while (i < input.length) {
    // Handle escaped dollar \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuffer += '$';
      i += 2;
      continue;
    }

    // Handle block math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const closeIdx = input.indexOf('$$', i + 2);
      if (closeIdx !== -1) {
        flushText();
        segments.push({
          type: 'block',
          content: input.slice(i + 2, closeIdx).trim(),
        });
        i = closeIdx + 2;
        continue;
      }
    }

    // Handle inline math $...$
    if (input[i] === '$') {
      const closeIdx = input.indexOf('$', i + 1);
      if (closeIdx !== -1) {
        const inner = input.slice(i + 1, closeIdx);
        if (inner.length > 0 && !inner.includes('\n\n')) {
          flushText();
          segments.push({
            type: 'inline',
            content: inner,
          });
          i = closeIdx + 1;
          continue;
        }
      }
    }

    textBuffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = React.memo(({ text, className = '' }) => {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
        }
        if (seg.type === 'block') {
          return (
            <span key={idx} className="my-2 block overflow-x-auto text-center">
              <MathBlock latex={seg.content} displayMode={true} />
            </span>
          );
        }
        return <MathBlock key={idx} latex={seg.content} displayMode={false} />;
      })}
    </span>
  );
});

MathText.displayName = 'MathText';
