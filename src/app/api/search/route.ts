import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const query = searchParams.get('q')
  const page = searchParams.get('page') || '1'

  if (!query) {
    return NextResponse.json({ error: 'No query provided' }, { status: 400 })
  }

  try {
    const res = await fetch(
      `https://api.consumet.org/anime/animekai/${query}?page=${page}`
    )
    console.log("STATUS:", res.status)

  if (!res.ok) {
    throw new Error("API failed")
  }

    const data = await res.json()

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}