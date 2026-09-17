---
id: PE-BZS-002
type: product-epic
template_id: TEMPLATE-PRODUCT-EPIC
product_id: PE-BZS-002
version: 0.4.3
status: Ready for Technical Specification
owner: BZS founder
stakeholders:
  - BZS engineering maintainers
target_horizon: Bolivia phase-zero MVP by 2026-09-30
created: 2026-09-10
last_reviewed: 2026-09-16
---

# PE-BZS-002: Mobile-First Mindfulness MVP

## Executive Summary

Deliver a concrete, bilingual mindfulness web MVP by **2026-09-30**, initially for a controlled pilot of **20-30 personal contacts in Bolivia**. The founder will recruit meditation, yoga, and martial-arts teachers and people associated with similar centers. The institutions are recruitment relationships, not organization accounts or a B2B product.

The first useful loop is a relevant 3-10 minute practice without registration, followed by optional account-based continuity. Registered Free users keep the useful daily loop, favorites, and basic history. Premium adds two thematic paths, progression, a suggested weekly routine, and an ambient timer with saved presets. The agreed monthly and annual subscription remain MVP scope. English and Spanish remain product languages; Bolivia is the only acquisition and launch market in phase zero.

The founder writes the content, develops and operates the product, and reviews usage and feedback. **ElevenLabs has been evaluated and accepted by the founder**, as reported on 2026-09-13. The initial external cash budget is **USD 1,000**; founder development and writing are already covered. Reliable foreground audio is required, with screen sleep prevention requested as an optional progressive enhancement during visible practice. Native background audio with a powered-off display, guaranteed position persistence, and advanced inactive-account/history lifecycle policies are explicitly deferred after the MVP.

This is a definition ready for Technical Specs, not a claim of implementation, provider integration, profitability, or completed independent QA. The immediate task is a usable, subscribable product for a small known cohort, followed by fast founder-led iteration through the end of 2026.

## Phase-Zero Decisions And Precedence — 2026-09-13

These direct founder decisions replace conflicting launch gates, cohort requirements, budget examples, and mandatory investigations from v0.3.0. They are product-level overrides, not claims that deferred technical behavior already works.

| Area | Phase-zero decision | Owner / checkpoint |
|---|---|---|
| Initial market | Bolivia only. Expand later to the rest of Latin America, then other world markets. | Founder; expansion timing follows evidence |
| Recruitment | Approximately 20-30 friends/contacted teachers of meditation, yoga, martial arts, and similar centers. | Founder; initial invitations around MVP delivery |
| Languages | Keep the ES/EN product and defined bilingual catalog. No minimum English-speaking cohort or quota of 50 people per language. | Founder; reviews content in both languages |
| Content | Founder writes and reviews the scripts using their own meditation and writing expertise. | Founder; phased delivery during September |
| Narration | ElevenLabs selected on the founder's reported successful evaluation. Do not repeat a human-versus-AI vendor-selection study as a launch condition. | Founder; final-asset review remains part of delivery |
| Spending | USD 1,000 initial external cash envelope. Narration investment is expected to stay below USD 1,000/year; that is not a second additive launch budget. | Founder; tracks actual external spending |
| Engineering | Founder provides development and uses their adopted SaaS framework, specification-driven development, and harness workflow. | Founder; scope-driven Technical Specs and targeted evidence |
| Audio limitations | Uninterrupted background playback with a powered-off display and broad device matrices are deferred post-MVP. Screen sleep during visible practice is requested as an optional progressive enhancement where supported; if rejected or unsupported, practice continues normally with clear guidance to keep the app visible and one-tap retry/resume from the last available position on interruption. | Founder and Engineering; record actual feedback for later prioritization |
| Accounts/history lifecycle | Advanced inactivity rules, retention schedules, cleanup, and lifecycle automation deferred post-MVP. Basic history and account isolation stay in scope. | Founder; review after MVP according to actual need |
| Offer | Accept USD 5.99/month and USD 49/year as the initial test offer. No founder pass or lifetime offer added. | Founder; may revise from actual feedback |
| Business identity | Biozenses, established in Bolivia as reported by the founder. A possible US LLC is future work, not a prerequisite. | Founder |
| Tax/billing assistance | Refer operational tax, invoicing, and related questions to Biozenses staff in Bolivia via the configured reference telephone. | Founder / Bolivia staff; provide the actual phone before inviting users |
| Acquisition after pilot | Consider Facebook promotion after one or two months of the friend pilot. | Founder; budget and timing decided from pilot experience |
| Milestones | Concrete MVP at the end of September; flexible iteration and a minimally stable user base sought by year-end 2026; broader and more ambitious acquisition objectives for 2027. | Founder; these are goals, not guaranteed outcomes or invented numeric targets |

The telephone support route is a customer-service decision; it does not identify a payment processor or certify tax treatment. The concrete subscription checkout, settlement route, displayed payable amount, and provider integration remain bounded delivery tasks for the Bolivian business. They do not require forming a US company or an international tax platform.

## Problem

### Current Behavior And Initial Audience

Biozenses needs a coherent daily practice loop and a clear paid offer. For phase zero, test these with the founder's reachable Bolivian contacts rather than attempting a broad international acquisition launch.

Participants may already use meditation, yoga, martial-arts practice, free audio, or other apps. Learn when they would actually use Biozenses, what interrupts practice, and which paid capabilities they find useful. Personal familiarity and professional interest make the cohort practical to recruit but do not establish representative market demand.

The everyday situations remain before a meeting, between tasks, after a demanding workday, and preparing to rest. The initial audience can include experienced teachers; onboarding must also remain understandable to the people they may later recommend the app to. No medical diagnosis, treatment, or assessment is included.

### Positioning

| Language | Product promise | Premium explanation |
|---|---|---|
| English | A guided 3-10 minute pause to return to your day with more clarity. | Continue with complete guided paths, a simple weekly routine, and a timer you can adapt to your practice. |
| Spanish | Una pausa guiada de 3-10 minutos para volver a tu día con más claridad. | Continúa con recorridos guiados completos, una rutina semanal sencilla y un temporizador adaptable a tu práctica. |

The initial differentiator is situational relevance, the founder's editorial method, natural bilingual guidance, and useful continuity. ES/EN alone is not claimed as a unique advantage. Sessions follow a recognizable sequence: arrive, practice one skill, and close with a simple transition back to the day. Do not present the founder's expertise or synthesized voice as independently established clinical authority.

### Competitive Context

The following dated references informed the offer in the 2026-09-10/12 review. They are product inspirations, not live price comparisons or a requirement to match every leading app before the Bolivia pilot.

| Reference and primary source | Documented strength | Biozenses implication |
|---|---|---|
| [Headspace](https://www.headspace.com/subscriptions) | Guided meditation and content organized around everyday needs | Provide a clear introductory learning path and an obvious next practice. |
| [Calm](https://www.calm.com/) | Rest-oriented experiences, narration, and an extensive audio offering | Prioritize voice, pacing, and sound quality; do not compete on catalog volume or celebrity production. |
| [Balance](https://support.balanceapp.com/hc/en-us/articles/4407704821531-How-does-personalization-work) | Recommendations/personalization informed by experience, goals, and preferences | Ask only questions that change the recommendation; use transparent deterministic selection in this MVP. |
| [Waking Up](https://www.wakingup.com/) | An introductory course connecting practice and learning, with a defined editorial perspective | Establish an identifiable method and progression after the introduction. |
| [Insight Timer](https://help-app.insighttimer.com/support/solutions/articles/67000664579-how-much-does-insight-timer-cost-) | Substantial Free functionality alongside MemberPlus content and features | Keep Free useful indefinitely and make the paid expansion explicit. |
| [Medito](https://meditofoundation.org/medito-app/) | Free meditation, courses, breathing, and access without an account | Short audio and low-friction entry alone cannot justify a subscription. |

Do not reopen worldwide competitive research as a September delivery dependency. Test the selected small offer with actual participants. International market, pricing, and distribution research can follow the Bolivia pilot.

### Affected Actors

| Actor | Need |
|---|---|
| Visitor / invited pilot participant | Start a useful practice without an account and understand pilot limitations |
| Registered Free returning user | Repeat eligible practice and save basic continuity |
| Premium user | Use the concrete paid paths/routine/timer and manage their subscription |
| Founder | Write, deliver, monitor, and improve a bounded product within the available cash and time |
| Biozenses Bolivia staff | Receive customer tax/invoicing/support enquiries through the reference telephone |

## Desired Outcome

An invited person can choose a situation and time, complete a practice, return with saved preferences/history, understand Premium, and use the actual available subscription flow. The founder can see basic use, receive feedback, and make quick product decisions without waiting for statistically mature cohorts.

### Pilot Measurement

Use a small set of events or a simple report/export that the founder can inspect. A dedicated analytics platform, complex dashboard, advanced cohort attribution, and automated experiment system are not required. Manual review and direct participant feedback are valid for this cohort.

| Signal | Definition and use in phase zero |
|---|---|
| First value | Entry-flow starters who complete their first guided practice; show counts alongside any percentage |
| Entry friction | Time from entry to first audible playback among starters; inspect abandonment separately |
| Completion and interruption | Started/completed guided practices, timer use separately, and reported playback problems |
| Return | Another completed practice on a later day, with first-week and fourth-week observations only when enough time has elapsed |
| Premium usefulness | Paid or explicitly identified test access, path reuse, timer use, reasons to subscribe or decline |
| Payment reliability | Actual successful/failed purchases, cancellations, and refund/support incidents |
| Direct feedback | Founder records recurrent usability, narration, language, content, and offer feedback without unnecessary sensitive details |
| Cash cost | Actual external spending, paying users, receipts, fees, refunds, and service commitments |

The previous 60% activation, 70% completion, 20% first-week return, 15% fourth-week return, <90-second entry, 3% conversion, and 60% monthly paid-retention values are **optional comparison hypotheses**, not phase-zero release gates. The previous 100-200 participants, 50 per language, 50 payers observed for 60 days, and three profitable months are not prerequisites for the September MVP.

Do not invent retention for cohorts that have not reached their observation window. Identify internal or complimentary access separately from purchases, and do not report annual access as renewal evidence. Basic history stays account-owned; guest return measurement can remain device-limited. No fingerprinting, emotional text in advertising analytics, or email-open tracking is required. Advanced history/lifecycle analysis is post-MVP.

## Journeys

```mermaid
flowchart TD
    subgraph PrimaryLoop["Primary Habit Loop (Daily Practice)"]
        A["1. Calm Arrival\n(Clean 'Today' View, ES/EN toggle)"] --> B["2. Context Check-in\n(Moment + Time in 2 taps)"]
        B --> C["3. One Recommendation\n(Fits context, 1-tap 'Begin Practice')"]
        C --> D["4. Immersive Player\n(Settle Buffer + Screen Sleep Mitigation + Readable Transcript)"]
        D --> E["5. The Golden Window\n(Soft Chime + Unbiased Reflection + Deliberate Save)"]
        E --> F["6. Returning Flow\n(Personalized Greeting + Obvious Next Step + Zero Guilt)"]
        F --> B
    end

    subgraph SubscriptionFlow["Subscription Journey (Ethical Paywall)"]
        G["Deliberate Action\n(User taps locked path or timer preset)"] --> H["Transparent Offer Screen\n($49/yr or $5.99/mo, provider-settled currency)"]
        H --> I["Resilient Checkout\n(Bolivian identity, clear cancellation terms)"]
        I --> J["Immediate Entitlement\n(Full paths, weekly routine, ambient presets)"]
    end

    subgraph RecoveryMechanisms["Resilience & Recovery"]
        K["Call / App Switch Interruption\n(Resume from last available position or Restart)"]
        L["Network / Stream Failure\n(Instant retry or switch to Readable Transcript)"]
        M["Display Sleep Mitigation\n(Optional progressive screen lock; clean resume on return)"]
    end
```

### Primary Journey: Daily Practice & Habit Loop

1. **Calm Arrival:** An invited person opens `Today` at any common mobile width. They see a serene, distraction-free interface anchored by "The Pure River Stone" brand mark and circadian palette, with an immediate, discreet ES/EN toggle and no obstructive technical popups or jarring warning modals.
2. **Context Check-in (2 Taps):** They select their current everyday situation (Before a meeting, Between tasks, End of workday, Prepare to rest) and available time (3, 5, or 10 min), or tap a direct repeat action for an eligible favorite.
3. **Transparent Recommendation:** Biozenses presents one clear, highlighted practice card with a one-sentence explanation of why it fits the declared moment (e.g., *"To clear mental fatigue and settle before your next focus block"*). One primary action: **Begin Practice**.
4. **Presence & Accessible Player:**
   - Playback starts with a gentle 3-second settling buffer (a soft tone or calm silence) allowing the person to adjust posture and audio volume. When replaying a previously completed practice or directly resuming, this buffer may be omitted or skipped.
   - While practice is active and visible, the player requests screen sleep prevention as an optional progressive enhancement on supported browsers. If the request is rejected, revoked, or unsupported, practice continues normally without error.
   - The player displays gentle ambient guidance: *"Keep Biozenses visible during practice. We'll try to prevent the screen from turning off automatically."* An indicator confirms screen sleep prevention only while the lock is actively granted.
   - Screen sleep prevention is released upon session pause, completion, or leaving the player, and re-requested upon return only if practice remains active.
   - Essential controls (play, pause, seek, restart) and a prominent **Readable Transcript** toggle remain perceivable and operable at all times.
5. **The Golden Window (Reflection & Continuity):**
   - The session concludes with a soft, resonant completion chime.
   - An optional, unbiased 1-tap reflection asks: *"How do you feel right now?"* with balanced options (e.g., *Calmer*, *More focused*, *Restless or distracted*, or a clear *Skip* action).
   - Warm accomplishment acknowledgment: *"You dedicated 5 minutes to your well-being today."*
   - Continuity bridge: A simple account registration or sign-in flow allows saving history and favorites across devices. Linking guest activity to an account requires a deliberate user action per PAC-012, alongside a clear *"Continue as guest"* option that preserves progress locally.
6. **Returning Flow:** A returning user sees a warm, non-punitive greeting, their next sequential step (e.g., Day 2 of the 7-day path), favorites, and recent history. A Premium user additionally sees their active thematic path continuation and suggested weekly routine. Missed days never trigger punitive streak counters or guilt language.

### Subscription Journey: Ethical & Transparent Paywall

1. **Contextual Discovery:** Upgrade invitations appear only upon deliberate user actions (attempting to access locked thematic paths in *Focus* or *Unwind*, exploring full premium catalog entries, or configuring advanced timer sound presets). The daily Free practice loop is never interrupted by sales modals.
2. **Clear Value Proposition:** The offer screen presents an honest, side-by-side comparison:
   - *Current Free Plan:* 11 core practices (7-day introductory path + 4 situational standalone practices) and basic silent/bell timer, unlimited forever.
   - *Premium Plan:* Two complete 4-step thematic paths, structured 3-session weekly routine, and ambient timer with rain/white-noise audio and saved presets.
3. **Transparent Pricing & Terms:** The user chooses between **USD 49.00/year** (highlighted annual savings) or **USD 5.99/month**, displaying total charge, renewal intervals, self-service cancellation from Profile, and the local Biozenses Bolivia reference telephone for tax or invoicing assistance. Displayed currencies and final payable amounts depend on the supported checkout provider integration.
4. **Resilient Checkout & Entitlement:** The user identifies or creates the purchasing account before confirming payment through the supported checkout flow. A confirmed payment immediately grants Premium access across the account. If a user encounters a connection drop or navigates away during checkout, restoring the session or signing back in recovers the confirmed entitlement without duplicate billing.
5. **Subscription Management in Profile:** Users can view their active plan, paid-through date, billing receipts, and cancel future renewal through self-service settings. Cancellation immediately confirms that access remains active until the end of the paid period, and basic saved history and favorites are not deleted upon downgrade.

### Alternative, Recovery, And Edge Journeys

- **Interruption Recovery (Call / App Switch):** If an incoming call or app switch interrupts practice, returning to Biozenses offers to resume playback from the last available position; if the position cannot be recovered, a clear option to restart the practice is provided.
- **Audio/Network Stream Failure:** If audio streaming drops due to poor connectivity, the player shows a retry button alongside an immediate one-tap fallback to the **Readable Transcript**, ensuring the user can complete the practice without frustration. Unfinished sessions are never falsely marked complete.
- **Display Sleep & Screen Lock Mitigation:** During active playback, screen sleep prevention is requested as an optional progressive enhancement. If the user manually turns off their screen or the OS suspends audio, the player acknowledges the state upon return and offers to resume from the last available position or restart.
- **Guest-to-Account Continuity:** When a guest user decides to register or sign in, locally stored history, preferences, and introductory path completions link to the authenticated account upon deliberate confirmation.
- **Non-Punitive Absence:** Users returning after days or weeks of absence are greeted with welcoming continuity (*"Welcome back"*) without broken streaks, loss of progress, or shame-based notifications.
- **Graceful Downgrade on Expiry:** An expired subscription reverts cleanly to Free. Thematic audio is locked, but expiration does not delete existing saved personal history, favorites, or path progression records.

## Roles And Permissions

Returning is a behavior, not a paid role. A visitor, Registered Free user, or Premium user can return. Administrative permissions remain separate.

| Capability | Visitor | Registered Free / returning Free | Premium / returning Premium |
|---|---|---|---|
| Seven introductory sessions and four standalone Free practices | Unlimited | Unlimited | Unlimited |
| Basic silent timer and optional start/end bell | Included | Included | Included |
| English/Spanish and readable equivalents | Included | Included | Included |
| Eligible recommendation and replay | Free catalog | Free catalog with saved preferences | Full entitled catalog |
| Favorites, recent history, and introductory progress | Local/session continuity when available | Basic account-saved continuity | Same base capability |
| Premium outlines and designated Free samples | Browse | Browse | Browse and use full paths |
| Eight additional sessions in two four-step thematic paths | Locked | Locked | Included while entitled |
| Thematic progression and suggested three-session week | Not available | Existing progression retained on downgrade | Included with skip/repeat/replace |
| Rain/white-noise timer, volume, interval bells, up to three saved presets | Not available | Previous presets retained on downgrade, paid use locked | Included while entitled; background limitations apply |
| Optional weekly ES/EN reminder | Account required | Off by default, opt-in | Same option |
| Subscription management | Account required | Subscribe / inspect previous plan | View/cancel/recover current plan |
| Account assistance | Reference contact | Reference contact | Same assistance |
| Automated data export/deletion, inactivity cleanup, and advanced history lifecycle | Deferred | Deferred post-MVP | Deferred post-MVP |

Basic history is preserved as a Free benefit. Deferring history policy/automation does not remove it or introduce a Premium history quota. Persist only the minimum activity/preferences needed for the actual journeys, with authenticated ownership. No new retention schedule or inactivity purge is introduced in phase zero.

## Launch Catalog And Editorial Contract

Retain **19 distinct guided sessions in each language: 38 narrated versions and 38 readable equivalents**, plus two nonlinguistic ambient assets and one bell asset. The catalog totals **101 minutes per language / 202 minutes ES+EN**, including silence. One duration per session and one consistent primary voice per language bound production.

The founder owns scriptwriting, adaptation, and final editorial acceptance. ElevenLabs is the chosen narration source. These are delivery tasks, not a new external editorial team or repeated vendor-selection project.

| Catalog key | English / Spanish working title | Minutes | Access and purpose |
|---|---|---:|---|
| intro-01 | Arrive / Llegar al momento | 3 | Free introduction: noticing the present |
| intro-02 | Notice your breath / Notar la respiración | 3 | Free introduction: comfortable breath awareness |
| intro-03 | Notice your body / Notar el cuerpo | 5 | Free introduction: body awareness |
| intro-04 | Return your attention / Volver con la atención | 5 | Free introduction: noticing distraction without judgment |
| intro-05 | Make room / Dar espacio | 5 | Free introduction: observing thoughts without diagnosis |
| intro-06 | Pause in your day / Hacer una pausa en tu día | 7 | Free introduction: applying a skill to everyday transitions |
| intro-07 | Choose your next pause / Elegir tu próxima pausa | 7 | Free introduction: build a repeatable personal practice |
| situation-before-meeting | Before the meeting / Antes de la reunión | 3 | Free standalone: arrive and orient |
| situation-between-tasks | Between tasks / Entre tareas | 3 | Free standalone: pause before the next task |
| situation-end-workday | Close your workday / Cerrar la jornada | 5 | Free standalone: transition out of work |
| situation-prepare-rest | Prepare to rest / Prepararse para descansar | 5 | Free standalone: gentle evening pause |
| focus-01 | Notice the transition / Notar la transición | 3 | Premium Focus path: recognize the shift between tasks |
| focus-02 | Gather your attention / Reunir la atención | 5 | Premium Focus path: practice an attention anchor |
| focus-03 | Return after distraction / Volver después de una distracción | 7 | Premium Focus path: practice returning |
| focus-04 | Begin the next task / Comenzar la siguiente tarea | 10 | Premium Focus path: combine skills for the next activity |
| unwind-01 | End the workday / Terminar la jornada | 3 | Premium Unwind path: acknowledge a transition |
| unwind-02 | Notice and release effort / Notar y soltar el esfuerzo | 5 | Premium Unwind path: comfortable body awareness |
| unwind-03 | Leave space for the evening / Dar espacio a la tarde | 7 | Premium Unwind path: observe unfinished thoughts |
| unwind-04 | Settle into rest / Entrar en el descanso | 10 | Premium Unwind path: combine skills in an evening practice |

- Catalog keys are stable editorial identities. Access tier, locale, date, title, and version do not form part of a key; therefore the standalone keys use `situation-*`, not `free-*`.
- The table's working title and purpose are the authoritative source for a concise ES/EN draft description per localized session. Draft descriptions may be seeded for implementation, but they are not release-approved metadata until the founder reviews them; their rows remain unpublished until that review and the matching files are accepted.
- The seven introductory steps are suggested across seven days without calendar locks.
- Premium paths are Focus between tasks / Enfoque entre tareas and Unwind after work / Desconectar después del trabajo. Their matching standalone Free practices are labeled samples, not additional paid recordings.
- The weekly routine selects three existing eligible sessions using the chosen path, available time, and progression. Favor the next suitable step, allow repeat/skip/replace, and avoid unnecessary consecutive repeats when an equally suitable option exists. No runtime AI recommendation engine is required.
- Rain, white noise, bells, presets, and repeats are reusable utilities, not additional guided-session counts. Ambient customization applies to the timer; do not splice reviewed guided scripts or claim each combination is new editorial content.
- Timer controls include deliberate start, pause/resume, stop/mute, and clear elapsed/remaining time. Sound failure offers silence. Accurate foreground behavior is required; reliable background timing/bells follow the explicit post-MVP audio debt.
- Reviewed scripts/readable equivalents, intelligible audio, appropriate pauses, duration labels, and basic content/voice/sound rights records accompany publication. The founder's final review is sufficient for phase zero; five independent listeners per language and comparative human samples are no longer launch conditions.
- Record the founder's 2026-09-13 report of successful ElevenLabs evaluation as **owner-reported acceptance**, not as assistant-performed testing, named model/plan verification, or fabricated sample scores.
- Keep final accepted audio files for static playback. Disclose synthesized narration in ES/EN attribution with founder script/editorial authorship. Do not add runtime synthesis or voice cloning. The selected commercial plan/voice and assets must be usable for their intended release; routine production metadata is an implementation task, not a second supplier selection.
- No daily editorial production or fixed ongoing release cadence is promised. Improve scripts and audio from founder-reviewed pilot feedback.
- No diagnosis, acute-anxiety treatment promise, intensive breathwork, or forced breath-holding is added. MTC/biodescodification/Five Biological Laws remain outside the MVP and subscription promise.

## Bilingual Product And Reminder Contract

The application, released offer, 19-session catalog, readable equivalents, and core account/payment copy remain ES/EN. The single subscription covers both; language switching does not reset history or cause another charge. Bolivia-only marketing does not mean dropping English, and English availability does not authorize worldwide acquisition or checkout availability.

Spanish is the practical starting language for the local pilot, with a visible English switch. The founder reviews both languages. No language-balanced participant quota is required. Measure actual language use rather than recruiting abroad to satisfy an earlier sample target.

One weekly reminder remains an optional registered-user benefit, off by default and separately opted into through Profile or after first value. It respects selected language, weekday/time/time zone, offers unsubscribe, and contains no private check-in data. Unsubscribe stops practice reminders, not necessary account/billing messages. A link opened after Premium expiry leads to eligible Free content. Keep implementation small; no daily drip campaign or advanced reminder-attribution platform is required.

This spec update does not send invitations, reminders, or contact teachers/staff; the founder owns the recruitment plan.

## Commercial Offer And Subscription Lifecycle

### Phase-Zero Offer

- Free remains useful without a payment method or expiry.
- Premium includes the complete catalog, both thematic paths, progression, the suggested week, and ambient-timer configuration/presets, in ES/EN.
- **USD 5.99/month and USD 49/year** are founder-accepted starting test prices, not validated willingness to pay. Show the actual currency and final payable amount offered by the selected route; do not invent a BOB conversion or select a provider from language alone.
- Monthly and annual plans have the same capabilities. Clearly distinguish the annual charge from any monthly equivalent.
- The seller identity starts with Biozenses in Bolivia. No US LLC formation, international incorporation, or worldwide country matrix is a September prerequisite.
- Tax/invoicing and related assistance is coordinated by Bolivia staff through the reference phone. Automated tax-policy work, an in-house invoicing engine, and international expansion rules are outside phase zero. Ordinary plan cancellation remains available through the supported product/provider flow.
- The chosen payment route must support the actual business and settlement arrangements and reflect confirmed payments in entitlements. Paddle remains a possible candidate, not a decision or assertion that it accepts the business. Choose the simplest viable route during the subscription Technical Spec.
- The exact provider, account setup/credentials, contact phone, final displayed charge, and effective refund/customer terms are delivery configuration to complete before real charging. Do not use their remaining configuration to reopen agreed product scope; do not invent or mark them verified.
- No lifetime, two-year founder pass, automatic Premium trial, mid-term plan switching/proration, or native-app delivery promise is added to the initial offer.
- The permanent Free catalog is the trial experience. Do not interrupt active practice with sales prompts.

### Subscription States

| State/event | User-visible outcome | Access rule |
|---|---|---|
| Free / checkout not started | Free benefits and clear optional offer | Free catalog only |
| Payment pending or checkout abandoned | Accurate pending/failure/abandoned state with retry or status recovery | Free until payment is confirmed; no entitlement from a browser success page alone |
| First payment confirmed | Purchase acknowledged, plan and paid-through date visible | Premium granted to the purchasing account |
| Paid renewal confirmed | New paid-through date and billing record | Premium continues without resetting history or paths |
| Renewal canceled | Cancellation confirmation, no scheduled next renewal, exact access-end date | Premium continues through the already paid period |
| Renewal payment failed | Notice and supported payment recovery action | Existing paid period honored; no additional unpaid grace period promised in the MVP |
| Paid period expired | Clear Free state and optional resubscription | Paid content locked; saved history/favorites/progression retained |
| Refund requested | Acknowledged request and published policy/support route | A request alone does not revoke entitlement |
| Full refund/reversal confirmed | Refund status and effective access change explained | Revoke the refunded period's entitlement without removing any independently valid paid period; retain user data under its lifecycle policy |
| Restored sign-in / lost checkout return | Recover existing plan through the original account | No forced repurchase; repeated confirmations do not duplicate charges or access periods |

The provider integration defines precise failure/refund mapping, acknowledgements, and recovery. Repeated or delayed confirmations must not duplicate a subscription or remove an independently valid paid period. Local staff can handle exceptional billing/refund enquiries; that does not make unconfirmed payment a Premium entitlement.

For this phase, references above to retaining user data mean preserving the existing basic record without a new purge or inactivity policy. Automated retention, export, account-erasure workflows, and provider-record lifecycle reconciliation are explicitly post-MVP; do not infer a September implementation requirement from the prior version's lifecycle table.

## Phase-Zero Resources And Budget

**USD 1,000 is the initial external cash limit**, with the founder covering development and content-writing work. ElevenLabs expenditure is expected below USD 1,000/year. Treat that as an ongoing affordability constraint within the available cash, not authorization for USD 1,000 in narration plus another USD 1,000 in launch spending.

| Resource | Phase-zero treatment |
|---|---|
| Development, architecture, writing, meditation expertise | Provided by the founder; no new salaried team or USD 1,800/month founder cash draw is assumed |
| Voice generation, audio editing/tools, sound rights | Keep small within the initial envelope; ElevenLabs selected; record actual paid plan and spending |
| Hosting, domain, storage, and delivery | Reuse suitable existing resources where available; include incremental external costs in the same envelope |
| Checkout/transaction fees, email delivery, support costs | Record actual costs of the selected services; do not assume they are zero |
| Contingency and later Facebook promotion | Spend from remaining cash only after founder prioritization; no ad purchase is authorized by the roadmap |
| Time | Founder-owned delivery capacity; track material effort when useful without treating covered labor as an extra cash charge |

Do not allocate the entire envelope to audio before accounting for hosting and delivery. Actual spend/remaining cash is the useful phase-zero control; exact per-provider allocation is a delivery decision.

The earlier USD 4,056 content-production example, USD 3,000 fixed monthly operating/founder cost, 858/675-subscriber break-even examples, mature churn scenarios, six-month reserve gate, and USD 30,000 native budget were planning illustrations for a different operating model. **They are not the phase-zero budget, minimum customer count, or September release gate.** Do not describe covered founder labor as economically valueless; revisit sustainable remuneration and costs when planning expansion.

With actual costs, track receipts minus provider fees, refunds, and external service spending. Annual cash still funds a year of service rather than all being immediately available for expansion. The small friendly cohort cannot prove a repeatable acquisition cost or renewal rate. No profitability forecast or subscriber target is approved by this revision.

## Acquisition And Delivery Roadmap

| Period / milestone | Concrete intent | Acceptance or decision |
|---|---|---|
| By 2026-09-30 | Deliver the Bolivia phase-zero web MVP with the agreed Free/Premium offer, bilingual catalog, foreground practice, account continuity, and subscription capability | Founder reviews the phase-zero PACs and records known limitations |
| First 1-2 months of the pilot | Approximately 20-30 friends/teachers/associated centers use the product; founder monitors usage and collects direct feedback | Fix actual friction and prioritize content/offer changes; no minimum paid cohort or statistical gate |
| After 1-2 months, approximately Oct-Nov if September delivery holds | Consider Facebook promotion focused on Bolivia | Founder chooses timing and affordable spend from real pilot feedback; no automatic campaign or global expansion |
| Through 2026-12-31 | Iterate quickly, seek a more complete product and a minimally stable user base | Flexible aspiration; no claim that every deferred item or native app must be finished |
| 2027 | Broader acquisition and more ambitious goals | Define numeric targets, budgets, and Latin America/global sequencing after local evidence |

Recruitment is founder-led through known teachers and centers. This is not authorization for the assistant to contact anyone or buy advertising. One simple landing/offer entry is sufficient for September; the previous up-to-four situational acquisition pages per language are optional later work, not a launch gate.

A few days of internal/Free preview may precede paid activation while checkout is being completed. The full subscribable MVP remains the target; report any undelivered capability honestly rather than calling a Free-only preview complete.

The framework is used through [the adopted workspace alias](../../.saas/framework/AGENTS.md) and its [Technical Spec standard](../../.saas/framework/standards/technical/TECHNICAL_SPEC_STANDARDS.md). Small Technical Specs can proceed immediately, ordered around usable vertical slices: first practice/catalog; account continuity and paid features; subscription/customer contact; pilot reporting and reminders. Combine compatible work when it helps September delivery. No new harness platform or standards overhaul is required to build the product.

## Scope

### In Scope For Phase Zero

- Bolivia pilot and founder-led monitoring, with an end-of-September delivery target.
- Mobile-first responsive/installable PWA; ordinary browser use without installation.
- Today, Explore, Practice, and Profile, with a short or skippable check-in and deterministic recommendation.
- The defined 19-session bilingual catalog, readable equivalents, founder-written content, and ElevenLabs-produced accepted narration.
- Useful guest Free practice and registered preferences, favorites, recent history, and introductory progression.
- Premium thematic progression, suggested weekly routine, and the bounded ambient timer/presets.
- Functional monthly/annual subscription, account-owned entitlement, renewal/cancellation, payment recovery, and refund/support route.
- Foreground playback controls with screen sleep prevention requested as an optional progressive enhancement on supported mobile browsers, alongside clear retry/restart behavior.
- Optional weekly ES/EN reminder with consent/unsubscribe.
- Minimal private usage reporting and a real reference telephone for Bolivia staff support.

### Deferred Or Out Of Scope

- Native background audio with a powered-off display, guaranteed position persistence across OS task kills, full physical device matrices, advanced audio recovery, offline downloads, and native audio/container investigations: **post-MVP technical debt** (display sleep in foreground is mitigated as an optional progressive enhancement).
- Advanced inactive-account/history retention policy, automatic purge, advanced history analytics, self-service export/deletion, and full lifecycle automation: **post-MVP**. Keep basic history and data ownership.
- Broader Latin America/worldwide acquisition, US LLC formation, international tax automation, and native store distribution.
- The previous 100-200 participant/language-balanced study, independent narrator comparison, and minimum mature subscriber cohort as launch prerequisites.
- Large acquisition/SEO content libraries, complex analytics dashboards, paid-ad integrations, and automated growth experiments.
- Community, live sessions, organization accounts, marketplace, children profiles, wearables, open-ended AI chat, complex journaling, and runtime voice generation.
- Clinical or three-perspective modules, lifetime/founder passes, one-time packs, automated Premium trials, and daily content-production commitments.

## Business Rules

- **BR-001**: Home and content use everyday mindfulness situations, not diagnoses, diseases, or treatment claims.
- **BR-002**: Recommendations use declared situation/time/preferences and eligible activity, explain their fit, and do not claim clinical personalization.
- **BR-003**: Useful Free practice precedes required registration or payment.
- **BR-004**: Premium expands the advertised experience without removing the useful Free loop.
- **BR-005**: Released ES/EN content and functionality preserve equivalent intent and access, without imposing a bilingual recruitment quota.
- **BR-006**: Progress and reminder language support continuity without guilt or punitive streaks.
- **BR-007**: The initial release is the Bolivia web pilot. Native delivery options and international sequencing remain future decisions, not September prerequisites.
- **BR-008**: Any future three-perspective experience needs its own product decision and remains outside daily recommendations and Premium promises.
- **BR-009**: Returning behavior does not grant Premium; account access follows the agreed capability matrix.
- **BR-010**: One subscription covers both languages; language switching does not erase progression or charge again.
- **BR-011**: Confirmed payment/provider outcomes determine entitlement; pending or manipulated client state does not create paid access.
- **BR-012**: Canceling renewal honors the paid period. Expiration locks paid use without deleting existing basic saved history, favorites, or progression. Advanced retention/erasure automation is deferred.
- **BR-013**: Show the actual amount, currency, interval, renewal/cancellation/refund information, pilot audio limits, and local support contact before payment. Final payable currency and amounts depend on the supported provider integration.
- **BR-014**: No practice quotas, forced repeat check-ins, paid-history gate, or checkout interruption is added to the Free loop.
- **BR-015**: Subscription capability remains MVP scope. An incomplete checkout is reported as incomplete; a small controlled cohort does not justify fake payment success.
- **BR-016**: Sell currently available content and utility, not unbuilt apps, clinical effects, or guaranteed new-content cadence.
- **BR-017**: Weekly reminders require separate opt-in and support unsubscribe for both registered tiers; no private check-in data appears in them.
- **BR-018**: Repeats, presets, and sound combinations are not new guided sessions. Narration is attributed honestly and final accepted files play without runtime synthesis.
- **BR-019**: **Phase-zero audio standard**: native background audio with a manually powered-off display is deferred post-MVP. The player requests screen sleep prevention as an optional progressive enhancement during visible practice; if rejected, revoked, or unsupported, practice continues normally. Disclosed guidance, state-aware visual notice, and simple foreground retry/resume from the last available position are acceptable for this controlled pilot, including the paid offer; do not claim universal powered-off background playback or guaranteed position recovery.

## SaaS Scope, Ownership, And Tenant Model

- Single-tenant, multi-user B2C product with a global content/offer catalog and account-owned preferences, favorites, basic practice history, progression, presets, reminder settings, and subscription.
- Teachers and centers are participants/referrers, not tenant administrators. No organizations, member management, or tenant switching.
- Each account can access only its own private records. Minimal account ownership/entitlement checks apply even among friends.
- Basic history survives downgrade. Do not add automatic inactive-account deletion or a detailed retention schedule in this MVP.
- Advanced export/deletion and history lifecycle processes are deferred as requested. Account assistance uses the configured local reference contact; no automated erasure or indefinite-retention guarantee is advertised.
- No new personal data collection is added merely because analytics or later growth may benefit from it. Implementation chooses the minimum events needed for founder review.

## Product Acceptance Criteria

The stable PAC identifiers are preserved. Their phase-zero scope below replaces earlier criteria: in particular PAC-003/015 no longer require background-audio hardening, PAC-012 no longer requires advanced lifecycle automation, PAC-013 no longer requires large/mature cohorts, and PAC-016 uses the founder's confirmed narration choice. These deferrals are explicit; they are not falsely reported as tested behavior.

### PAC-001: First Value Without Registration

```text
Given an invited visitor using either product language
When they select a situation and time
Then they can start and complete an eligible Free practice without registration or payment
And the experience uses non-diagnostic mindfulness wording
```

### PAC-002: Basic Returning-User Continuity

```text
Given a signed-in returning Free or Premium user
When they open Today
Then they can see their saved preferences, favorites, recent history, and eligible next practice
And Premium also exposes thematic continuation, the suggested week, and saved timer presets
And missed days do not produce punitive language
```

### PAC-003: Foreground Practice And Display Sleep Mitigation

```text
Given a phase-zero participant practicing in the foreground
When audio playback is active and the view is visible
Then the player requests screen sleep prevention as an optional progressive enhancement where supported
And practice continues normally without error if the request is rejected, revoked, or unsupported
And essential play, pause, stop, readable transcript, and retry controls remain accessible
And an interruption offers clean resume from the last available position or restart
And incomplete playback is not silently counted as completed
And native OS background playback with a powered-off display and advanced recovery remain deferred post-MVP debt
```

### PAC-004: Bilingual Content And Offer

```text
Given the released ES or EN experience
When the user browses practice, account, and subscription information
Then the defined catalog and essential offer/access information have equivalent intent
And language switching keeps the same account, entitlement, and saved progression
And no international participant quota is required to accept the local pilot
```

### PAC-005: Mobile Web Pilot

```text
Given a participant opening the supported phase-zero web experience
When they use it at common phone widths, with or without PWA installation
Then first practice, sign-in, navigation, and the available subscription flow work without desktop-only interaction
And ambient guidance advises keeping Biozenses visible while screen sleep prevention is attempted
And no native store release or universal browser/device guarantee is required
```

### PAC-006: Concrete Free And Premium Boundary

```text
Given a Visitor, Registered Free user, and entitled Premium user
When each attempts the advertised capabilities
Then access matches the Roles And Permissions matrix
And Free includes the seven introductory sessions, four standalone practices, and the silent/bell timer
And Registered Free saves basic continuity while Premium unlocks eight additional sessions, both paths, routine, and ambient presets
And altered client state cannot grant protected content
```

### PAC-007: Defined Launch Catalog

```text
Given the phase-zero launch catalog
When the founder reviews the release
Then all 19 unique guided sessions have usable ES/EN audio and readable equivalents
And both four-step Premium paths can be followed and resumed with an account
And durations and unique-content counts match the delivered files
And completing the introduction offers useful Free continuation and optional Premium
```

### PAC-008: Actual Purchase And Confirmation Recovery

```text
Given a signed-in Free user and a configured supported checkout for the Bolivian business
When a monthly or annual purchase is confirmed
Then the purchased entitlement belongs to that account and its plan/paid-through date are visible
And pending, abandoned, or failed payment does not create Premium access
And recovering a lost checkout return does not require a duplicate purchase
```

### PAC-009: Renewal, Cancellation, And Downgrade

```text
Given an active Premium subscription
When renewal succeeds or the user cancels future renewal through the supported flow
Then the plan status and paid-through date reflect that result
And cancellation preserves the already paid period
And expiry restores Free access without erasing basic saved history/favorites/progression
And advanced account inactivity or retention automation is not required for this outcome
```

### PAC-010: Payment Recovery And Local Assistance

```text
Given a failed renewal, refund enquiry, or lost account access
When the person follows the displayed recovery or Biozenses Bolivia contact route
Then supported payment/sign-in recovery and the configured reference telephone are available
And a refund request alone does not revoke access
And confirmed payment/refund events apply the actual documented access change without duplicating or removing another valid paid period
And tax/invoicing enquiries are routed to local staff without claiming an automated international tax platform
```

### PAC-011: Recommendation Fit And Easy Repetition

```text
Given a chosen situation/time or saved preferences
When a practice is recommended
Then it is eligible and fits the available time, or a shorter fallback is explained
And the person can change preferences, skip repeat check-in, or replay a favorite
And Premium promotion does not hide an eligible Free continuation
```

### PAC-012: Private Basic Records And Explicit Lifecycle Deferral

```text
Given two different pilot accounts
When either views or updates preferences, favorites, history, progression, or subscription details
Then each can access only its own private records
And linking guest activity requires a deliberate user action
And plan expiration or downgrade does not delete the existing basic history
And automatic inactivity cleanup, retention schedules, self-service export/deletion, and advanced lifecycle workflows are recorded as post-MVP work rather than acceptance gates
```

### PAC-013: Founder-Usable Pilot Evidence

```text
Given approximately 20-30 invited Bolivian contacts
When the founder reviews simple usage reporting and direct feedback
Then actual starts, completions, returns, available payment outcomes, and recurring reported problems can inform iteration
And complimentary/internal access is distinguished from real purchases
And percentages are accompanied by counts and observation-window limitations
And no previous large-cohort, language quota, conversion, or profitability threshold blocks September delivery
```

### PAC-014: Optional Localized Weekly Reminder

```text
Given a registered Free or Premium user
When they choose to enable or disable their weekly reminder
Then reminder consent remains separate from practice/payment and respects language/schedule preferences
And unsubscribe stops future practice reminders without disabling necessary account/billing messages
And reminder content contains no private check-in text
And expired Premium access leads to an eligible Free continuation
```

### PAC-015: Bounded Foreground Timer Utility

```text
Given Free and Premium users trying the timer
When they start, pause/resume, mute, or stop it in the foreground
Then both have silence and an optional start/end bell, and Premium has rain/white noise, volume, interval bells, and up to three saved presets
And the timer requests screen sleep prevention as an optional progressive enhancement during active countdown
And a sound failure offers an accurate silent-timer fallback
And presets and sound combinations are not counted as new guided sessions
And background timing and powered-off screen playback are explicitly deferred under BR-019
```

### PAC-016: Founder-Accepted ElevenLabs Production

```text
Given the founder's reported successful ElevenLabs evaluation and founder-written content
When final ES/EN assets are prepared for release
Then the founder reviews script intent, pronunciation, pauses, duration, intelligibility, and the usable source/assets
And attribution identifies synthesized narration and founder editorial authorship
And accepted files are retained and served without runtime voice generation
And the founder tracks actual narration spending within the agreed cash constraints
And no repeated human-versus-AI study or five-listener-per-language gate is required
```

## Non-Functional Expectations

- **Isolation and access:** authenticated private records remain user-owned; confirmed subscription access is enforced. Familiarity with pilot participants does not replace these checks.
- **Usability and accessibility:** readable controls, keyboard/focus support, reduced-motion behavior, intelligible audio, and readable equivalents remain design requirements. Apply the adopted accessibility/visual standards proportionately to the actual critical journeys.
- **Audio:** usable foreground practice and timer are required, with screen sleep prevention requested as an optional progressive enhancement where available during visible practice. Native background audio with a powered-off display, guaranteed position persistence across OS task kills, sophisticated recovery, extensive physical device matrices, and offline support are accepted post-MVP debt. Disclose limitations cleanly; do not claim powered-off background playback is supported.
- **Basic reliability:** show failures clearly, support retry/restart and available resume, and avoid false completion or duplicate subscriptions. A lack of advanced lifecycle policy does not authorize deliberate loss of existing saved records.
- **Performance:** prioritize quick entry and loading of the essential practice. Technical Specs choose practical initial budgets and checks, without delaying the pilot for a new benchmarking platform.
- **Localization:** keep essential product/content and purchase information understandable in ES/EN; no global release or market coverage is implied.
- **Privacy scope:** collect only necessary account/activity data. Inactivity, retention, automated export/deletion, and advanced history policy are deferred. Do not advertise those deferred controls as implemented.
- **Operations:** the founder handles usage/feedback review; local staff receive enquiries via the configured phone. No new support SLA or international operations team is assumed.
- **Framework use:** follow the adopted SaaS framework, specification-first implementation, repository boundaries, and targeted verification. Apply the founder's explicit phase-zero product exceptions where this epic supersedes its prior behavior.

## Dependencies, Accepted Debt, And Risks

| ID | Phase-zero treatment | Owner / next action |
|---|---|---|
| R-001 | Native powered-off background audio is accepted post-MVP debt; display sleep in foreground is mitigated via progressive enhancement. | Founder/Engineering; advise pilot users, verify graceful fallback, and prioritize actual feedback |
| R-002 | Content is founder-written and ElevenLabs is selected. Deliver the 38 narrated versions and readable equivalents within available time/cash. | Founder; final-asset production and review |
| R-003 | Health-adjacent positioning stays non-diagnostic. | Founder; review actual copy rather than introducing medical scope |
| R-004 | Concrete subscription provider/settlement setup is still a delivery dependency for real charging. | Founder/Engineering; resolve early in subscription TS using the Bolivian identity |
| R-005 | Native platform, cost, and international expansion are later decisions. | Founder; revisit from local demand, not September store deadlines |
| R-006 | Small paid catalog may not generate willingness to renew. | Founder; learn from the friendly pilot without claiming proven demand |
| R-007 | Later paid acquisition could exceed the small cash envelope. | Founder; consider Facebook after 1-2 months and record actual costs |
| R-008 | Small familiar, mainly local-language sample is not representative. | Founder; record language used and feedback bias, no foreign recruitment quota |
| R-009 | Incorrect billing/entitlement can deny access or duplicate a charge. | Engineering; targeted purchase/cancel/recovery checks before charging |
| R-010 | Annual advance cash still funds future access; advanced inactivity/history lifecycle is separately deferred. | Founder; track spending and preserve existing basic records without premature policy automation |
| R-011 | Reference phone and actual checkout/customer-facing configuration are not yet supplied in this epic. | Founder/Bolivia staff; supply operational values before invitations/real charging as applicable |
| R-012 | Routine/sound variation does not necessarily create recurring value. | Founder; use direct feedback and actual repeat use |
| R-013 | Optional reminders can be unwanted if consent/unsubscribe is wrong. | Engineering; keep one opt-in weekly flow and verify withdrawal |
| R-014 | Narration source availability/rights can change over time. | Founder; retain accepted files and production records; no repeated selection study for launch |
| R-015 | Earlier staffing and production budget illustrations do not match the founder-funded launch. | Founder; use the USD 1,000 actual external envelope and covered development/writing |
| R-016 | Timer sound/bell behavior in background can fail like guided audio. | Founder/Engineering; include it in the same disclosed post-MVP audio debt |

### Explicit Post-MVP Deferrals

| Existing decision / acceptance references | Deferred work | September behavior |
|---|---|---|
| OD-008, BR-019, PAC-003/015, R-001/016 | Full physical device matrix, native powered-off background playback, guaranteed position persistence across task kills | Foreground practice with optional screen sleep prevention, clean ambient guidance, and resume from last available position or restart |
| OD-010, BR-012, PAC-012 | Advanced inactivity/retention rules, purge, automated export/deletion, advanced history lifecycle | Minimal owned records and useful basic history; contact route for account assistance |
| OD-001, BR-007, R-005 | Store platform/container selection, fixed mobile budget, international expansion, possible US LLC | Bolivia-only web pilot |
| OD-004/009, PAC-013 | Mature conversion/renewal validation, scaled acquisition benchmarks, numeric 2027 targets | Counts, direct feedback, founder decisions, and flexible iteration |

The founder expressly accepted these postponements on 2026-09-13. They do not require another product approval to write the corresponding Technical Specs. They also do not imply that all post-MVP work must be completed by December: year-end completeness and stable users are ambitions subject to actual progress.

## Rollout And Definition Of Done

1. **Definition complete for Technical Specs:** phase-zero market, owner, offer, content source, cash constraint, deadline, and permitted deferrals are recorded in this revision. Move ahead with focused implementation planning now.
2. **September delivery:** build and verify the smallest complete agreed journey and subscription capability using the existing repositories/framework. Produce content alongside development. Show the pilot notice and real reference contact.
3. **Founder acceptance:** review PAC-001 through PAC-016 under their revised phase-zero meaning. Require actual working foreground practice, basic isolation, correct access, and truthful purchase state; do not reintroduce waived audio/lifecycle/study gates.
4. **Controlled pilot:** invite roughly 20-30 known Bolivian contacts. The founder monitors use and collects feedback for one or two months. A completed product can have weak or unmeasured market results; record them honestly and iterate.
5. **Bolivia promotion:** consider Facebook after that experience, with founder-selected timing and affordable spending. A public promotion does not silently claim the deferred background behavior is solved.
6. **Later expansion:** use observed needs to order audio hardening, account lifecycle work, mobile delivery, Latin America and broader growth. Define 2027 targets after evidence and available budget.

If time pressure requires cutting any currently promised content or capability beyond the explicit deferrals, make the change visible in the product scope and offer before release; do not quietly label it delivered. No commit, production deployment, actual paid call, or external messaging is authorized merely by updating this spec.

## Decisions And Delivery Follow-Through

Historical OD identifiers remain stable. Closed product choices, implementation configuration, and post-MVP learning are distinguished; not every item below is an unresolved epic-definition question.

| ID | Phase-zero disposition | Owner / timing |
|---|---|---|
| OD-001 | **Deferred post-MVP:** native platform/budget; expansion order Bolivia -> Latin America -> wider world agreed. No US LLC prerequisite. | Founder; later planning |
| OD-002 | **Product choice closed:** founder authors content; ElevenLabs evaluated and accepted by founder report. Final audio/readable production and actual commercial plan/files are delivery work within the cash envelope. | Founder; September |
| OD-003 | **Closed:** Visitor/Free/Premium boundaries retained, including basic history, paths/routine, and ambient utility. Advanced lifecycle controls deferred. | Founder; accepted offer |
| OD-004 | **Learning after launch:** earlier numerical hypotheses do not gate the 20-30-person MVP. Founder reviews actual use/feedback. | Founder; first 1-2 months and ongoing |
| OD-005 | **Delivery configuration:** choose and verify the concrete supported checkout/settlement route for Biozenses Bolivia. No provider is invented or marked connected. | Founder/Engineering; subscription TS, before real charging |
| OD-006 | **Product choice closed:** Bolivia-only launch, Biozenses Bolivian identity, USD 5.99/month and USD 49/year accepted as starting test prices; local telephone assistance for tax/invoicing matters. Actual payable display and supported checkout terms are delivery configuration. | Founder/Bolivia staff; before real charging |
| OD-007 | **Closed phase-zero plan:** 20-30 personal contacts among teachers/centers, founder-led review, Facebook considered after 1-2 months. No foreign cohort quota or new acquisition platform. | Founder; September-November as progress allows |
| OD-008 | **Explicitly deferred:** no mandatory physical matrix before MVP; foreground screen sleep prevention (as an optional progressive enhancement) and honest ambient guidance replace the prior gate. | Founder/Engineering; post-MVP prioritization |
| OD-009 | **Learning after launch:** evaluate whether the accepted offer is useful and renewable. No market proof is needed to finish this definition. | Founder; actual cohort experience |
| OD-010 | **Explicitly deferred:** advanced inactive-account/history lifecycle and automation. Preserve basic history and user isolation. | Founder/Engineering; post-MVP |
| OD-011 | **Closed product policy:** optional weekly ES/EN reminder for both registered tiers. Simple delivery/consent/unsubscribe is implementation work. | Founder/Engineering; MVP |
| OD-012 | **Deferred from offer:** no two-year founder pass or lifetime deal in the starting plans. | Founder; revisit only if useful later |

Operational values still to supply are the actual reference telephone, selected checkout/account/settlement configuration, and final publication assets. These are concrete delivery inputs, not reasons to reopen the Bolivia audience, founder ownership, accepted offer, narration choice, or September objective.

## Revision History And Traceability

- **2026-09-10 / v0.1.0:** initial mobile-first mindfulness direction.
- **2026-09-11 / v0.2.0:** Free/Premium offer, bilingual catalog, subscription lifecycle, and illustrative economics.
- **2026-09-12 / v0.3.0:** feedback introduced timer utility, reminder policy, narration/device investigations, production budget examples, and stronger paid-audio/lifecycle gates.
- **2026-09-13 / v0.4.0:** direct founder phase-zero decisions replace conflicting requirements: Bolivia-only 20-30-person friendly pilot, founder-written content, owner-accepted ElevenLabs, USD 1,000 external launch envelope, covered development, September 30 target, local telephone assistance, and explicit post-MVP audio/lifecycle debt. Removed obsolete international study gates and staffing/budget thresholds from the operative launch contract.
- **2026-09-13 / v0.4.1:** clarified Screen Wake Lock as an optional progressive enhancement with graceful degradation and state-aware feedback, rather than a player dependency; corrected currency consistency to reference provider settlement without unverified BOB figures; aligned data retention rules (expiration does not delete existing history); acotated registration to simple account creation with deliberate guest-linking per PAC-012; refined player UX with skippable 3s settle buffer on replay and unbiased reflection options.
- **2026-09-15 / v0.4.2:** aligned the four standalone catalog keys with their stable situation identity and clarified that ES/EN descriptions derived from working purposes remain unpublished draft metadata until founder editorial acceptance.
- The prior mandatory five-listener comparison, full physical audio matrix, large paid cohorts, six-month cash reserve, and prelaunch inactive-account/history automation are not current phase-zero acceptance conditions. Earlier competitor/provider research remains context only.
- Technical Specs: none active for this epic at the time of this revision. New specs under engineering/specs map PAC-001 through PAC-016 to implementation evidence or the explicit accepted deferrals, using the adopted [Technical Spec standard](../../.saas/framework/standards/technical/TECHNICAL_SPEC_STANDARDS.md). No implementation completion is claimed here.
- Narration acceptance is the founder's explicit report, dated above. No voice samples, user studies, device tests, provider approvals, or revenue outcomes were performed or fabricated in this documentation change.
- Supersedes: [PE-BZS-001](../archive/PE-BZS-001-meditation-experience.md).
- Superseded by: none.
