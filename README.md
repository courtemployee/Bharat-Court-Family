# Bharat Court Family

**एक भारत, एक न्यायिक कर्मचारी परिवार**

Independent multilingual community platform prototype for judicial employees across India.

## Features in this repository
- 36 Indian states and union territories; district search and office-bearer directory.
- Officer photos, union roles, court designations and terms.
- Local employee profiles, posts, notices, likes and comments.
- 12 interface languages and mobile-responsive design.
- Separate Hindi/English account page with Google OAuth, optional email registration, remembered sessions, and private self-reported mobile-number updates.

The community demo works with localStorage. It is **not a secure shared employee social network** and must not contain real confidential data. Login is disabled by default until the actual provider and database are configured. Authentication, employee verification, and union-admin authorization are separate concerns. No SMS is required for Google account login; the mobile number is not OTP-verified.

## Activate real account sign-in (administrator setup)
1. Create or open the intended Supabase project. Use the Free plan if it meets the usage limits.
2. Apply `supabase/private_mobile_profiles.sql` to the project SQL editor. Test RLS with two distinct accounts; each must only see its own mobile number. Do not create a public view of the table.
3. Enable Google Auth provider in Supabase. Create an OAuth web client in Google Cloud, configure the consent screen, and add the Supabase callback URL supplied by the dashboard. Set the OAuth client ID and secret **only in the Supabase dashboard**, never in GitHub. See [Google sign-in setup](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).
4. In Supabase Auth URL Configuration, add the exact deployed URL `https://pradeepdixit.github.io/Bharat-Court-Family/login.html` to redirect allowlist and set the appropriate Site URL. Do not use unrestricted wildcard redirect domains.
5. For manual email sign-up, enable email confirmation and a production SMTP provider. Configure Cloudflare Turnstile for the website origin in Supabase Auth bot protection. Keep CAPTCHA secrets in provider settings. Set emailSignUpEnabled to true only after the email verification and CAPTCHA setup is tested.
6. Edit `auth-config.js` with the project URL, browser **publishable** key and public Turnstile site key; set enabled=true. No secret keys or passwords in repository.
7. Verify Google OAuth, email confirmations, sign-out, session restoration, and mobile profile access on desktop and mobile. Pin and bundle the Supabase browser SDK for production; the demo uses a CDN. Test on separate users and keep mobile numbers private.

## Before onboarding real employees
Connect secure, server-authorized shared profiles, posts, document storage, moderation, and state/district/national roles. Require separate proof of judicial employment. Never expose mobile numbers or official court records publicly. This is an independent community project, not an official court website.
