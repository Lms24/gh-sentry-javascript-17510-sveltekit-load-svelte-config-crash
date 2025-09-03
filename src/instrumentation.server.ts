import * as Sentry from "@sentry/sveltekit";

Sentry.init({
  dsn: "https://27dbca58093d401f9b18f88c40ec718f@o447951.ingest.us.sentry.io/4504796902588416",

  tracesSampleRate: 1.0,

  // Enable logs to be sent to Sentry
  enableLogs: true,
});
