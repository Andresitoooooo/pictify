import AdminOrdersClient from '@/components/admin/AdminOrdersClient'

export const dynamic = 'force-dynamic'

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="px-6 md:px-12 py-6 border-b border-line bg-paper flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <span className="w-[10px] h-[10px] rounded-full bg-terra inline-block" style={{ boxShadow: '0 0 0 3px rgba(192,85,59,0.18)' }} />
          <span className="font-display font-semibold text-[20px]">PictiFy</span>
          <span className="font-body text-[11px] tracking-widest uppercase text-ink-soft bg-cream px-2 py-0.5 rounded-full border border-line">
            Admin
          </span>
        </div>
        <p className="text-[13px] text-ink-soft">Panel de operaciones · Fulfillment</p>
      </div>
      <main className="max-w-[1200px] mx-auto px-6 md:px-12 py-10">
        <h1 className="font-display font-semibold text-[32px] tracking-tight mb-8">
          Pedidos
        </h1>
        <AdminOrdersClient />
      </main>
    </div>
  )
}
