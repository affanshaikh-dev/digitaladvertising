import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { CONTACT_INFO, SITE_NAME, SITE_URL } from '@/lib/seo'

function buildMarkdownResponse(pathname: string) {
  const header = [
    `# ${SITE_NAME}`,
    ``,
    `> Digital printing, large-format outdoor advertising, LED signage, and physical branding solutions (${SITE_URL}).`,
    ``,
    `- **Phone**: ${CONTACT_INFO.phone}`,
    `- **Email**: ${CONTACT_INFO.email}`,
    `- **Address**: ${CONTACT_INFO.streetAddress}, ${CONTACT_INFO.city} - ${CONTACT_INFO.postalCode}, ${CONTACT_INFO.country}`,
    `- **Requested Path**: ${pathname}`,
    ``,
  ]

  const sections: Record<string, string[]> = {
    '/': [
      `## Core Services`,
      `- **Digital Printing**: Flex Printing, Star Flex, Vinyl, Eco-Solvent, UV Eco, High-Resolution Digital Printing`,
      `- **Display & Branding**: Standees, Roll-Up Standees, Outdoor Branding, Shop Branding, Event Branding, Hoardings & Banners`,
      ``,
      `## Industries Served`,
      `- Real Estate, Retail & Showrooms, Events & Exhibitions, Corporate, Restaurants & Hospitality, Education, Healthcare`,
      ``,
      `## Key Links`,
      `- [Services](${SITE_URL}/services)`,
      `- [Industries](${SITE_URL}/industries)`,
      `- [Projects](${SITE_URL}/projects)`,
      `- [Machines](${SITE_URL}/machines)`,
      `- [About Us](${SITE_URL}/about)`,
      `- [Get a Quote](${SITE_URL}/get-a-quote)`,
      `- [Contact](${SITE_URL}/contact)`,
      `- [Privacy Policy](${SITE_URL}/privacy)`,
      `- [Terms & Conditions](${SITE_URL}/terms)`,
    ],
  }

  const body = [...header, ...(sections[pathname] ?? sections['/'])].join('\n')

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Serve Markdown representation when an agent explicitly requests Accept: text/markdown
  if (
    request.method === 'GET' &&
    !pathname.startsWith('/admin') &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/.well-known') &&
    pathname !== '/robots.txt' &&
    pathname !== '/sitemap.xml' &&
    pathname !== '/llms.txt'
  ) {
    const accept = request.headers.get('accept') || ''
    if (accept.includes('text/markdown')) {
      return buildMarkdownResponse(pathname)
    }
  }

  // FAST PATH: Skip auth check entirely for non-admin routes
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next()
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://placeholder.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder',
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isLoginPage = pathname === '/admin/login'

  // If trying to access protected admin route without user, redirect to login
  if (!isLoginPage && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin/login'
    return NextResponse.redirect(url)
  }

  // If signed-in user visits /admin/login, redirect to /admin dashboard
  if (isLoginPage && user) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/).*)'],
}
