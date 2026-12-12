/*
# Create contact_submissions table

1. New Tables
- `contact_submissions`
- `id` (uuid, primary key, auto-generated)
- `name` (text, not null) - visitor's name from the contact form
- `business_name` (text, nullable) - optional business name
- `phone` (text, nullable) - optional phone / WhatsApp number
- `email` (text, not null) - visitor's email for reply
- `interest` (text, not null) - which Cubiks product/service they asked about
- `message` (text, not null) - the message body
- `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `contact_submissions`.
- Grant INSERT to `anon` and `authenticated` (public contact form, no sign-in in this app).
- INSERT-only policy: visitors can submit, nobody can read or modify submissions through the public API.
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  business_name text,
  phone text,
  email text NOT NULL,
  interest text NOT NULL DEFAULT 'General enquiry',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_submissions TO anon, authenticated;
GRANT SELECT ON contact_submissions TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a contact enquiry" ON contact_submissions;
CREATE POLICY "Anyone can submit a contact enquiry"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (true);
