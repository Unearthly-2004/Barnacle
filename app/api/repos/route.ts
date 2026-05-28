import { NextRequest, NextResponse } from 'next/server'
import { coralQuery } from '@/lib/coral'
import { parseCoralTable } from '@/lib/parser'
import { QUERIES } from '@/lib/queries'
import type { Repo } from '@/types'

export async function GET(req: NextRequest) {
  try {
    const username = req.nextUrl.searchParams.get('username') || 'Unearthly-2004'
    const raw = await coralQuery(QUERIES.allRepos(username))
    const repos = parseCoralTable<Repo>(raw)
    return NextResponse.json({ repos })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
