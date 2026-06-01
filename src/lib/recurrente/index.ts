import type { Order } from '@/types'

export interface RecurrenteCheckout {
  id: string
  url: string
  status: 'pending' | 'paid' | 'failed'
}

export interface RecurrenteVerification {
  id: string
  status: 'paid' | 'pending' | 'failed'
  amount: number
  currency: string
}

const MODE = process.env.RECURRENTE_MODE ?? 'mock'

export async function createCheckout(order: Order): Promise<RecurrenteCheckout> {
  if (MODE === 'mock') {
    await new Promise((r) => setTimeout(r, 400))
    return {
      id: `mock_${order.id.slice(0, 8)}`,
      url: `/checkout?demo=1`,
      status: 'pending',
    }
  }

  const res = await fetch('https://app.recurrente.com/api/checkouts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-PUBLIC-KEY': process.env.RECURRENTE_API_KEY!,
      'X-SECRET-KEY': process.env.RECURRENTE_SECRET_KEY!,
    },
    body: JSON.stringify({
      items: [
        {
          name: 'Pedido PictiFy',
          description: `Pedido #${order.id.slice(0, 8)}`,
          unit_amount: order.total_centavos,
          quantity: 1,
          currency: 'GTQ',
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/pedido/${order.id}?status=paid`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout?cancelled=1`,
    }),
  })

  if (!res.ok) throw new Error('Error creating Recurrente checkout')
  return res.json()
}

export async function verifyPayment(checkoutId: string): Promise<RecurrenteVerification> {
  if (MODE === 'mock' || checkoutId.startsWith('mock_')) {
    return {
      id: checkoutId,
      status: 'paid',
      amount: 0,
      currency: 'GTQ',
    }
  }

  const res = await fetch(`https://app.recurrente.com/api/checkouts/${checkoutId}`, {
    headers: {
      'X-PUBLIC-KEY': process.env.RECURRENTE_API_KEY!,
      'X-SECRET-KEY': process.env.RECURRENTE_SECRET_KEY!,
    },
  })

  if (!res.ok) throw new Error('Error verifying Recurrente payment')
  return res.json()
}
