import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

function isValidEmail(email: any) {
  if (typeof email !== "string") return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const supabase = supabaseUrl && supabaseServiceRoleKey ? createClient(supabaseUrl, supabaseServiceRoleKey) : null

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const destination = process.env.CONTACT_EMAIL || "gumpulagnanadeep@gmail.com"

    if (supabase) {
      const { error: dbError } = await supabase.from("contact_submissions").insert([
        {
          name,
          email,
          subject,
          message,
          created_at: new Date().toISOString(),
          status: "new",
        },
      ])

      if (dbError) {
        console.error("Database logging failed:", dbError)
      }
    } else {
      console.warn("Supabase env vars are missing, skipping submission storage")
    }

    const resendApiKey = process.env.RESEND_API_KEY
    if (!resendApiKey) {
      return NextResponse.json(
        { error: "Missing RESEND_API_KEY. Add it to .env.local to enable email sending." },
        { status: 500 }
      )
    }

    try {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || "onboarding@resend.dev",
          to: destination,
          replyTo: email,
          subject: `Portfolio Contact: ${subject}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px;">
              <h2 style="color: #333;">New Contact Form Submission</h2>
              <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px;">
                <p><strong>Name:</strong> ${String(name)}</p>
                <p><strong>Email:</strong> ${String(email)}</p>
                <p><strong>Subject:</strong> ${String(subject)}</p>
                <p><strong>Message:</strong></p>
                <p style="white-space: pre-wrap;">${String(message)}</p>
              </div>
              <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
              <p style="color: #999; font-size: 12px;">This message was sent from your portfolio contact form.</p>
            </div>
          `,
        }),
      })

      if (!emailResponse.ok) {
        const errorText = await emailResponse.text()
        console.error("Email sending failed:", errorText)
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
      }
    } catch (emailError) {
      console.error("Email service error:", emailError)
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
    }

    return NextResponse.json(
      { message: "Message sent successfully. I'll get back to you soon!" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error handling contact form:", error)
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 })
  }
}
