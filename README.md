# Bharat Court Family

Independent employee community; not an official court site.

## Shared community pilot
- Real Firebase Google and verified-email login, remembered session, direct home redirect; private mobile account updates (not SMS verified).
- Firestore shared employee profiles and manual employee verification, opt-in contact number, scoped district/state/national office-bearer directory with current/former records.
- Posts, photos, likes, comments, district group feeds, notices, orders, union and election updates, birthday and retirement information, private two-member chat, polls and Q&A.
- Owner-controlled feature switches and delegated state/district administrators with independent verification, directory, notices/events and moderation permissions. Owner role bootstrapped in Firestore console, never by a member. Delegation is tied to verified scope.
- Navigation in 12 languages; new detailed forms Hindi/English. District names are member-entered; initial bounded results (up to 150 members/officers, 100 entries per topic, 30 on screen), not a complete national roster.
- No Supabase, no billing upgrade. Small compressed images and PDF files <=100 KB uploaded directly in Firestore; larger PDFs and videos shared by HTTPS links. No direct video hosting on Spark. Chat can be refreshed to retrieve new messages.
- Polls are informal surveys, not legally certified elections. Votes private, tally updated atomically, one vote per account.
- No fake profiles or posts; previous browser-local demo data is not automatically migrated.

Security rules are a prototype; Google/email verification does not prove court employment. Before inviting broad participation, test with separate real accounts and harden rules, add anti-abuse controls, moderation/reporting, quota monitoring, indexes/pagination, and privacy review. Firestore data is stored in the existing Mumbai Standard database. Keep Firebase Spark without billing and do not turn on SMS OTP or paid file storage without owner approval.

The repo contains only public web config; never commit credentials or service account keys.
