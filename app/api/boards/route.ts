import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const result = await query(
      'SELECT * FROM boards ORDER BY created_at ASC'
    );

    return NextResponse.json({ boards: result.rows });
  } catch (error) {
    console.error('Get boards error:', error);
    return NextResponse.json({ error: 'Failed to fetch boards' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO boards (title, description, position) VALUES ($1, $2, $3) RETURNING *',
      [name, description || '', 0]
    );

    return NextResponse.json({ board: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('Create board error:', error);
    return NextResponse.json({ error: 'Failed to create board' }, { status: 500 });
  }
}
