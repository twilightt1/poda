import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

const contactSchema = z.object({
  name: z.string().min(2, 'Tên phải có ít nhất 2 ký tự').max(80),
  email: z.string().email('Email không hợp lệ').max(120),
  company: z.string().max(120).optional().nullable(),
  subject: z.string().min(3, 'Chủ đề quá ngắn').max(150),
  message: z.string().min(10, 'Nội dung phải có ít nhất 10 ký tự').max(3000),
  budget: z.string().max(60).optional().nullable(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: parsed.error.flatten().fieldErrors,
          message: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.',
        },
        { status: 422 }
      )
    }

    // Basic spam guard: reject messages that look like spam
    const text = `${parsed.data.subject} ${parsed.data.message}`.toLowerCase()
    if (/viagra|casino|crypto airdrop/i.test(text) && text.length > 400) {
      return NextResponse.json(
        { ok: false, message: 'Tin nhắn bị đánh dấu là spam.' },
        { status: 400 }
      )
    }

    const saved = await db.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company ?? null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        budget: parsed.data.budget ?? null,
      },
    })

    return NextResponse.json({
      ok: true,
      id: saved.id,
      message: 'Cảm ơn bạn! Tin nhắn đã được ghi nhận. Tôi sẽ phản hồi trong vòng 24 giờ.',
    })
  } catch (err) {
    console.error('[contact] error', err)
    return NextResponse.json(
      { ok: false, message: 'Đã có lỗi xảy ra. Vui lòng thử lại sau.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const messages = await db.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: {
        id: true,
        name: true,
        subject: true,
        email: true,
        createdAt: true,
        read: true,
      },
    })
    return NextResponse.json({ ok: true, count: messages.length, messages })
  } catch (err) {
    console.error('[contact list] error', err)
    return NextResponse.json({ ok: true, count: 0, messages: [] })
  }
}
