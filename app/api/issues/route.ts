import { NextRequest, NextResponse } from 'next/server'
import { coralQuery } from '@/lib/coral'
import { parseCoralTable } from '@/lib/parser'
import { QUERIES } from '@/lib/queries'
import type { Issue } from '@/types'

export async function GET(req: NextRequest) {
  try {
    const owner = req.nextUrl.searchParams.get('owner') || 'Unearthly-2004'
    const repo = req.nextUrl.searchParams.get('repo')
    if (!repo) {
      return NextResponse.json(
        { error: 'repo query parameter is required' },
        { status: 400 }
      )
    }
    const raw = await coralQuery(QUERIES.openIssues(owner, repo))
    const issues = parseCoralTable<Issue>(raw)
    return NextResponse.json({ issues })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
