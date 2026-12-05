# Dawnwire setup
1. Put this folder in a GitHub repo.
2. netlify.com -> Add new site -> Import from GitHub (free). No build command; publish dir ".".
3. Optional "Explain this story": add env var ANTHROPIC_API_KEY.
4. Background alerts: on your laptop run `npx web-push generate-vapid-keys`, then add env vars
   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (e.g. mailto:you@example.com). Redeploy.
5. Open the site on Android Chrome -> Install app -> Me -> turn on "Alerts for major news".
Updates: push changes to GitHub; installed apps update themselves.
