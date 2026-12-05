# Sunrise Nursery & KG School — Website

**Learn · Play · Grow**
An independent preschool in Hebbaliagasi, Dharwad, Karnataka, India. Established 2013.

This is an interactive, watercolour picture-book style website. Visitors arrive at an illustrated school from the outside, open the gate and walk into an illustrated reception, where they click objects in the room to explore the school's information.

It is built only with **HTML5, CSS3 and plain JavaScript (DOM manipulation)**. There are no frameworks, libraries, build tools, back end or image files. Every illustration is drawn with inline SVG and CSS.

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
| **Exterior notice board** | Opens the notices panel. |
| **Welcome desk** | Welcome message, introduction, tagline and philosophy. |
| **Notice board** | Activity days, celebrations, events, and calendar and holiday information. |
| **Bookshelf** | Our Story, the founder, teaching philosophy, values and the Sunrise family. |
| **Children's artwork wall** | Learning activities and special days. |
| **Reception bell** | Admissions: programmes, eligibility, fee amounts, process, documents and WhatsApp buttons. |
| **Top menu** | Programmes, Facilities, Our Team, Admissions, Parent FAQ and Contact. |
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
| Activities and special days | `index.html` → `<template id="tpl-activities">` |
| Admissions process and documents | `index.html` → `<template id="tpl-admissions">` |
| Programmes page intro | `index.html` → `<template id="tpl-programmes">` |
| Facilities | `index.html` → `<template id="tpl-facilities">` |
| Team | `index.html` → `<template id="tpl-team">` |
| Parent FAQ | `index.html` → `<template id="tpl-faq">` |
| Contact, location and enquiry form | `index.html` → `<template id="tpl-contact">` |
| Name on the building signboard | `index.html` → search for `Sign lettering` |
| Colours and fonts | `style.css` → section 1 (`:root`) |

**Adding photographs later.** The team section uses illustrated monogram circles (for example "MC") instead of photos. To use a real photo, put it in the repository next to `index.html`. Then, in `tpl-team`, replace the `<div class="monogram …">` with `<img src="photo-name.jpg" alt="…" class="monogram">`.

**About the enquiry form.** GitHub Pages only hosts static files, so the form does not send or store anything. When a parent presses **Continue on WhatsApp**, it writes their message and opens WhatsApp to the correct number for the chosen programme. The parent then presses send themselves. The page does not show a fake "message sent" notice.

---

## 6. Details that still need confirmation

The website does not invent any of these. They are clearly marked on the site:

1. **Fee period.** The amounts (₹10,000 / ₹12,000) appear as "Fee amount" with a *"Fee period to be confirmed"* label. Once confirmed (per month / term / year), update `PROGRAMMES` in `script.js` and the fee notes in `tpl-admissions` and `tpl-programmes`.
2. **Exact address and map link.** Only "Hebbaliagasi, Dharwad, Karnataka, India" is shown, with a *"To be added"* placeholder in `tpl-contact`.
3. **Event dates.** Notice board notes say *"Dates: to be announced"*. Add real dates in `NOTICES` when available.
4. **Monthly calendar and holiday list.** These are shown as categories only. The actual calendar and holiday list are still to be supplied.
5. **Parent FAQ items marked "To be confirmed".** Fee period, snacks and meals, uniform, and school visits.
6. **Transport details.** The site only states that auto transport facilities are available. Areas, timings and charges are not stated.
7. **Photographs and logo.** None yet. The site uses illustrations and monograms until real ones are supplied.

---

*Note: the illustrated building (two floors, balcony, staircase) is an artistic picture-book representation, not a picture of the actual school building.*
