# INFOTEK TECHNOLOGY SOLUTIONS INC. Website (v9)

Static website ready for **GitHub Pages** hosting.

## Updates Included
- **Updated Representative Delivery Tracks (`index.html`):** Replaced the CIBC Strategic Programs and CIBC Capital Markets bullets with granular **CIBC Cards Services, Azure Cloud Migration (Branch Net / Smart Project Rome), Wealth Management & Small Business Banking** tracks.
- **Contact Form Hardening (`contact.html`):** Explicitly set `style="display:block;"` on `#inquiry-form` and added an inline fallback submission script so **Submit Inquiry** posts directly to `infotektechnologysolution@gmail.com` even if `js/main.js` is cached or unavailable.
- **Direct Email Form Submission (`contact.html` & `js/main.js`):** Replaced the `mailto:` form handler with an asynchronous FormSubmit POST request so **Request a Proposal** submits directly to `infotektechnologysolution@gmail.com` without opening the visitor's email client (note: confirm the one-time activation email FormSubmit sends on the first live submission).
- **Updated Phone Number:** Updated the contact phone number to `1-905-760-2629` across all pages.
- **Insurance Filter Tab (`case-studies.html`):** Replaced the `CIBC Cards Services (3)` filter button with `Insurance (4)`, covering Manulife Financial (#14, #15), Insurance Supermarket Inc. (#18), and Aviva Canada (#19).
- **Expanded Representative Delivery Tracks (`index.html`):** Split CIBC Strategic & Capital Markets, BMO Financial Group, and Insurance & Aviva Canada into granular, dedicated tracks.
- **Unified Azure Blue Styling (`css/styles.css`):** Updated all badge/pill buttons (including `.badge-ai` such as `AI OPS`, `AI Governance`, `Generative AI`, etc.) to use the Azure blue palette (`#e0f2fe` background, `#0369a1` text) instead of green/purple, and unified accent and status text colors to match.
- **Email & Proposal Routing:** Updated contact email everywhere to `infotektechnologysolution@gmail.com`. All **Request Proposal** buttons and the `contact.html` inquiry form route directly to `infotektechnologysolution@gmail.com` directly from the web form (header/CTA buttons use `mailto:`).
- **Services (`services.html`):** Expanded to 6 core practices incorporating cybersecurity/vulnerability management (Manulife Financial) and public-sector digital transformation / Power Platform & MS Dynamics (Ministry of Health Canada), plus 3 engagement models.
- **Case Studies (`case-studies.html`):** Updated to **19 detailed Case Studies** ordered Banking first (1–13, with CIBC Cards Services in 3 dedicated case studies—combining Travel Aero, Aerogold, Koala, PayPro, MPSO, Pega & CAM Technology into #11) followed by Insurance, Federal Government & Cybersecurity (14–19) with filter tabs covering Cybersecurity & Currency, Public Sector & Digital, Cloud & Decommission, Payments & Middleware, and AI & Agile PMO.
- **About (`about.html`):** Substantially expanded the **Executive Mandate** section with the Four Pillars of Our Executive Promise and an At-a-Glance profile, alongside all **18 granular certifications** and an expanded **Tools & Platforms** stack.

## Assets Note
Copy your image files into `assets/images/` using the following filenames referenced in the HTML:
- `hero-hq.jpg`
- `ai-governance.jpg`
- `azure-aws-devops.jpg`
- `pm-collaboration.jpg`
- `cloud-infrastructure.jpg`
- `executive-roadmap.jpg`

## Deploying on GitHub Pages
1. Create a new repository on GitHub and upload the contents of this folder (with `index.html` at the repository root).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
