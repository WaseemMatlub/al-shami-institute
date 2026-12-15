/*
  SITE SETTINGS — edit this file to update contact details and live class links.
  Leave a value as "" to hide that option on the site.
*/
window.SITE = {
  // Where enquiry forms are sent. Create a free form at https://formspree.io and paste its ID (e.g. "xyzabcd").
  // If left empty, the form opens the visitor's email app addressed to `email` below.
  formspreeId: "",
  email: "",                 // e.g. "salaam@alshamiinstitute.com"
  whatsapp: "",              // international format, digits only, e.g. "447700900123"
  instagram: "",             // full URL
  youtube: "",               // full URL of the YouTube channel

  live: {
    // Set to true while a class is running, then false afterwards.
    isLive: false,
    // YouTube live: the channel ID (starts with "UC..."). Shows the channel's current live stream.
    youtubeChannelId: "",
    // Or a Zoom / Google Meet link for interactive classes.
    meetingUrl: "",
    meetingLabel: "Join the class on Zoom",
    // Optional note shown under the player, e.g. "Tajweed — Surah al-Mulk, verses 1–10"
    nowTeaching: ""
  }
};
