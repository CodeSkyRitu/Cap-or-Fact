import { NextRequest, NextResponse } from 'next/server';
// UI-only role gate for the demo. Replace with verified backend/session auth in production.
export function middleware(request:NextRequest){if(!request.cookies.get('capofact_demo_role'))return NextResponse.redirect(new URL('/login',request.url));return NextResponse.next()}
export const config={matcher:['/admin/:path*']};
