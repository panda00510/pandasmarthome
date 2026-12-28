---
title: Taking Over a Website or System From a Past Developer
heading: Taking over a website or system someone else built
description: Your developer has left, or you want to change. What to collect first, how to move the domain, code and accounts in Singapore, and what to do if nobody replies.
published: 2026-12-28
updated: 2026-12-28
points: Collect everything while the old developer still replies, and before you announce a change | Take a full copy of the files and the database before anyone edits or cancels anything | Add the new person, test that they can get in, and only then remove the old access
---
Changing the person who looks after your website or system is ordinary. Developers change jobs, close their business or get busy. It goes badly when the old access is cut before the new person has what they need. The fix is to do things in the right order: collect, copy, hand over, test, and then close the old access.

This guide covers the changeover itself. For the regular work afterwards, read [website and small system maintenance](/guides/website-small-system-maintenance-singapore/).

## Before you say anything, look at your papers

Find the quote, the contract, the invoices and any handover email. You are looking for three answers:

- **What were you promised?** Source code, a copy of the data, training, support until a certain date.
- **Is anything unpaid?** Settle it, or agree on it in writing. An unpaid bill is a common reason a handover stalls.
- **Who owns the code?** Paying for work does not settle this by itself. The Intellectual Property Office of Singapore says creators are [the default owners even when they are commissioned](https://isomer-user-content.by.gov.sg/61/04aa6579-1c47-4851-a51a-0e99aa36adb5/copyright-101-infopack.pdf), unless a contract says otherwise. An employee's work normally belongs to the employer.

If the papers say nothing about ownership, ask the developer to confirm in writing that you may keep, use and change the code. If there is a dispute, speak to a lawyer. This guide is not legal advice.

## What to ask for

Send one polite message with the whole list, and a date.

1. **The domain name,** moved to an account in your company's name.
2. **Hosting or server access,** at owner level, not just a user login.
3. **The source code,** including its history if it is kept on a service such as GitHub.
4. **A full copy of the database,** and any uploaded files.
5. **The admin login** for the site or system.
6. **A list of outside services** it uses, whose account each one is under, and what each costs.
7. **Notes on how to run it:** how to put a change live, what runs on a schedule, and what tends to break.

The last item is the one people forget. Half an hour on a call, with someone taking notes, can save days later.

Do not collect passwords in a chat or an email. Use a password manager that can share them, or have the old developer add your account and then change the password yourself.

## How the main pieces move

**A .sg domain.** SGNIC, which runs .sg names, says you first [get a domain transfer password from your current registrar](https://www.sgnic.sg/faq/domain-registration), then give it to the new one. The current registrar may ask for outstanding payments first. If it neither approves nor rejects the request, SGNIC approves the transfer after 7 days.

**A .com or similar domain.** ICANN says your registrar must [give you the transfer code within five calendar days](https://www.icann.org/resources/pages/name-holder-faqs-2017-10-10-en) of your request. Changing the owner's name or email first can lock the domain against transfer for 60 days, so ask your registrar which step to do first.

**Code on GitHub.** The owner can [transfer the whole repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository) to your account. When it goes to a personal account, the invitation expires if you do not accept within one day. The original owner stays on as a collaborator until you remove them.

**Google Search Console.** After you verify that you own the site, you can [remove the previous owners](https://support.google.com/webmasters/answer/7687615?hl=en) by deleting their verification token.

## Do it in this order

1. **Copy everything first.** Files, database, and settings. Keep one copy untouched.
2. **Get the domain and hosting into your name.** Whoever controls these controls the rest.
3. **Add the new person as a user.** Leave the old access in place for now.
4. **Have them prove they can work on it.** A small change, put live and then undone, shows that the code you were given is the code that is running.
5. **Remove the old access,** and change every shared password and key.
6. **Watch it for two weeks.** Check the contact form, bookings, emails and backups. Some jobs only run weekly.

Do not cancel the old hosting until the last step is done and the new copy has been running on its own.

## If the old developer does not reply

Start with what you can prove. Domain registrars and hosting companies deal with this often, and will want to see company documents and payment records.

- **You have the domain, but nothing else.** A new site can go up at the same address. The old content may have to be copied from the live pages.
- **You have hosting, but no admin login.** The login can often be reset from the hosting side by someone technical.
- **You have the site, but no source code.** Some systems can still be maintained. Others can only be replaced.
- **You have nothing.** Look for invoices and renewal emails, because they show which companies to contact.

Do not let anyone guess passwords or break in, even to your own system. It may sit on an account that belongs to somebody else.

## Take it over, or rebuild?

Take it over if the code and data are complete, the software still gets security fixes, and it suits how you work. Rebuild if key parts are missing, if it cannot be updated, or if learning it would take longer than replacing it.

A new developer will often prefer to rebuild, because their own code is easier for them. Ask what exactly cannot be kept, and why. If the data can be exported, a rebuild can still keep your records. The same cleaning and switching steps apply as when [moving from a spreadsheet to a small system](/guides/replace-spreadsheet-with-small-system-singapore/).

## What we do first

We look at the site or system before saying whether we can take it on, and that check is free. We need to know which items on the list above you have, but not the passwords at that stage. If we can help, you get a written quote. If rebuilding is the better choice, we will say so and explain why. When we build a new system, handover includes the source code by default. The details are on [custom systems and maintenance](/custom-systems/).

## Common questions

### Should I tell my current developer that I am leaving?

Yes, but collect your copies first if you already have access to them. Then be open and polite about it. Most handovers go well, and you may need to ask that person a question later.

### How long does a takeover take?

It depends mostly on what is missing. When the accounts, code and data are all ready, the slow part is usually the domain. When they are not, finding them takes most of the time.

### Will my website go down during the change?

It does not have to. The old copy can keep running while the new one is tested. The risk comes from cancelling something too early, which is why the old hosting goes last.

### Can you take over a system without the source code?

Sometimes, for small fixes and hosting. New features usually need the code. We would check first and tell you what is possible.

## A simple way to start

Copy the seven-item list and write "have", "can get" or "missing" next to each line. [Send us that](/contact/) with the website address, and what you want to change. Please leave the passwords out.
