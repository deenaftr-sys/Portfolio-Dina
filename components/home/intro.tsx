import { FadeUp, ScrollWords } from '@/components/reveal'
import { RoundButton } from '@/components/round-button'
import { homeContent } from '@/lib/site'

export function Intro() {
  const { label, text, button } = homeContent.howIWork

  return (
    <section className="gutter py-32 tablet:py-48">
      <div className="mx-auto flex max-w-[1760px] flex-col gap-16 tablet:flex-row tablet:gap-24">
        <div className="min-w-0 flex-1">
          <FadeUp>
            <h2 className="type-label mb-8">{label}</h2>
          </FadeUp>
          <ScrollWords text={text} className="type-title-48" />
        </div>
        <div className="shrink-0 tablet:w-44 tablet:pt-40">
          <RoundButton {...button} className="[&_a]:size-44" />
        </div>
      </div>
    </section>
  )
}
