import { NextResponse } from 'next/server';
import { env } from '@/lib/env';

// Short link for delivery messages: semperfimedia.llc/review opens the Google review form.
export function GET() {
  return NextResponse.redirect(env.gbp.reviewUrl, 307);
}
