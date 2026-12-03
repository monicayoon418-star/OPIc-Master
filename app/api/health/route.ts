import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// Supabase 무료 플랜은 7일간 DB 요청이 없으면 프로젝트를 일시정지함.
// Vercel Cron이 하루 한 번 이 경로를 호출해 DB를 깨워 둔다 (vercel.json 참고).
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    await prisma.$queryRaw`SELECT 1`
    return NextResponse.json({ ok: true, at: new Date().toISOString() })
  } catch (e) {
    console.error('[health] DB ping failed', e)
    return NextResponse.json({ ok: false }, { status: 503 })
  }
}
