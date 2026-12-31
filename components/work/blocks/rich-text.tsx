import type { Paragraph, Run } from '@/lib/site'
import { cn } from '@/lib/utils'

function RunText({ run }: { run: Run }) {
  if (typeof run === 'string') return run
  return (
    <span
      className={cn(
        run.italic && 'italic',
        run.bold && 'font-semibold tablet:font-normal',
        run.emphasis && 'text-emphasis',
      )}
    >
      {run.text}
    </span>
  )
}

/** Paragraphs separated by one blank line; "\n" inside a string is a line break. */
export function RichText({
  paragraphs,
  className,
}: {
  paragraphs: Paragraph[]
  className: string
}) {
  return (
    <div className={cn('whitespace-pre-line break-words [&>p+p]:mt-[1.5em]', className)}>
      {paragraphs.map((paragraph, i) => (
        <p key={i}>
          {(Array.isArray(paragraph) ? paragraph : [paragraph]).map((run, j) => (
            <RunText key={j} run={run} />
          ))}
        </p>
      ))}
    </div>
  )
}
