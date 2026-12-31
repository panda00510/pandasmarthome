---
title: Website and small system maintenance: what a shop should cover
heading: Website and small system maintenance: what needs looking after
description: For Singapore small businesses: who holds the domain and logins, which backups matter, what to check each month, and what a support quote should say.
published: 2026-12-28
updated: 2026-12-31
points: First find out who holds the domain, hosting and admin logins, because every repair starts there | Back up the files and the database, and test a restore before you need one | A support quote should separate routine upkeep, fixing faults and adding new features
---
A website or booking system can run untouched for a year and then fail in one morning: the domain lapses, the security certificate expires, or an old plugin stops working. Maintenance is the small, regular work that prevents this. For most small businesses it comes down to five things: ownership, renewals, updates, backups, and someone who notices when it breaks.

This guide is for shops and small companies whose site or system was built some time ago, perhaps by someone who has moved on.

## Start with who holds the keys

Before anyone can fix a site, they need to get in. Write down where each of these is, whose name it is in, and which email address receives the notices:

- **The domain name.** The account where it is registered, and the date it renews.
- **Hosting or the server.** The company, the login and the plan.
- **The admin login** for the website or system.
- **The source code and database,** if it was built for you.
- **Outside services** it relies on, such as email sending, maps, payments or WhatsApp.

The accounts should belong to the business, with your developer added as a user. If everything sits under a former staff member's or supplier's email address, sort that out first, while they still reply. The order to do it in is in [taking over a website or system](/guides/take-over-website-system-previous-developer/).

Keep the passwords in a password manager, not in this list.

## Renewals that take a site down

**Domain and hosting.** Turn on automatic renewal, check that the payment card is still valid, and put the dates in a calendar that two people can see.

**The security certificate.** This is what lets browsers open your site over https without a warning. Certificates now need replacing more often. Let's Encrypt, a widely used free provider, [will issue 64-day certificates by default from 10 February 2027, down from 90, and 45-day ones from 16 February 2028](https://letsencrypt.org/2025/12/02/from-90-to-45). It says other public providers will make similar changes.

If your certificate renews by itself, you probably have nothing to do, but ask whoever runs the server to confirm it. If somebody renews it by hand, automate it now.

## Updates: a little at a time

Old software is risky because its security holes stop being fixed. The programming language under a site has an end date too. Many websites, including every WordPress site, run on PHP. [PHP's own schedule](https://www.php.net/supported-versions.php) ends security fixes for version 8.2 on 31 December 2026. If your site uses 8.2 or older, plan the move to a newer version.

A safe order for any update:

1. Take a backup.
2. Check that the plugins, theme or connected services work with the new version.
3. Update a test copy if you have one. If not, pick a quiet hour.
4. Try the things customers use: the contact form, the booking page, the payment step.

Remove plugins and accounts nobody uses. Each one is something else to keep up to date.

## Backups: both halves, and tested

Most sites have two halves: the files, and the database that holds your posts, bookings or customers. Copying the files usually does not copy the database. [WordPress's handbook](https://developer.wordpress.org/advanced-administration/security/backup/) says you need both to restore a site fully. It suggests weekly backups for small sites that change little, and keeping at least three copies in different places.

For a booking or order system, ask a simpler question: how many days of records could you afford to retype? If the answer is "none", back up every day.

Then test it. Restore a backup to a spare copy and look for last week's records. Until you have done that once, you do not know whether the backup works.

If the data includes customers' names and phone numbers, the backups do too. Limit who can open them.

## A monthly check you can do yourself

This takes a few minutes and no technical knowledge:

- Open the site on your phone, using mobile data rather than the shop's Wi-Fi.
- Send yourself a message through the contact form, and make sure it arrives.
- Make a test booking or order, then cancel it.
- Check the opening hours, prices and phone number.
- Look at the date of the latest backup.
- Remove logins for people who have left.

The contact form matters most. A broken one gives no sign: enquiries simply stop, and it looks like a quiet month.

## What a support quote should say

"Maintenance included" can mean almost anything. Ask for three separate lines:

- **Routine upkeep:** which updates, backups and checks, and how often.
- **Fixing faults:** how you report one, during which hours, and what counts as urgent.
- **New features and content changes:** normally quoted separately. Ask whether small text changes are included.

Also ask what you receive if you leave: the code, a copy of the database, and all the logins. Hosting, domain and licence fees should be listed apart from the labour, because you pay them whoever does the work.

If you are still planning a system, settle this before it is built. See [scoping a small shop system](/guides/small-shop-inventory-roster-booking-system-scope-singapore/).

## Repair it, or replace it?

Repair makes sense when the system still fits how you work and someone can get into the code and the data. Consider replacing it when nobody can log in, when it depends on software that no longer gets security fixes and cannot be moved, or when staff already work around it with a spreadsheet.

Replacing it does not have to mean another custom build. [Web app, mobile app or ready-made software](/guides/small-business-custom-web-app-vs-mobile-app-vs-saas-singapore/) covers how to choose. Whichever way you go, export the data first.

## Common questions

### Does a simple website with a few pages need maintenance?

Yes, but less. A site made of plain pages, with no login or database, has little to update. The domain, the certificate, the contact form and the facts on the page still need checking.

### Can someone new take over a system another developer built?

Often, if the source code, the database and the server login are available. Expect them to look it over before giving a price. Without the code or the logins, the choice may be to rebuild.

### Is automatic updating enough?

It helps with small security fixes. It does not tell you that the booking form stopped working afterwards, so someone still has to look.

### Does a smart home controller need the same care?

The same habits apply: backups, careful updates and a recovery plan. The details differ and are in [looking after your smart home controller](/guides/home-assistant-controller-backups-updates/).

## A simple way to start

Fill in the list of accounts from the first section and mark every line you cannot answer. Those gaps are your first job. If you would rather have someone do this every month, [our website and system maintenance](/website-maintenance/) starts from S$80 a month. When you are ready, [tell us what you have](/contact/): the website address, what the system does and what worries you about it. Please do not send passwords. We will say whether it is something we can look after, and any scope and price will be in writing before work starts.
