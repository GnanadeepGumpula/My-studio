# ⚡ Supabase Email - Quick Start (5 Minutes)

## 📦 Step 1: Install Package
```bash
pnpm install @supabase/supabase-js
```

## 🔐 Step 2: Get Credentials

### From Supabase (2 minutes)
1. Go to [supabase.com](https://supabase.com) → Create Project
2. Dashboard → Settings → API
3. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`  
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

### From Resend (1 minute)
1. Go to [resend.com](https://resend.com) → Sign Up (FREE)
2. Dashboard → API Keys
3. Copy → `RESEND_API_KEY`

## 📝 Step 3: Create `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
EMAIL_FROM=noreply@yourdomain.com
EMAIL_FROM_NAME=Gnanadeep Studio
CONTACT_EMAIL=gumpulagnanadeep@gmail.com
```

## 🗄️ Step 4: Create Database Table (1 minute)

In Supabase → SQL Editor → New Query → Paste:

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

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow inserts from service role" ON contact_submissions
  FOR INSERT
  WITH CHECK (true);
```

## ✅ Step 5: Test

```bash
pnpm dev
# Visit http://localhost:3000/contact
# Submit a test message
# Check email inbox
# View in Supabase: Table Editor → contact_submissions
```

## 🎉 Done!

Your contact form now:
- ✅ Sends emails via Resend
- ✅ Stores submissions in Supabase
- ✅ Has complete audit trail
- ✅ Scales automatically

## 📊 Monitoring

### Check Email Status
→ Resend Dashboard → Emails tab

### Check Submissions
→ Supabase Dashboard → Table Editor → contact_submissions

### Check Logs
→ Supabase Dashboard → Logs → API Requests

---

**Total Setup Time**: ~5 minutes  
**Cost**: FREE (both Resend and Supabase have generous free tiers)
