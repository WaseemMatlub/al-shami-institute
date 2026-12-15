# Al Shami Institute website

Static website for Al Shami Institute: Qur'an, Tajweed and Islamic Studies with Shaykh Sidi Omar Al Jumaa Al Shami.

## Pages
- `index.html`: home
- `courses.html`: Qur'an, Tajweed, Islamic Studies (Aqeedah, Hanafi Fiqh, Seerah, Akhlaq)
- `live.html`: live class player and timetable
- `recordings.html`: recordings library with subject filters and search
- `about.html`: about Sidi Omar
- `contact.html`: enrolment enquiry form

## Everyday edits (no coding needed)
| What | File |
|---|---|
| Email, WhatsApp, Instagram, YouTube, form ID | `assets/js/config.js` |
| Go live / stop live, Zoom link, YouTube channel | `assets/js/config.js` → `live` |
| Weekly timetable | `data/schedule.js` |
| Add a recording | `data/recordings.js` |

### Running a live class
1. Start the stream on YouTube (or open the Zoom meeting).
2. In `config.js`, set `isLive: true` and commit. The Live page shows the stream and the join button.
3. After class, set `isLive: false`. Upload the recording to YouTube as **Unlisted** and add its ID to `data/recordings.js`.

### Enquiry form
Create a free form at https://formspree.io, then paste its ID into `formspreeId` in `config.js`. Until then, the form opens the visitor's email app addressed to `email`.

## Hosting on GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / root.

### Connecting a GoDaddy domain (e.g. alshamiinstitute.com)
In GoDaddy → My Products → DNS for the domain:
- Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- One **CNAME** record: `www` → `<your-github-username>.github.io`
Then in GitHub → Settings → Pages → Custom domain, enter `alshamiinstitute.com` and tick **Enforce HTTPS** once it appears.
