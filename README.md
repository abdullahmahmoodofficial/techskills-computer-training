# TechSkills Computer Training Center

Website **#20 of the 100 Websites Challenge** — a complete, professional
website for a computer training center in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page training center website for **TechSkills Computer Training Center**:

- **Home** (`index.html`) — hero with one student per computer, verified
  certificates and three batch times, why TechSkills, popular courses,
  certificate banner, testimonials
- **Courses** (`courses.html`) — 8 courses with a filter by category
  (All / Beginner / Development / Design / Business): Computer Basics
  & MS Office (Rs. 4,500/month, 3 months), Web Development
  (Rs. 8,000/month, 6 months), Graphic Design (Rs. 7,000/month,
  4 months), Python Programming (Rs. 7,500/month, 4 months), Digital
  Marketing (Rs. 6,500/month, 3 months), Video Editing
  (Rs. 6,000/month, 3 months), Accounting & QuickBooks
  (Rs. 5,500/month, 3 months), Freelancing & Fiverr
  (Rs. 5,000/month, 2 months) — plus a certificates section with a
  verification checker (try TS-2026-1042)
- **Schedule** (`schedule.html`) — three batches (Morning 9:00–11:00 AM,
  Afternoon 3:00–5:00 PM, Evening 6:00–8:00 PM), weekly timetable for
  all 8 courses, weekly tests every Saturday, new batches monthly
- **Enrollment** (`enrollment.html`) — three clear steps: pick course &
  batch, choose payment plan (monthly or full course — 10% off), then
  confirm. The total fee updates live; a confirmed enrollment gets a
  reference like `TS-XXXXXX` and a one-tap WhatsApp confirmation
- **About** (`about.html`) — Sir Daniyal Sheikh (Web Development &
  Programming), Miss Mahnoor Iqbal (Graphic Design & Video Editing),
  Sir Zain Abbas (Digital Marketing & Freelancing), Miss Hira Nawaz
  (Office Skills & Accounting); fee plans — Monthly, Full Course
  (save 10%), Family (second member saves 15%); testimonials
  (4.9★ from 900+ students) and FAQs
- **Contact** (`contact.html`) — 2nd Floor, Main Boulevard, Johar Town,
  Lahore. Mon–Thu & Sat 9:00 AM – 8:00 PM, Fri 9:00 AM – 1:00 PM and
  3:00 PM – 8:00 PM, Sun closed. Phone 0300 456 7890,
  info@techskills.pk, Google Maps directions, and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── courses.html          # Courses with category filter + certificates + checker
├── schedule.html         # Batches + weekly timetable
├── enrollment.html       # Enrollment steps, live fee, reference + WhatsApp
├── about.html            # Instructors, fee plans, testimonials, FAQs
├── contact.html          # Hours, location, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, filter, certificate checker, enrollment
│   │                     # form + live estimate + reference + WhatsApp,
│   │                     # FAQ, hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Instructor helping a student
│       ├── img-02.jpg    # Hero — students at computers in the lab
│       ├── img-03.jpg    # Students typing and practicing
│       ├── img-04.jpg    # Classroom scene
│       ├── img-05.jpg    # Instructor teaching at the whiteboard
│       ├── img-06.jpg    # Teacher instructing at the whiteboard
│       ├── img-07.jpg    # Graduate holding a certificate
│       └── img-08.jpg    # Instructor guiding students in the lab
├── README.md
└── .gitignore
```

## Notes

- Enrollments are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- The certificate checker verifies against three demo certificate IDs
  (TS-2026-1042, TS-2026-0871, TS-2026-1204) — a real center would check
  against its own records.
- Prices, instructors, hours and contact details are the center's own
  content from the finished website — please update them here if the
  center changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #20 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
