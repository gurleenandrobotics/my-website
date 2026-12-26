# Contact form operations

The static page at /contact/ contains the form named `contact`. Astro renders the fields at build time. Netlify handles the POST. The browser sends form-name, name, email, optional affiliation, message and an empty company honeypot. Keep the visitor address field named `email` for Reply-To. No API token or database is required.

1. Open the correct Netlify project and enable [form detection](https://docs.netlify.com/manage/forms/setup/) under Forms before the next approved deployment. Publish the Astro dist directory.
2. Check that Forms lists **contact** after that build. If absent, check the publish directory and detection setting before redeploying.
3. In Forms → Submission notifications, add an [email notification](https://docs.netlify.com/manage/forms/notifications/) for **contact** only. Set the recipient to **batrag@purdue.edu**. Complete any recipient verification and remove duplicate notification rules for this form if applicable.
4. With permission, submit a non-sensitive test from an address you control. Check the verified submission in Netlify, the Purdue inbox and spam folder, and the Reply-To header. Confirm the address is the visitor’s. Check optional affiliation both filled and empty. Review retention and remove test submissions per the owner’s policy.

Local tests simulate HTTP responses. A success message confirms the server accepted a POST. Delivery and Reply-To still need the live check above. No account or dashboard settings were changed.
