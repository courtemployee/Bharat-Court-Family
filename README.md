# Bharat Court Family

**एक भारत, एक न्यायिक कर्मचारी परिवार**

Independent community project for India's judicial employees. Not an official court website.

## Current version
- National state/UT and district office-bearer directory (local demo)
- 12 interface languages, employee profiles, photo entry, posts, notices, likes and comments (local demo)
- Firebase account page (Hindi/English): Google sign-in, optional email/password registration with email verification and password reset, remembered session and private self-reported mobile number update
- Firebase configuration is disabled until the owner's real Spark project is ready; no authentication is simulated.

## Free-only Firebase setup
1. Create a Firebase project on **Spark**; do not link a billing account or upgrade to Blaze. Disable Analytics unless separately requested.
2. Register a web app and copy only its public Firebase web configuration. Never commit service account credentials, private keys or OAuth client secrets.
3. In Firebase Authentication, enable Google and Email/Password sign-in providers. Add `pradeepdixit.github.io` under Authorized domains. Google login uses the SDK's popup method because this site is hosted on GitHub Pages.
4. Create one Cloud Firestore database in production mode, choose a suitable India region if available, and deploy the repository's `firestore.rules`. Test owner-only access and denial of anonymous and other-user access. This only stores the account's self-reported number after verified email sign-in.
5. Edit `auth-config.js` with the public Firebase web config. Set enabled and googleEnabled true only after the Google sign-in button is tested, and emailSignUpEnabled true after setting up email/password and verifying email confirmation and resets.
6. Verify new users, remembered session, sign-out, private mobile number updates, and mobile layout in the deployed site.

The main community interface still stores demonstration data in browser localStorage. It should not be used to collect real employee information until secure, shared data and verification are implemented. Google authentication is not proof of judicial employment; district/state/national privileges require separate administrator verification. The saved mobile number is not OTP-verified. No paid services should be activated without owner approval.

Firebase's free quotas have limits. Keep the app on Spark. If a feature needs billing (e.g., certain file-storage features), do not turn on billing without explicit approval.
