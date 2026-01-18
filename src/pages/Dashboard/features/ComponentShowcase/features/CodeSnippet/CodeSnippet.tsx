import { useClipboard } from '@/hooks/useClipboard'
import { Card } from '@/components/layout/Card/Card'
import { Button } from '@/components/forms/Button/Button'

interface CodeSnippetProps {
  code: string
  language?: string
}

export function CodeSnippet({ code, language = 'tsx' }: CodeSnippetProps) {
  const { hasCopied, copy } = useClipboard()

  return (
    <Card variant="outlined" padding="none" className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)] px-[var(--spacing-4)] py-[var(--spacing-2)]">
        <span className="text-[var(--text-xs)] font-[var(--font-medium)] text-[var(--color-text-secondary)] uppercase">
          {language}
        </span>
        <Button variant="ghost" size="sm" onClick={() => copy(code)}>
          {hasCopied ? (
            <>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              Copy
            </>
          )}
        </Button>
      </div>
      <pre className="overflow-x-auto p-[var(--spacing-4)] text-[var(--text-sm)] font-[var(--font-mono)]">
        <code>{code}</code>
      </pre>
    </Card>
  )
}
