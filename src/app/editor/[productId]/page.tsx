import { redirect } from 'next/navigation'
import EditorShell from '@/components/editor/EditorShell'
import { CATALOG } from '@/lib/catalog-data'

export default async function EditorPage({
  params,
}: {
  params: Promise<{ productId: string }>
}) {
  const { productId } = await params

  // Resolve variant → product
  let product = null
  let variant = null
  for (const p of CATALOG) {
    const v = p.variants?.find((v) => v.id === productId)
    if (v) {
      product = p
      variant = v
      break
    }
  }

  if (!product || !variant) redirect('/productos')

  return <EditorShell product={product} variant={variant} />
}
