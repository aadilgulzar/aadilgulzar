# Aadil Gulzar – Learning Hub

A responsive front-end starter for an education, tutoring, mentorship and career-development platform.

## What is included now
- Responsive landing page and navigation
- Public course catalogue layout with search and category filter
- Student / mentor join form UI
- Supabase phone OTP integration scaffold
- Admin email/password sign-in with a database role check
- Supabase database schema and row-level security policies
- Netlify-ready static site

## Important: what still needs provider setup
The included project is a professional starter, not a fully operational commercial platform yet. Real OTP delivery, user profiles, course uploads, private premium lesson delivery, payments/refunds, live classes, teacher booking calendars, Telegram links, analytics and a complete content-management dashboard require provider accounts, configuration and additional backend functions. Do not advertise these as live until tested.

## 1. Publish the website on GitHub and Netlify
1. In your GitHub repository, upload **all files and folders** from this project. Keep `index.html`, `styles.css`, `app.js`, `schema.sql`, `netlify.toml` and this file at the repository root.
2. Commit the upload to the `main` branch.
3. Open Netlify and choose **Add new project → Import an existing project → GitHub**.
4. Select your repository. Build command: leave blank. Publish directory: `.` (or leave the detected root setting).
5. Deploy. Netlify will provide a temporary `*.netlify.app` address.

## 2. Configure Supabase authentication and database
1. Create a project at https://supabase.com/.
2. In **SQL Editor**, run the complete contents of `schema.sql`.
3. In **Project Settings → API**, copy the Project URL and anon/public key.
4. Open `app.js` and replace the empty `SUPABASE_URL` and `SUPABASE_ANON_KEY` values.
5. In Supabase **Authentication → Providers → Phone**, enable phone sign-in and configure a supported SMS provider. Add your provider credentials in Supabase, not in this public repository.
6. Configure the OTP length in the authentication/provider settings if your provider and Supabase project support the desired four-digit format. Use a suitably secure expiry and rate limits. The UI accepts up to six digits to support provider defaults.
7. Set the allowed redirect/site URLs to your Netlify domain.
8. Redeploy (or push the updated file to GitHub).

## 3. Create your private administrator account safely
1. Enable Email provider in Supabase Auth and create your own account through the Supabase dashboard or an approved invite flow.
2. Copy your Auth user's UUID from **Authentication → Users**.
3. In SQL Editor, run this command after replacing the UUID with your own:
   `insert into public.profiles (id, role) values ('YOUR-AUTH-USER-UUID', 'admin') on conflict (id) do update set role='admin';`
4. Keep the admin account secure with a strong unique password and MFA if available.
5. Never make yourself admin based only on a browser form, email address, or a value stored in local storage. The database role and row-level security policies are the authority.

## 4. Course content and premium access
The `courses` table supports title, subtitle, topic, category, class/grade, free/premium setting, regular price, discounted price, publish state and media URLs. The current page reads published course metadata. A protected admin content editor and secure media upload workflow still need to be implemented before you can manage all content from the browser.

Premium access must be enforced by the backend, not just by hiding a button. Before taking payments, add a server-side payment order creation and payment-signature verification function (for example, a Netlify Function or Supabase Edge Function) using Razorpay secret keys stored only as server environment variables. Grant paid enrolment only after verified payment webhook/signature. Do not trust a browser redirect or client-side "payment successful" message.

For paid videos/PDFs, store files in a private bucket and issue short-lived signed URLs only after checking a paid enrollment. Do not put premium file URLs in public HTML or a public bucket.

## 5. Add an admin dashboard, teacher booking and live classes
Next implementation modules:
- Admin course CRUD + image/video/PDF upload to Supabase Storage
- Content preview and replace/delete controls
- Teacher and mentor applications with review/approval
- Teacher booking request form, calendar and notifications
- Live class integration (e.g. a supported meeting provider)
- Telegram channel URL configured by the owner
- Verified analytics using actual page-view events, with admin-only reports

## 6. Honest analytics
Display actual unique visitors/page views from an analytics provider or a properly designed event table. Do not inflate actual counts or show fabricated visitor numbers as real. If you want a marketing counter, label it clearly as a milestone or illustrative number.

## 7. SEO
The page includes a descriptive title and meta description. Before launch:
- Add a custom domain and Search Console property.
- Create a sitemap.xml and robots.txt.
- Add real course pages with unique titles and useful original descriptions.
- Add social preview metadata and structured data only for accurate, verifiable business/course details.
- Publish useful educational content regularly. Search ranking cannot be guaranteed.

## 8. Privacy and legal readiness
Before collecting student phone numbers or details, publish a privacy policy, terms, refund/cancellation policy and contact details. Collect only information you need. For children, obtain appropriate parent/guardian consent and avoid collecting unnecessary personal data. Verify teacher credentials and safeguarding procedures before listing tutors.

## Customise before launch
- Replace the Telegram link `https://t.me/` in `index.html` with your actual channel invite/public link.
- Replace `hello@example.com` with a real support email.
- Add your verified brand contact details and policies.
- Add real courses and teacher profiles only after you have permission to publish them.
