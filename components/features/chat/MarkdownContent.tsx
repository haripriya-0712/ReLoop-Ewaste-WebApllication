"use client";

import React from "react";
import Link from "next/link";

interface MarkdownContentProps {
  content: string;
  className?: string;
}

export function MarkdownContent({ content, className = "" }: MarkdownContentProps) {
  // Render lightweight, clean markdown lines
  const lines = content.split("\n");
  const renderedElements: React.ReactNode[] = [];

  let inList = false;
  let listItems: React.ReactNode[] = [];
  let listKey = 0;

  const flushList = () => {
    if (inList && listItems.length > 0) {
      renderedElements.push(
        <ul key={`ul-${listKey++}`} className="list-disc pl-5 space-y-1 my-2 text-charcoal-700">
          {listItems}
        </ul>
      );
      listItems = [];
      inList = false;
    }
  };

  const parseInline = (text: string): React.ReactNode[] => {
    // Basic regex parser for bold, code, links
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let keyIdx = 0;

    // Matches **bold**, `code`, [link](url)
    const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/;

    while (remaining) {
      const match = remaining.match(regex);
      if (!match) {
        parts.push(remaining);
        break;
      }

      const matchIndex = match.index!;
      if (matchIndex > 0) {
        parts.push(remaining.slice(0, matchIndex));
      }

      const token = match[0];

      if (token.startsWith("**") && token.endsWith("**")) {
        parts.push(
          <strong key={`b-${keyIdx++}`} className="font-bold text-charcoal-900">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith("`") && token.endsWith("`")) {
        parts.push(
          <code
            key={`c-${keyIdx++}`}
            className="px-1.5 py-0.5 rounded bg-sage-100 text-forest-800 text-[11px] font-mono border border-sage-200"
          >
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith("[") && token.includes("](")) {
        const linkMatch = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          const [, label, url] = linkMatch;
          const isInternal = url.startsWith("/");
          if (isInternal) {
            parts.push(
              <Link
                key={`l-${keyIdx++}`}
                href={url}
                className="text-forest-700 hover:text-forest-900 font-medium underline underline-offset-2"
              >
                {label}
              </Link>
            );
          } else {
            parts.push(
              <a
                key={`a-${keyIdx++}`}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest-700 hover:text-forest-900 font-medium underline underline-offset-2"
              >
                {label}
              </a>
            );
          }
        } else {
          parts.push(token);
        }
      }

      remaining = remaining.slice(matchIndex + token.length);
    }

    return parts;
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (!trimmed) {
      flushList();
      return;
    }

    if (trimmed.startsWith("### ")) {
      flushList();
      renderedElements.push(
        <h3 key={`h3-${idx}`} className="text-base font-display font-bold text-charcoal-900 mt-3 mb-1">
          {parseInline(trimmed.slice(4))}
        </h3>
      );
      return;
    }

    if (trimmed.startsWith("#### ")) {
      flushList();
      renderedElements.push(
        <h4 key={`h4-${idx}`} className="text-xs font-display font-bold uppercase tracking-wider text-forest-700 mt-2 mb-1">
          {parseInline(trimmed.slice(5))}
        </h4>
      );
      return;
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      inList = true;
      listItems.push(
        <li key={`li-${idx}`} className="text-xs leading-relaxed">
          {parseInline(trimmed.slice(2))}
        </li>
      );
      return;
    }

    if (/^\d+\.\s/.test(trimmed)) {
      flushList();
      const numMatch = trimmed.match(/^(\d+\.)\s(.*)/);
      if (numMatch) {
        renderedElements.push(
          <div key={`ol-${idx}`} className="flex items-start gap-2 my-1.5 text-xs text-charcoal-700 leading-relaxed">
            <span className="font-mono font-bold text-forest-700 select-none">{numMatch[1]}</span>
            <span>{parseInline(numMatch[2])}</span>
          </div>
        );
        return;
      }
    }

    flushList();
    renderedElements.push(
      <p key={`p-${idx}`} className="text-xs text-charcoal-800 leading-relaxed my-1.5">
        {parseInline(line)}
      </p>
    );
  });

  flushList();

  return <div className={`space-y-1 ${className}`}>{renderedElements}</div>;
}

