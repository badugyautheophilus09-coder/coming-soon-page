import { NextRequest, NextResponse } from 'next/server'

// Mock database for demonstration
// In production, this would connect to a real email service like MailerLite, ConvertKit, etc.
const waitlistEmails: string[] = []

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    // Validate email
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Check if email already exists
    if (waitlistEmails.includes(email.toLowerCase())) {
      return NextResponse.json(
        { message: 'Email already registered' },
        { status: 409 }
      )
    }

    // Add to waitlist (in production, this would call your email service API)
    waitlistEmails.push(email.toLowerCase())

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // In production, you would integrate with services like:
    // - MailerLite: https://developers.mailerlite.com/docs
    // - ConvertKit: https://developers.convertkit.com/
    // - Mailchimp: https://mailchimp.com/developer/
    // - Resend: https://resend.com/docs

    console.log(`Email added to waitlist: ${email}`)
    console.log(`Total waitlist count: ${waitlistEmails.length}`)

    return NextResponse.json(
      { 
        message: 'Successfully joined waitlist',
        email: email,
        totalCount: waitlistEmails.length
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Waitlist API error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // For debugging purposes - remove in production
  return NextResponse.json({
    message: 'Waitlist API endpoint',
    totalCount: waitlistEmails.length,
    emails: waitlistEmails // Remove this in production
  })
}
