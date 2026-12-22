# Enquiry form email setup (EmailJS + your Gmail)

**Goal:** when a visitor presses *Send Inquiry*, all seven details arrive in the inbox of
**radhikaweddingfilms@gmail.com**, with the visitor's email set as *Reply-To*, and no backend, no
custom domain and no server to maintain.

## 1. Which service was chosen, and why

| Option | Needs backend? | Sender of the email | Spam protection | Free limit | Verdict |
| --- | --- | --- | --- | --- | --- |
| **FormSubmit** (what the project used) | No | FormSubmit's servers | Honeypot/captcha (captcha was switched off in the code) | Unlimited, but the address must be **activated** first | The first submission is held until you click an activation link that often lands in Spam. Until then every enquiry fails. Mail comes from a shared domain, so inbox placement is the weakest of the options. |
| **Web3Forms** | No | A shared web3forms.com address (Amazon SES) | Server-side filter, hCaptcha (a visible puzzle) | 250 / month | Good, but the mail is from a shared sender and the free hCaptcha would add a visible widget (a design change). |
| **EmailJS + Gmail** (chosen) | No | **Your own Gmail account**, authorised through Google sign-in | IP rate limits, reCAPTCHA (optional), plus the extra protections added in this project | 200 / month | Google itself sends and signs the message, so SPF, DKIM and DMARC are handled by Google. No DNS work. The sender is a real, verified address (yours), not a spoofed visitor address. |
| Resend, SendGrid, Brevo, Amazon SES | **Yes** (a secret API key must not be in a website) | Your own domain (needs DNS records) | Strong | Varies | Rejected: they need a backend and/or a custom domain. |

## 2. One-time setup (about 10 minutes)

You need to do these steps yourself because they require signing in to your accounts.

### A. Create the EmailJS account and connect Gmail
1. Go to https://www.emailjs.com and choose **Sign Up Free**. Use `radhikaweddingfilms@gmail.com`.
2. Open **Email Services** > **Add New Service** > **Gmail**.
3. Click **Connect Account**, choose `radhikaweddingfilms@gmail.com`, and tick the permission **Send email on your behalf**.
4. Save. Copy the **Service ID** (looks like `service_ab12cd3`).

### B. Create the email template
1. Open **Email Templates** > **Create New Template**.
2. Fill the **Settings** exactly like this:

   | Field | Value |
   | --- | --- |
   | To Email | `radhikaweddingfilms@gmail.com` (typed in; do **not** use a variable) |
   | From Name | `Radhika Wedding Films Website` |
   | Reply To | `{{reply_to}}` |
   | Subject | `New Wedding Inquiry – Radhika Wedding Films` |

3. In **Content**, switch to the code/HTML editor and paste the whole of
   `docs/emailjs-email-template.html`. It shows all seven fields (name, email, mobile, event type,
   event date, event location, message) in a clean table.
4. Save. Copy the **Template ID** (looks like `template_x1y2z3`).

### C. Copy the Public Key
**Account** > **General** > **Public Key**. Copy it.

### D. Put the three values in the website
1. In the project folder copy `.env.example` to a new file named `.env`.
2. Paste the three values:
   ```
   VITE_EMAILJS_SERVICE_ID=service_ab12cd3
   VITE_EMAILJS_TEMPLATE_ID=template_x1y2z3
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
3. Restart `npm run dev`, or run `npm run build` again. These variables are read when the site is
   built. If you host on Netlify, Vercel, Cloudflare Pages or similar, add the same three
   variables in the host's *Environment variables* settings and redeploy.

These three values are **public identifiers** by design (EmailJS is made to be used from a
browser). The real secret, the connection to your Gmail, stays in your EmailJS account and is never
in this project. The recipient, subject, sender name and Reply-To rule are fixed in the template on
the EmailJS side, so nobody can use the public key to send mail to another address or with another subject.

## 3. SPF, DKIM, DMARC and DNS records

**With this setup you do not need to add any DNS record and you do not need to buy a domain.**
The email is sent by Google's own servers on behalf of `radhikaweddingfilms@gmail.com`, and Google
already publishes and applies SPF, DKIM and DMARC for `gmail.com`.

Only if you later move to your own domain (for example `info@yourdomain.com`) with a provider such
as Resend or Brevo, you would add three kinds of DNS records at your domain host:

| Record | Where | Example value | What it does |
| --- | --- | --- | --- |
| SPF | TXT on `yourdomain.com` | `v=spf1 include:<provider's include> ~all` | lists who may send for your domain |
| DKIM | TXT or CNAME on `<selector>._domainkey.yourdomain.com` | given by the provider | digitally signs every message |
| DMARC | TXT on `_dmarc.yourdomain.com` | `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com` (move to `p=quarantine` later) | tells receivers what to do if SPF/DKIM fail |

## 4. Testing, step by step
1. Complete section 2 and start the site (`npm run dev`).
2. Open **Contact Us**, fill all fields with a *different* email address you can read (for example your
   personal one) and press **Send Inquiry**.
3. The button shows **Sending...**, then the green success message appears and the fields clear.
4. Open the Gmail inbox of `radhikaweddingfilms@gmail.com`. Look in **Inbox** first, then
   **Spam** and **Promotions**. The subject is *New Wedding Inquiry – Radhika Wedding Films*.
5. Press **Reply**. The *To* address must be the visitor email you typed (that is the Reply-To).
6. Switch off your internet and send again. A "could not reach the sending service" message should
   appear and your typed details must still be in the form.
7. If something fails, open the browser console (F12). The website prints the exact EmailJS reason there.

### Check that the mail is authenticated and not treated as spam
1. In Gmail open the received message, click the three dots **More** > **Show original**.
2. At the top you should see **SPF: PASS**, **DKIM: PASS** and **DMARC: PASS**.
3. Create a filter so these messages never go to Spam: Gmail > Settings (gear) > **See all settings** >
   **Filters and Blocked Addresses** > **Create a new filter**. In *Subject* type
   `New Wedding Inquiry – Radhika Wedding Films`, choose **Create filter**, and tick
   **Never send it to Spam**, **Always mark it as important**, **Star it**, then **Create filter**.
4. If a message ever lands in Spam, open it and press **Not spam**; Gmail then learns.

## 5. Limits and honest limitations
* **No service can guarantee inbox delivery.** This setup removes the usual causes of spam placement
  (a shared sender domain, missing authentication, a spoofed sender), but Gmail makes the final decision.
  The filter above and the test steps are how you confirm it for your own inbox.
* The sender and the recipient are the same Gmail address. Gmail normally delivers such mail to the
  Inbox and also keeps a copy in *Sent*. If your phone does not buzz for these emails, check
  Gmail notification settings (the filter above, with *Star* and *Important*, helps).
* **Free plan:** 200 emails per month, 2 templates, requests up to 50 KB, EmailJS adds a small
  footer line, 7 days of send history, documented limit of 1 request per second. Gmail itself allows far more per day.
* **Bots:** a website key can be copied by anyone. EmailJS applies IP-based rate limits, and this
  project adds an invisible spam trap, a 30-second gap and a 3-per-hour limit per visitor device, plus
  length limits. A determined bot could still use up the 200 monthly emails. Options if that ever
  happens: regenerate the Public Key in EmailJS and update `.env`; enable reCAPTCHA v2 on the
  template (this shows a tick-box, so it changes the design); or upgrade to a paid plan, which adds a
  domain allow-list.
* EmailJS may ask you to reconnect Gmail now and then (for example after a Google password change).
  The website then shows "setup problem" to visitors, and the console tells you which step failed.

## 6. Error codes you may see in the browser console
| Code | Meaning | Fix |
| --- | --- | --- |
| 400 | Service ID, Template ID or Public Key is wrong, or a template variable is missing | Re-copy the three values into `.env` and rebuild |
| 403 | The request was blocked (for example by a domain restriction or blocklist) | Check EmailJS **Account > Security** |
| 412 | The Gmail connection has expired or lost permission | EmailJS > Email Services > reconnect Gmail |
| 429 | Too many requests too quickly | Wait a minute and try again |
| 5xx | EmailJS had a temporary problem | Try again later |
