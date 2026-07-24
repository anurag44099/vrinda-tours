# Contact & Booking Form — Email Setup (Web3Forms)

The website is static HTML, so it cannot send email on its own. The **Contact**
and **Plan My Trip (booking)** forms use [Web3Forms](https://web3forms.com) — a
free service that emails every submission to your inbox. No server needed.

## One-time setup (2 minutes)

1. Go to **https://web3forms.com**
2. Enter the email **anuragsingh44099@gmail.com** and click *Create Access Key*.
3. Web3Forms emails you an **Access Key** (a long code). Copy it.
4. Open these two files and replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key:
   - `contact.html`  → `<input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY">`
   - `booking.html`  → same line
5. Save. Done — every form submission now arrives at **anuragsingh44099@gmail.com**.

The access key is **safe to keep in the HTML** — it only allows sending to your
registered inbox, nothing else.

## How it works
- Submissions POST to `https://api.web3forms.com/submit` (handled in `js/forms.js`).
- Includes a honeypot field (`botcheck`) for basic spam protection.
- Until the key is added, the form shows a friendly "not connected yet" message
  instead of failing silently.

## Free tier
Web3Forms' free plan covers 250 submissions/month — plenty for enquiries.
For more, their paid plans or an alternative (Formspree, Getform) work the same way.
