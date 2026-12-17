import type { ReactNode } from "react";
import Link from "next/link";
import { BOOKING_URL, CONTACT_FORM_ID, ctaHref, ctaTarget } from "@/lib/booking";

const p = "mt-4 text-[17px] leading-7 text-[var(--navy-900)]/80";
const h2 = "mt-10 text-2xl font-bold text-[var(--navy-900)]";
const ul = "mt-4 list-disc space-y-2 pl-6 text-[17px] leading-7 text-[var(--navy-900)]/80";
const a = "font-semibold text-[var(--blue-500)] underline underline-offset-2 hover:opacity-90";

function FrontDeskArticle() {
  return (
    <>
      <p className={p}>
        In a med spa or clinic, the front desk is often with a patient: checking someone in, reviewing a form, or walking a
        person to a room. That is the job. The next call still comes in. If no one else can pick up, the caller gets
        voicemail, hangs up, or tries a competitor who answers.
      </p>
      <p className={p}>
        This is not a technology problem first. It is a coverage problem. The rest of this piece walks through what usually
        happens, which work gets left behind, and a straightforward way to cover the gap. It is written for owners and
        office managers, not as a product demo.
      </p>

      <h2 id="what-happens" className={h2}>
        What actually happens when the phone rings mid-visit
      </h2>
      <p className={p}>
        Most offices try to do both jobs with the same person. The front desk is mid-conversation, the phone rings, and
        they either put the patient on pause or let the call go. Neither choice is comfortable. After hours and during
        lunch, the same gap shows up again.
      </p>
      <p className={p}>
        A missed call is rarely just a missed call. The person on the other end may be booking a consult, asking about a
        price, confirming an appointment, or trying to reach a provider. If they leave a voicemail, someone has to listen,
        call back, and still have the calendar and service list at hand. If they do not leave a message, there is often no
        record at all.
      </p>

      <h2 id="jobs-left-behind" className={h2}>
        The jobs a missed call leaves behind
      </h2>
      <ul className={ul}>
        <li>A caller who wanted to book, and now has to be found and invited back.</li>
        <li>A question about hours, location, or a service that could have been answered in the moment.</li>
        <li>An appointment change that will otherwise turn into a no-show or a double-booked slot.</li>
        <li>A after-hours inquiry that sits until the next morning, when the caller may already have moved on.</li>
      </ul>
      <p className={p}>
        Text and web chat add more of the same work. If those channels are open, they need a reply too — not only the
        phone. A{" "}
        <Link href="/virtual-employee" className={a}>
          virtual employee
        </Link>{" "}
        or{" "}
        <Link href="/packages" className={a}>
          receptionist setup
        </Link>{" "}
        can cover some of this, but only if it knows your hours, services, and what must go to a person.
      </p>

      <h2 id="cover-the-gap" className={h2}>
        A simple way to cover the gap
      </h2>
      <p className={p}>
        Start with one rule: no caller should hit a dead end because the front desk is with a patient. That can mean a
        person in a back office who is designated to pick up, a recorded greeting that offers a text-back, or an assistant
        that answers, takes a message, and books only what you have authorized.
      </p>
      <p className={p}>
        Write down the questions you already answer every day — hours, parking, what to bring, which services need a
        consult first — and keep the list where whoever answers can see it. If a price depends on a consultation, say so
        plainly. Do not invent a number on the call.
      </p>
      <p className={p}>
        Then decide what happens after the call: who gets the message, how quickly they call back, and how a booking gets
        onto the real calendar. Coverage fails when the answer is taken and then sits in an inbox.
      </p>

      <h2 id="what-needs-a-person" className={h2}>
        What still needs a person
      </h2>
      <p className={p}>
        Medical or treatment questions, complaints, and anything that needs a clinical judgment should go to a person. So
        should billing disputes and requests that do not match your menu of services. An assistant can collect the
        details and pass them on. It should not guess.
      </p>
      <p className={p}>
        If you want to talk through how this looks in your office, you can{" "}
        <Link href="/contact-us" className={a}>
          send a note
        </Link>
        . The follow-up work that starts after the call is its own habit; we cover that in{" "}
        <Link href="/blog/same-day-follow-up-list" className={a}>
          a same-day follow-up list for leads that went quiet
        </Link>
        .
      </p>
    </>
  );
}

function FollowUpArticle() {
  return (
    <>
      <p className={p}>
        A lead goes quiet for ordinary reasons. Someone called while you were with a patient, asked about a consult, and
        never got a same-day reply. A form came in on a Saturday. A quote sat in a draft. None of that means the person
        lost interest. It often means no one had a list of who to contact today.
      </p>
      <p className={p}>
        This article is about that list: a short, same-day set of names, not a complicated pipeline. It is meant for local
        service businesses, clinics, and med spas that already have inquiries coming in and keep losing them in email,
        voicemail, and chat.
      </p>

      <h2 id="why-leads-go-quiet" className={h2}>
        Why leads go quiet
      </h2>
      <p className={p}>
        Follow-up is easy to postpone because it is rarely urgent in the same way a patient at the desk is urgent. The
        work then piles up: voicemails from Tuesday, a chat from Wednesday, a “call me back” note on a sticky pad. By
        Friday the list feels stale, so it waits until Monday, and some of those people have already booked elsewhere.
      </p>
      <p className={p}>
        A missed first reply also makes the second one harder. You are no longer answering a fresh question; you are
        trying to restart a conversation. That is still worth doing. It is just slower than a same-day call or email.
      </p>

      <h2 id="what-belongs" className={h2}>
        What belongs on today’s list
      </h2>
      <ul className={ul}>
        <li>New inquiries from the last day that have not had a reply.</li>
        <li>Missed calls or texts with a number you can actually reach.</li>
        <li>Quotes, consult offers, or treatment plans that were sent and not answered.</li>
        <li>People who asked to be called at a certain time, if that time is today.</li>
      </ul>
      <p className={p}>
        Keep the list short enough to finish. If twenty names appear, start with the newest inquiries and the ones closest
        to a booking. A list you cannot finish will be abandoned, which is how you got here.
      </p>
      <p className={p}>
        Each row only needs a name, a way to reach them, why you are contacting them, and the next step if they answer.
        You do not need a long history on the page you work from.
      </p>

      <h2 id="how-to-run-it" className={h2}>
        How to run the list without adding a second job to your day
      </h2>
      <p className={p}>
        Pick a window — many offices use late morning or the last hour before close — and treat the list as one block of
        work. One person owns it. If that person is also the front desk, protect the window the same way you would protect
        a scheduled appointment.
      </p>
      <p className={p}>
        An assistant can assemble the list from your inbox, missed-call log, and web form, then hand it to you. That is
        often more reliable than asking someone to remember who went quiet. We wrote about the front-desk side of this in{" "}
        <Link href="/blog/when-the-front-desk-is-with-a-patient" className={a}>
          when your front desk is with a patient, who takes the next call?
        </Link>
      </p>
      <p className={p}>
        If you use{" "}
        <Link href="/packages" className={a}>
          automated follow-up
        </Link>
        , review what it already sent before you call. Duplicating a message the person just received wastes the call and
        confuses them.
      </p>

      <h2 id="what-not-to-automate" className={h2}>
        What not to automate
      </h2>
      <p className={p}>
        Do not auto-send medical advice, pressure someone who asked to be left alone, or follow up a complaint with a
        sales script. If a person said they need to talk to a provider, the next step is that conversation, not another
        generic email.
      </p>
      <p className={p}>
        A Monday look at how many new leads came in, and how many are still waiting, helps you see whether the daily list
        is working. That is the subject of{" "}
        <Link href="/blog/monday-numbers-snapshot" className={a}>
          what to put in a Monday numbers snapshot
        </Link>
        . If you want help setting this up,{" "}
        <Link href="/contact-us" className={a}>
          contact us
        </Link>
        .
      </p>
    </>
  );
}

function MondaySnapshotArticle() {
  return (
    <>
      <p className={p}>
        A local service business already has numbers. They live in the calendar, the phone log, the payment system, and
        sometimes a spreadsheet someone updates when they remember. The problem is rarely that the figures do not exist.
        It is that they are not in one place on Monday morning, when you could still change the week.
      </p>
      <p className={p}>
        A Monday snapshot is a short list of those figures, looked at once, with a few decisions attached. It is not a
        full financial report and it is not a dashboard project. If a number takes half an hour to find, it does not
        belong on this list until you have a simpler way to get it.
      </p>

      <h2 id="why-monday" className={h2}>
        Why Monday, and why a short list
      </h2>
      <p className={p}>
        Monday is early enough to fill open slots, call people who went quiet last week, and notice a staffing gap before
        Wednesday. A daily version can help later. Start weekly so the habit has a chance to stick.
      </p>
      <p className={p}>
        Short matters because an owner who also treats patients or runs jobs will not sit down with ten tools. Five or six
        numbers, written the same way each week, are enough to see movement.
      </p>

      <h2 id="the-numbers" className={h2}>
        The numbers that usually matter
      </h2>
      <ul className={ul}>
        <li>Booked appointments for the week ahead, and how many open slots remain on the busiest days.</li>
        <li>No-shows and late cancellations from the week just ended.</li>
        <li>New inquiries — calls, forms, chats, and walk-in requests — and how many still need a reply.</li>
        <li>Follow-ups that are due today or this week, if you keep a list like the one in{" "}
          <Link href="/blog/same-day-follow-up-list" className={a}>
            a same-day follow-up list for leads that went quiet
          </Link>
          .
        </li>
        <li>Revenue or deposits collected last week, if you already have a clean figure. Skip it if you would be guessing.</li>
      </ul>
      <p className={p}>
        Med spas and clinics may also track consults that have not yet booked a treatment. Home-service businesses may
        track quotes out and jobs scheduled. Use the versions that match how you sell, and keep the total count small.
      </p>

      <h2 id="how-to-gather" className={h2}>
        How to gather them without logging into five tools
      </h2>
      <p className={p}>
        Assign one place the snapshot lives — a single page, a printed sheet, or an email you send yourself. Then assign
        one person, or a{" "}
        <Link href="/virtual-employee" className={a}>
          virtual employee
        </Link>
        , to fill it from the systems you already use. The work should be copying figures you trust, not rebuilding them
        from memory.
      </p>
      <p className={p}>
        If two systems disagree, pick a source of record for each number (the calendar for bookings, the phone log or
        receptionist report for missed calls) and do not average them. A consistent source is more useful than a precise
        but shifting one.
      </p>

      <h2 id="what-to-do" className={h2}>
        What to do with the snapshot
      </h2>
      <p className={p}>
        Look for two things: holes in this week’s calendar, and people who are still waiting on you. Those turn into
        actions — a few outreach calls, a staff schedule change, or a note to fix a form that is dropping inquiries.
      </p>
      <p className={p}>
        If you want a second set of eyes on what to include for your kind of business,{" "}
        <Link href="/contact-us" className={a}>
          send us a note
        </Link>
        . We also send a short email,{" "}
        <Link href="/bippi-brief" className={a}>
          The Bippi Brief
        </Link>
        , every other Tuesday, including practical notes like this one.
      </p>
    </>
  );
}

const revenueRow = "border-t border-[var(--line-200)]";
const revenueLabel = `${revenueRow} px-4 py-3 text-left font-medium text-[var(--navy-900)]`;
const revenueValue = `${revenueRow} px-4 py-3 text-right font-semibold tabular-nums whitespace-nowrap text-[var(--navy-900)]`;

function HealthcareAiEraArticle() {
  const bookHref = ctaHref(`/contact-us#${CONTACT_FORM_ID}`, "blog-healthcare-ai-era", "schedule-conversation");

  return (
    <>
      <p className={p}>
        We live in a world where we can order groceries, transfer thousands of dollars, book international flights and
        purchase a car from our smartphones. Yet, when a physician refers a patient to a medical specialist, the process
        often begins with a fax machine.
      </p>
      <p className={p}>Let that sink in.</p>
      <p className={p}>
        Some of the most technologically advanced medical professionals in the world, performing robotic surgery and
        utilizing sophisticated diagnostic imaging, are still relying on administrative workflows that haven&apos;t
        fundamentally changed in decades.
      </p>
      <p className={p}>And it&apos;s costing them patients, revenue and valuable time.</p>

      <h2 id="referral-leakage" className={h2}>
        The Silent Revenue Killer: Referral Leakage
      </h2>
      <p className={p}>Imagine a primary care physician referring a patient to a neurosurgeon.</p>
      <p className={p}>
        The referral arrives by fax. It sits in a queue until an employee has time to review it. Someone manually enters
        the patient&apos;s information into the electronic health record, reviews the documentation and attempts to contact
        the patient.
      </p>
      <p className={p}>The patient doesn&apos;t answer. A voicemail is left. Days pass. The office becomes busy, and nobody follows up.</p>
      <p className={p}>Meanwhile, the patient schedules an appointment with another specialist.</p>
      <p className={p}>The practice never realizes what it lost.</p>
      <p className={p}>This is known as referral leakage, and it&apos;s a problem hiding in plain sight throughout healthcare.</p>
      <p className={p}>Consider the everyday challenges facing medical practices:</p>
      <ul className={ul}>
        <li>Overwhelmed administrative staff.</li>
        <li>Unprocessed faxes and referral documents.</li>
        <li>Repetitive manual data entry.</li>
        <li>Delays in contacting new patients.</li>
        <li>Endless telephone tag.</li>
        <li>Inconsistent patient follow-up.</li>
        <li>Limited visibility into referral conversion rates.</li>
        <li>Rising payroll and operational expenses.</li>
      </ul>
      <p className={p}>
        A survey of 302 medical practice leaders highlighted in an October 2026 MGMA webinar found that 64% reported using
        a fax platform that wasn&apos;t integrated with their electronic health record system.
      </p>
      <p className={p}>
        The problem isn&apos;t necessarily the employees. It&apos;s the outdated infrastructure they&apos;re expected to work
        with.
      </p>

      <h2 id="enter-agentic-ai" className={h2}>
        Enter Agentic AI
      </h2>
      <p className={p}>Artificial intelligence has evolved far beyond chatbots that simply answer questions.</p>
      <p className={p}>
        A new generation of technology, known as Agentic AI, can independently execute multistep administrative workflows
        while operating within established rules and escalating exceptions to human staff.
      </p>
      <p className={p}>
        For medical practices, this means the referral process can now be largely automated, from the moment a referral
        arrives to the moment a patient schedules an appointment.
      </p>
      <p className={p}>Here&apos;s what that looks like.</p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 1: Receive.</strong> An incoming referral arrives
        through an existing fax or supported digital document channel.
      </p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 2: Read and Understand.</strong> AI identifies the
        referral and extracts relevant patient demographics, insurance information, referring physician details and other
        pertinent information.
      </p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 3: Process.</strong> The system checks for duplicate
        records and, where supported, creates or updates the patient&apos;s electronic health record.
      </p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 4: Communicate.</strong> The patient receives a
        personalized message from the practice with an opportunity to schedule an appointment.
      </p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 5: Schedule.</strong> The patient selects an available
        appointment through a self-scheduling link connected to the practice&apos;s supported scheduling system.
      </p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 6: Follow Up.</strong> If the patient doesn&apos;t
        respond, automated outreach continues according to established rules. Exceptions are directed to the appropriate
        staff member.
      </p>
      <p className={p}>
        <strong className="font-semibold text-[var(--navy-900)]">Step 7: Track and Report.</strong> Practice administrators
        can monitor referrals, appointment conversion rates, response times and referring provider activity through a
        centralized dashboard.
      </p>
      <p className={p}>A process that once took days could now take minutes.</p>

      <h2 id="unprocessed-referral-worth" className={h2}>
        What Is an Unprocessed Referral Really Worth?
      </h2>
      <p className={p}>
        Let&apos;s assume a specialty medical practice loses just two potential new patients each business day because of
        delays, insufficient follow-up or administrative inefficiencies.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--line-200)]">
        <table className="w-full min-w-[22rem] border-collapse text-[17px] leading-7">
          <thead>
            <tr>
              <th
                colSpan={2}
                scope="colgroup"
                className="bg-[var(--tint-050)] px-4 py-3 text-left text-base font-bold text-[var(--navy-900)]"
              >
                Potential revenue opportunity
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className={revenueLabel}>
                Missed patients per business day
              </th>
              <td className={revenueValue}>2</td>
            </tr>
            <tr>
              <th scope="row" className={revenueLabel}>
                Business days per month
              </th>
              <td className={revenueValue}>22</td>
            </tr>
            <tr>
              <th scope="row" className={revenueLabel}>
                Missed patients per month
              </th>
              <td className={revenueValue}>44</td>
            </tr>
            <tr>
              <th scope="row" className={revenueLabel}>
                Illustrative revenue per patient
              </th>
              <td className={revenueValue}>$1,000</td>
            </tr>
            <tr>
              <th scope="row" className={revenueLabel}>
                Potential monthly revenue
              </th>
              <td className={revenueValue}>$44,000</td>
            </tr>
            <tr className="bg-[var(--tint-050)]">
              <th scope="row" className={revenueLabel}>
                Potential annual revenue
              </th>
              <td className={revenueValue}>$528,000</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={p}>That&apos;s more than half a million dollars in potential annual revenue.</p>
      <p className={p}>
        For surgical specialties, where an individual patient may require diagnostic procedures, ongoing treatment or
        surgical intervention, the financial implications could be considerably greater.
      </p>
      <p className={p}>
        Actual revenue will vary by specialty, reimbursement, patient needs and conversion rates. But the question every
        practice owner should be asking is:
      </p>
      <p className={p}>How much revenue are we losing that we don&apos;t even know we&apos;re losing?</p>

      <h2 id="real-practices" className={h2}>
        Real Practices. Real Results.
      </h2>
      <p className={p}>AI referral automation is no longer a theoretical concept.</p>
      <p className={p}>
        Healthcare automation provider Medsender has reported results from medical practices implementing its technology,
        including:
      </p>
      <ul className={ul}>
        <li>A threefold increase in referral bookings in one region of Anne Arundel Dermatology.</li>
        <li>A 92% reduction in referral triage time at Florida Gulf Coast ENT.</li>
        <li>Half of referred patients scheduling within minutes of initial contact at Piedmont Plastic Surgery and Dermatology.</li>
      </ul>
      <p className={p}>
        While these are vendor-reported outcomes and individual results will vary, they illustrate the potential of
        modernizing one of healthcare&apos;s most important administrative processes.
      </p>

      <h2 id="empower-employees" className={h2}>
        AI Should Empower Employees, Not Replace Compassion
      </h2>
      <p className={p}>
        The objective isn&apos;t to eliminate the human element of healthcare. It&apos;s to eliminate the repetitive
        administrative work that prevents employees from delivering it.
      </p>
      <p className={p}>
        Instead of spending hours processing documents, manually entering information and repeatedly calling patients,
        employees can focus on complex cases, patient concerns and meaningful interactions.
      </p>
      <p className={p}>
        Properly implemented systems must also incorporate HIPAA safeguards, appropriate Business Associate Agreements,
        encryption, audit trails and human oversight.
      </p>
      <p className={p}>Clinical decisions must remain in the hands of qualified healthcare professionals.</p>

      <h2 id="competitive-advantage" className={h2}>
        The Competitive Advantage Is Speed
      </h2>
      <p className={p}>Patients are consumers. Their expectations have changed.</p>
      <p className={p}>
        When someone is experiencing pain, awaiting a diagnosis or seeking a surgical consultation, they don&apos;t want to
        spend a week waiting for a telephone call.
      </p>
      <p className={p}>
        The practice that responds quickly, communicates effectively and makes scheduling convenient has a significant
        competitive advantage.
      </p>
      <p className={p}>
        Tomorrow&apos;s most successful medical practices won&apos;t necessarily be the ones with the largest administrative
        teams. They will be the ones that use technology most effectively.
      </p>

      <h2 id="bringing-practices-into-the-ai-era" className={h2}>
        Bringing Medical Practices Into the AI Era
      </h2>
      <p className={p}>
        At BippiBot, we are exploring intelligent healthcare automation solutions designed to modernize medical practice
        operations, improve patient access and reduce unnecessary administrative burdens.
      </p>
      <p className={p}>
        From AI-powered referral management to patient communication and automated scheduling, the opportunities to
        improve practice efficiency are unprecedented.
      </p>
      <p className={p}>The future of healthcare administration is already here.</p>
      <p className={p}>
        The question is no longer whether medical practices should embrace AI. It&apos;s how much continuing to operate like
        it&apos;s 1995 is costing them.
      </p>
      <p className={p}>
        Interested in discovering how AI referral automation could benefit your medical practice? Let&apos;s have a
        conversation.
      </p>
      <p className={p}>
        Sources:{" "}
        <a
          href="https://www.pathlms.com/mgma/courses/329755/webinars/196170"
          target="_blank"
          rel="noopener noreferrer"
          className={a}
        >
          MGMA webinar, Oct 6, 2026
        </a>
        ,{" "}
        <a
          href="https://www.mgma.com/sponsored-solutions/agentic-impact-for-intake-and-beyond"
          target="_blank"
          rel="noopener noreferrer"
          className={a}
        >
          MGMA and Insight Health report
        </a>{" "}
        and{" "}
        <a href="https://medsender.com/referral-management" target="_blank" rel="noopener noreferrer" className={a}>
          Medsender
        </a>
        .
      </p>

      <div className="mt-10 border-t border-[var(--line-200)] pt-8">
        <p className="text-[17px] font-semibold leading-7 text-[var(--navy-900)]">Jay McCarthy</p>
        <p className="text-[17px] leading-7 text-[var(--navy-900)]/80">Founder | BippiBot, LLC</p>
        <p className="text-[17px] leading-7">
          <a href="tel:+17024032916" className={a}>
            702-403-2916
          </a>
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] p-6 sm:p-8">
        <a
          href={bookHref}
          data-cta="blog-healthcare-ai-era-schedule"
          {...ctaTarget()}
          className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] px-6 py-4 text-center text-lg font-semibold text-white transition hover:opacity-90 sm:w-auto"
        >
          Schedule a conversation
        </a>
        {BOOKING_URL ? (
          <p className="mt-3 text-sm leading-relaxed text-[var(--slate-500)]">
            This opens a calendar so you can book a discovery call.
          </p>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-[var(--slate-500)]">
            Book a discovery call. A live booking calendar is not connected on the site yet, so this opens the contact form
            and we will follow up to schedule a time.
          </p>
        )}
      </div>
    </>
  );
}

export const ARTICLE_BODIES: Record<string, () => ReactNode> = {
  "healthcare-ai-era": HealthcareAiEraArticle,
  "when-the-front-desk-is-with-a-patient": FrontDeskArticle,
  "same-day-follow-up-list": FollowUpArticle,
  "monday-numbers-snapshot": MondaySnapshotArticle,
};

export const ARTICLE_FAQS: Record<string, { question: string; answer: string }[]> = {
  "when-the-front-desk-is-with-a-patient": [
    {
      question: "Do I need new phone hardware to cover missed calls?",
      answer:
        "Usually not. Most offices can forward unanswered calls or add a text-back on the numbers they already use. The important decision is who or what answers when the front desk is busy, and what happens to the message after that.",
    },
    {
      question: "Can an AI receptionist book appointments for a med spa or clinic?",
      answer:
        "It can book the appointments you have authorized, on the calendar you connect, if the request is straightforward. Consults that need a provider’s judgment, or anything clinical, should still go to a person.",
    },
    {
      question: "What should callers hear after hours?",
      answer:
        "A short greeting that states when you are open, how to reach you in an urgent situation if you have one, and how to leave a message or request a callback. If you offer online booking, say so. Do not promise a same-night reply unless you actually provide one.",
    },
    {
      question: "Is this only for medical offices?",
      answer:
        "The same coverage problem shows up in dental offices, salons, and home-service businesses whenever the person who answers the phone is also helping someone in person. The examples here focus on med spas and clinics because that is a common case.",
    },
  ],
  "same-day-follow-up-list": [
    {
      question: "How long should I keep calling a quiet lead?",
      answer:
        "Set a simple rule and stick to it — for example, a same-day reply, one follow-up a few days later, and a last check-in after a week or two. Stop when the person asks you to, and do not keep a name on the daily list once you have reached that limit.",
    },
    {
      question: "Should follow-up be a call, a text, or an email?",
      answer:
        "Use the channel they used first, unless they told you otherwise. A missed call often deserves a call or a short text. A form submitted by email can be answered by email, with a phone follow-up if you do not hear back.",
    },
    {
      question: "What if we do not have a CRM?",
      answer:
        "A shared document or a consistent mailbox flag can hold a daily list. A CRM helps when the volume grows, but it is not a requirement for starting the habit.",
    },
    {
      question: "Can this list be built automatically?",
      answer:
        "Yes, if your inbox, phone log, and forms can be read in one place. Someone should still scan it before you start calling, so you do not contact people who already booked or who asked not to be reached.",
    },
  ],
  "monday-numbers-snapshot": [
    {
      question: "How much time should a Monday snapshot take?",
      answer:
        "Aim for fifteen to twenty minutes once the figures have a source of record. If it takes an hour, shorten the list or fix how the numbers are collected before you add more items.",
    },
    {
      question: "Do I need special software?",
      answer:
        "No. Use the calendar, phone log, and payment tools you already have. Software only helps if it saves you from logging into each one by hand and if you trust the figures it shows.",
    },
    {
      question: "What if my numbers are incomplete the first few weeks?",
      answer:
        "Write down what you have and note what is missing. A partial snapshot is still useful, and the gaps tell you what to connect next.",
    },
    {
      question: "Should I share the snapshot with the whole team?",
      answer:
        "Share the parts the team can act on — open slots, unpaid no-shows that need a policy reminder, follow-ups that are due. Keep pay and personal patient details on a need-to-know basis.",
    },
  ],
};
