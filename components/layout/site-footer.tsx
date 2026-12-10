import { FooterView } from "@/components/layout/footer-view"
import { getMenuCategories } from "@/lib/categories"
import { env } from "@/lib/env"

// Server component: the categories come from the same tagged cache as the
// header's drawer (ADR 0003), so pages that render the footer stay static
async function SiteFooter() {
  return (
    <FooterView
      categories={await getMenuCategories()}
      adminDemo={Boolean(env.DEMO_ACCOUNT_PASSWORD)}
    />
  )
}

export { SiteFooter }
