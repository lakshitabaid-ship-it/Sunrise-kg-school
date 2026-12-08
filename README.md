# Sunrise Nursery & KG School — Website

**Learn · Play · Grow**
An independent preschool in Hebbaliagasi, Dharwad, Karnataka, India. Established 2013.

This is an interactive, watercolour picture-book style website. Visitors arrive at an illustrated school from the outside, open the gate and walk into an illustrated reception, where they click objects in the room to explore the school's information.

It is built only with **HTML5, CSS3 and plain JavaScript (DOM manipulation)**. There are no frameworks, libraries, build tools or back end. Every illustration is drawn with inline SVG and CSS. Real photos (team portraits and activity photos) are simply uploaded to the repository, and the site picks them up automatically. See section 5.

---

## Files

```
Sunrise_Nursery_KG_Website/
├── index.html   – page structure, the two illustrated scenes and all panel text
├── style.css    – the watercolour look, animations and responsive layout
├── script.js    – interactions: gate, door, scene change, panels, WhatsApp links
└── README.md    – this guide
```

---

## 1. Open the website on your computer

1. Unzip `Sunrise_Nursery_KG_Website.zip`.
2. Open the `Sunrise_Nursery_KG_Website` folder.
3. Double-click `index.html`. It opens in your web browser.

No installation is needed. The fonts come from Google Fonts. Without an internet connection, the site switches to the computer's own fonts and still works.

---

## 2. Upload the files to GitHub

1. Sign in at <https://github.com>.
2. Click **+** (top right) → **New repository**.
3. Give it a name, for example `sunrise-nursery-website`, set it to **Public**, and click **Create repository**.
4. On the new repository page, click **uploading an existing file**. You can also use **Add file → Upload files**.
5. Drag in **`index.html`, `style.css`, `script.js` and `README.md`**. Upload the files themselves, not the folder, so `index.html` sits at the top level of the repository.
6. Click **Commit changes**.

---

## 3. Turn on GitHub Pages

1. In the repository, open **Settings** → **Pages** (left menu).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main** and the **/ (root)** folder, then click **Save**.
4. After a minute or two, refresh the page. GitHub shows the live address, usually:
   `https://<your-username>.github.io/<repository-name>/`

All file links are relative, so the site works at that address as it is.

---

## 4. How the website works

| Where | What happens |
|---|---|
| **Outside (the Little School)** | Click the **gate** or the "Open the gate & step inside" tag. The gate swings open, the front door opens, and you walk into the reception. |
| **Exterior notice board** | A simple notice board with the notes only. |
| **Welcome desk** | Welcome message, introduction, tagline and philosophy. |
| **Notice board** | Activity days, celebrations, events, calendar and holiday information, plus a **How children learn** button. |
| **Bookshelf** | Our Story, the founder (with photo), teaching philosophy, values, and **Our Team** at the bottom. |
| **Children's artwork wall** | Polaroid-style photos of activities. Click a photo to enlarge it. |
| **Reception bell** | Our Programmes. At the end are three options side by side: **Programmes**, **Write an enquiry** and **Our facilities**. |
| **Top menu** | Programmes, Admissions (steps, documents and WhatsApp contacts), Parent FAQ and Contact. |
| **Back outside** | Returns to the exterior. The browser's Back button also works. |

- Every object can be used with a keyboard (Tab, then Enter or Space). The **Escape** key closes panels.
- On phones and tablets, an **"Explore the reception"** list of buttons appears below the room.
- If the visitor's device asks for reduced motion, the animations are switched off.
- Adding `#inside` to the end of the address opens the reception directly.

---

## 5. Editing the content later

| What to change | Where |
|---|---|
| Phone / WhatsApp numbers and pre-filled messages | `script.js` → `CONTACTS` (section 1) |
| Programmes, eligibility, duration, fee amounts | `script.js` → `PROGRAMMES` |
| Notice board notes (add dates here when they are known) | `script.js` → `NOTICES` |
| Panel titles and colours | `script.js` → `PANELS` |
| Welcome text | `index.html` → `<template id="tpl-welcome">` |
| Notice board intro | `index.html` → `<template id="tpl-notices">` |
| Our Story, philosophy and values | `index.html` → `<template id="tpl-story">` |
| How children learn (activities, special days) | `index.html` → `<template id="tpl-activities">` |
| Admissions process and documents | `index.html` → `<template id="tpl-admissions">` |
| Programmes page intro | `index.html` → `<template id="tpl-programmes">` |
| Facilities | `index.html` → `<template id="tpl-facilities">` |
| Team names, roles and descriptions | `script.js` → `TEAM` |
| Parent FAQ | `index.html` → `<template id="tpl-faq">` |
| Contact, location and enquiry form | `index.html` → `<template id="tpl-contact">` |
| Name on the building signboard | `index.html` → search for `Sign lettering` |
| Colours and fonts | `style.css` → section 1 (`:root`) |

**Adding photographs.** Upload photos straight into the main repository, next to `index.html` (**Add file → Upload files**). No folders are needed.

- **Team portraits:** name them exactly `principal.jpeg`, `teacher.jpeg` and `caretaker.jpeg` (`.jpg` or `.png` also work). They appear in Our Story. Until a photo is uploaded, painted initials are shown instead. For full-length photos, the round portrait zooms in on the face; adjust this with `face` in `TEAM` (`script.js`).
- **Team group photo:** `team.jpeg` appears above the team cards in Our Story.
- **Activity photos:** any other picture (`.jpg`, `.jpeg`, `.png`, `.webp`) appears automatically as a Polaroid on the children's artwork wall.
- **Captions:** a descriptive file name becomes the caption. For example, `sports-day.jpg` becomes "Sports day". Camera names such as `IMG_2041.jpg` or `WhatsApp Image…` show no caption.
- Photos are shown in file-name order, so `01-colour-day.jpg`, `02-sports-day.jpg` controls the order (numbers are not shown).
- Keep photos reasonably small (under about 1 MB each) so the page loads quickly on phones.
- The site finds photos by asking GitHub which files are in the repository (`REPOSITORY` in `script.js`). If you rename the repository or move the account, update `REPOSITORY`.

**About the enquiry form.** GitHub Pages only hosts static files, so the form does not send or store anything. When a parent presses **Continue on WhatsApp**, it writes their message and opens WhatsApp to the correct number for the chosen programme. The parent then presses send themselves. The page does not show a fake "message sent" notice.

---

## 6. Details that still need confirmation

The website does not invent any of these. They are clearly marked on the site:

1. **Fee period.** The amounts (₹10,000 / ₹12,000) appear as "Fee amount" with a *"Fee period to be confirmed"* label. Once confirmed (per month / term / year), update `PROGRAMMES` in `script.js` and the fee note in `tpl-programmes`.
2. **Exact address and map link.** Only "Hebbaliagasi, Dharwad, Karnataka, India" is shown, with a *"To be added"* placeholder in `tpl-contact`.
3. **Event dates.** Notice board notes say *"Dates: to be announced"*. Add real dates in `NOTICES` when available.
4. **Monthly calendar and holiday list.** These are shown as categories only. The actual calendar and holiday list are still to be supplied.
5. **Parent FAQ items marked "To be confirmed".** Fee period, snacks and meals, uniform, and school visits.
6. **Transport details.** The site only states that auto transport facilities are available. Areas, timings and charges are not stated.
7. **Photographs and logo.** Photos appear as soon as they are uploaded (see section 5). There is no logo yet.

---

*Note: the illustrated building (two floors, balcony, staircase) is an artistic picture-book representation, not a picture of the actual school building.*
