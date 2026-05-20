# Supabase Email Setup Guide for Gnanadeep Studio

This guide explains how to configure Supabase for handling contact form emails in your portfolio.

## Overview

Your contact page now uses **Supabase** to:
1. Store contact form submissions in a database table
2. Send emails using **Resend** email service
3. Provide a complete audit trail of all contact inquiries

## Step-by-Step Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Choose a database password (save it securely)
5. Select your preferred region
6. Wait for the project to initialize

### 2. Get Your Supabase Credentials

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

### 3. Create the Contact Submissions Table

1. In Supabase, go to **SQL Editor**
2. Click **New Query**
3. Run this SQL:

```sql
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from authenticated users or service role
CREATE POLICY "Allow inserts from service role" ON contact_submissions
  FOR INSERT
  WITH CHECK (true);
```

### 4. Set Up Resend for Email (Recommended)

**Option A: Using Resend (Easiest)**

1. Go to [resend.com](https://resend.com)
2. Sign up for a free account
3. Get your **API Key** from the dashboard
4. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_your_api_key_here
   EMAIL_FROM=noreply@yourdomain.com
   EMAIL_FROM_NAME=Gnanadeep Studio
   ```

**Option B: Using Supabase Email**

1. In Supabase, go to **Authentication** → **Email Templates**
2. Configure your sender email
3. Update the contact API to use `@supabase/supabase-js` email functions

### 5. Update Environment Variables

Create `.env.local` in your project root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Email (Resend)
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=noreply@yourdomain.com
EMAIL_FROM_NAME=Gnanadeep Studio

# Your contact email
CONTACT_EMAIL=gumpulagnanadeep@gmail.com
```

### 6. Install Dependencies

Run this command to install Supabase client:

```bash
npm install @supabase/supabase-js
# or
pnpm add @supabase/supabase-js
```

If using Resend, no additional install needed (we use fetch API).

### 7. Test the Contact Form

1. Start your development server: `npm run dev`
2. Go to `/contact` page
3. Fill out the form and submit
4. Check:
   - Your email inbox for the submission notification
   - Supabase Dashboard → **Table Editor** → `contact_submissions` for the stored data

## How It Works

### Contact Form Flow

```
User fills form → Frontend sends POST to /api/contact
                     ↓
    API validates email and required fields
                     ↓
    Supabase stores submission in database ✓
                     ↓
    Resend sends email notification to CONTACT_EMAIL ✓
                     ↓
    Frontend shows success toast message
```

### File Changes Made

- **`app/api/contact/route.ts`** - Updated to use Supabase + Resend
- **`.env.local.example`** - Updated with Supabase and Resend variables
- **`about/page.tsx`** - Updated with your actual bio from documentation
- **Contact submissions are now tracked** in your Supabase database

## Viewing Submissions

### In Supabase Dashboard

1. Go to your Supabase project
2. Click **Table Editor**
3. Select `contact_submissions` table
4. View all contact form submissions with timestamps

### Query Recent Submissions (SQL)

```sql
SELECT * FROM contact_submissions 
ORDER BY created_at DESC 
LIMIT 10;
```

## Troubleshooting

### Email not sending?

- Check `RESEND_API_KEY` is correct in `.env.local`
- Verify `EMAIL_FROM` domain is verified in Resend
- Check browser console for API errors
- Check terminal logs: `npm run dev`

### Submissions not saving?

- Verify Supabase credentials in `.env.local`
- Check Supabase project is active
- Ensure `contact_submissions` table exists
- Check Row Level Security policies

### Connection errors?

- Verify `NEXT_PUBLIC_SUPABASE_URL` format: `https://xxxx.supabase.co`
- Check internet connection
- Restart dev server: `npm run dev`

## Security Notes

- **Service Role Key**: Only use `SUPABASE_SERVICE_ROLE_KEY` on the server (never expose to frontend)
- **Anon Key**: `NEXT_PUBLIC_SUPABASE_ANON_KEY` is safe to expose (prefixed with `NEXT_PUBLIC_`)
- **Email validation**: Always validate on both frontend and backend
- **Rate limiting**: Consider adding rate limiting to prevent spam

## Next Steps

1. Set up email notifications to your Slack or Discord
2. Create an admin dashboard to view and manage submissions
3. Add auto-reply emails to confirm receipt
4. Set up backup/export of contact submissions
5. Add spam detection using AI

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [Resend Email Docs](https://resend.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Environment Variables in Next.js](https://nextjs.org/docs/basic-features/environment-variables)

## Support

For issues or questions:
1. Check Supabase logs: Project → Logs
2. Check Resend dashboard for email delivery status
3. Review browser console for client-side errors
4. Check terminal output for server errors
