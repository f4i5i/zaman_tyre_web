import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

// Renders Payload lexical richText fields with site typography.
export function RichText({ data }: { data: unknown }) {
  if (!data) return null
  return (
    <div className="prose-invert text-muted space-y-4 leading-relaxed [&_a]:text-accent [&_strong]:text-white">
      <LexicalRichText data={data as SerializedEditorState} />
    </div>
  )
}
