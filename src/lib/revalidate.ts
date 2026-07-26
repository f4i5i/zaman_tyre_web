import { revalidatePath } from 'next/cache'

// Site-wide revalidation: 9 public pages, all fed by the same CMS content.
// Granular per-collection paths aren't worth the bookkeeping at this size.
export const revalidateSite = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // revalidatePath throws outside a request scope (e.g. during seed) — safe to ignore
  }
}
