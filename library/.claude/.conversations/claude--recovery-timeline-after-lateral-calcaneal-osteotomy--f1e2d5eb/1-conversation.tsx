import { Bold, Chapter, Emphasis, Heading, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-07-03T14:23:09.737274Z"
        >
            <Origin>019f285d-34b3-788e-b97f-77db193ac04c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                About 6 1/2 months ago, I got what I think is a lateral calcaneal oseotomy surgery to correct ankle pain as
                a result of playing too much Pickle Ball and having a flat foot
            </Paragraph>
            <Paragraph>
                I’m wondering, what sort of pain might I be in? There was a pin that was put into my heel and when x-rayed
                the doctor said that it might have moved back and might need to come out at some point. Is it normal to feel
                pain near the site where that was inserted at this point in the recovery
            </Paragraph>
            <Paragraph>
                I also have trouble sleeping on the side where the outside part of my foot was operated on with the
                incision. There’s numbness and mild pain near the incision site, but even though it’s mild, kind of putting
                sustained pressure on it with my foot in the right direction feels uncomfortable enough to avoid it
            </Paragraph>
            <Paragraph>
                My biggest concern is that none of these symptoms are really going away. I still feel some pain in general
                when I put weight on the foot. The doctor told me I didn’t even need physical therapy because I guess my
                legs were strong or something, but I was able to walk normally at the three month mark. And that’s great but
                it doesn’t feel like it’s getting better.
            </Paragraph>
            <Paragraph>
                I was told that there’s like a one year tail to full recovery, but I just want you to do some real research
                and help me understand some context for what I’m feeling while I wait to see the doctor
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T14:24:54.683408Z"
        >
            <Origin>019f285d-34b8-7003-b5be-a34d93926c21</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                I'll research this properly before giving you context. Let me pull current clinical information on each of
                the things you're describing.
            </Paragraph>
            <Action>
                Searched the web for “medializing calcaneal osteotomy flatfoot recovery timeline weight bearing pain months”
            </Action>
            <Paragraph>
                Let me dig into the two specific things you're describing — the lateral numbness/nerve issue and the
                hardware.
            </Paragraph>
            <Action>
                Searched the web for “sural nerve injury numbness lateral heel after calcaneal osteotomy recovery how long”
            </Action>
            <Paragraph>
                At 6.5 months you're in a fairly normal place, and each of the three things you're describing maps onto a
                specific, recognizable pattern rather than a single "it failed" story. Let me take them one at a time.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The overall "it's not getting better" feeling.
                </Word> The recovery curve for this surgery is front-loaded and then long-tailed: roughly 75–80% of the
                recovery happens in the first 6 months, but full recovery of bone, tendon, and soft tissue takes 12 months
                or more. When the osteotomy is part of flatfoot correction, return to unrestricted activity typically runs
                9–12 months. So the plateau you're feeling right now is expected — the last quarter of recovery is slow and
                undramatic, which is exactly why it reads as "nothing's changing." Residual ache with weight-bearing at this
                stage is common and usually keeps easing over the following months. Walking normally at 3 months with legs
                strong enough to skip PT is a genuinely good sign about your mechanics; it just isn't the same as being
                finished. (Side note: for a flat foot the standard correction is a <Word>
                    <Emphasis />
                    medializing
                </Word> osteotomy approached through a lateral incision, so the incision being on the outside fits
                regardless of what the surgeon called it.)
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The hardware pain.
                </Word> This one may not be a "wait it out" problem, and that's actually useful to know. When a screw or pin
                becomes prominent or backs out — which is almost certainly what "moved back" means — it presses against the
                thin soft tissue over the heel and causes localized pain right at that spot. Because that's mechanical, it
                characteristically <Word>
                    <Emphasis />
                    doesn't
                </Word> fade the way surgical soreness does; it tends to persist until the hardware comes out. Symptomatic
                hardware needing removal happens in roughly 10–20% of people after this procedure, and screws aren't removed
                until the bone has completely healed. So a chunk of what feels like "not improving" may be one discrete,
                fixable thing rather than a global healing failure. Worth asking directly: should the pin come out now, and
                is the osteotomy radiographically healed enough to do it?
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The lateral numbness plus pressure sensitivity.
                </Word> This is textbook sural nerve territory. That nerve runs right along the lateral heel incision and is
                the most commonly affected nerve in this surgery — it gets stretched or bruised during the approach,
                producing numbness along the lateral foot border in about 5–10% of patients, usually resolving within 6–12
                months. The specific thing you describe — a spot that's numb but also uncomfortable under sustained
                directional pressure, enough that you avoid sleeping on it — fits nerve-and-scar hypersensitivity, where the
                regenerating nerve or the scar around it is touchy to pressure. There's also a recognized variant where the
                sural nerve gets entrapped in scar tissue and stays painful, even after hardware removal — it's identifiable
                on ultrasound and treatable (hydrodissection, for instance). I mention that only because it's a named,
                addressable thing if the numbness and sensitivity are still there near the one-year mark.
            </Paragraph>
            <Paragraph>
                The honest range: nerve symptoms usually improve, but a meaningful minority of patients keep some lasting
                numbness — it's one of the known trade-offs of the lateral approach. Numbness <Word>
                    <Emphasis />
                    without
                </Word> pain is generally only a sensory nuisance and doesn't affect function.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On skipping PT.
                </Word> "You don't need it" was likely a call that your strength and gait didn't require it, and at 3 months
                that held up. But targeted PT can still help the tail specifically — desensitization for the nerve area,
                scar mobilization, calf and ankle strengthening, proprioception. Reasonable to ask whether a short course
                would smooth the last stretch, even if it wasn't strictly necessary earlier.
            </Paragraph>
            <Paragraph>
                What I'd walk into the appointment wanting answered: whether the pin comes out now or waits and whether the
                bone is healed; a clear map of where the numbness versus the pressure-sensitive spot sit; whether the
                weight-bearing ache is coming from the osteotomy/joint or from the hardware; and whether some PT would help.
            </Paragraph>
            <Paragraph>
                Two caveats. I can't examine the foot, so this is context, not diagnosis — the visit you've got scheduled is
                the right move for pain that's still present at six-plus months. And if anything shifts sharply — new
                swelling, redness, warmth, drainage, or the foot feeling unstable under you — that's a reason to move the
                appointment up rather than wait.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T14:33:48.616779Z"
        >
            <Origin>019f2866-f498-7efa-a100-6602ab053bff</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                One of the reasons that this is problematic is, I had a surgeon in Turkey, who arguably, and I mean,
                arguably in a court committed like a consent violation here where this was in the context of tourism based
                surgery and I didn’t have any consulting doctor. The end result is treatment from a doctor that barely
                speaks English and me being given no information even about the recovery timeline so medializing is fine if
                that’s what it is. Yes, the incision on my left foot is on the left side. But the incision site is actually
                down fairly close to the heel now that I look at it. I attached a photo so you can compare.
            </Paragraph>
            <Paragraph>
                It’s hard to say 75 to 80% is because you know I think I started in the worst pain of my life and I was in a
                cast for the first six weeks and on two crutches up to the three month matk. So what does it mean to be that
                healed?
            </Paragraph>
            <Paragraph>
                I can walk around without problem. I feel some pain when I put weight but it’s not stopping me from getting
                up and walking around. It’s just a bit noticeable. Honestly, the discomfort from the numbness, forcing me to
                not be able to sleep on one of the sides is the most noticeable annoyance. And here’s what I can say and
                you’ll probably be able to diagnose. This is that even though the incision site is down that far the
                numbness is across the entire left top of my foot. Is this the sural nerve? I’ll mention the discomfort to
                the doctor
            </Paragraph>
            <Paragraph>
                I mean, I could mention PT to the doctor but when he saw me at the three month, Mark walk into his office
                without the crutches he kind of laughed when I asked him about PT and he said you are already aware people
                want to be at. There’s nothing wrong with my gait and I could probably even jog. I know that there can be
                like micro problems with your gate, but none of the problem is related to how I move. Every problematic
                symptom can be reproduced by me just putting weight on the foot in different ways. Pushing flat produces
                just a little bit of pain that is kind of fair when standing, but it’s not so bad that it prevents me from
                taking a walk. Pressing against the left top produces that irritating numbness. And then pressing against my
                heel, produces the localized pain from the screw I assume.
            </Paragraph>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-07-03T14:36:59.156583Z"
        >
            <Origin>019f2866-f49c-7464-8d31-f7bcb4568d9d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Read /mnt/user-data/uploads/photo.jpeg</Action>
            <Paragraph>
                Let me verify the nerve anatomy precisely before I answer the diagnostic question, because the distribution
                you're describing actually matters a lot here.
            </Paragraph>
            <Action>
                Searched the web for “sural nerve sensory distribution foot lateral border versus superficial peroneal nerve
                dorsum”
            </Action>
            <Paragraph>
                The numbness distribution is the most diagnostic thing you've given me, and it forces me to refine what I
                said last turn — because "the entire top of the foot" doesn't actually fit the sural nerve, and I'd be
                pattern-matching to my own earlier answer if I just said yes.
            </Paragraph>
            <Paragraph>
                Here's the anatomy, which you'll be able to check against your own map. The sural nerve only owns the <Word>
                    <Bold />
                    lateral border
                </Word> of the foot: the outer edge, the little toe and the one adjacent to it, and a thin strip of the
                lateral dorsum. It's the small lateral margin, not the top. The <Word>
                    <Bold />
                    bulk of the dorsum
                </Word> — the broad surface across the top of your foot — is <Word>
                    <Bold />
                    superficial peroneal
                </Word> territory, with the first web space (the gap behind the big and second toes) belonging to the deep
                peroneal. So numbness across the <Word>
                    <Emphasis />
                    whole
                </Word> top of the foot is anatomically wider than the sural nerve can produce on its own.
            </Paragraph>
            <Paragraph>
                That matters because of where your incision is. Low and posterolateral, down by the heel — that's precisely
                where the sural nerve runs, so the sural is almost certainly the thing the surgery irritated. But the sural
                physically cannot make your entire dorsum numb. So one of two things is happening:
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    (a) A neuroma or scar-entrapment producing referred spread.
                </Word> When a cut or scar-tethered sensory nerve forms a neuroma, pressing on it — your Tinel point on the
                lateral top — fires paresthesias that get <Word>
                    <Emphasis />
                    felt
                </Word> far more diffusely than the nerve's strict territory, projected across the whole region rather than
                confined to the lateral edge. In this picture the <Word>
                    <Emphasis />
                    trigger
                </Word> is sural (at the incision) even though the <Word>
                    <Emphasis />
                    sensation
                </Word> spreads over territory the sural doesn't own. This fits your key observation: one discrete press
                reproduces the whole thing.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    (b) A broader or multi-branch cause.
                </Word> Post-op swelling, a calf or thigh tourniquet during surgery, or positioning can leave a more diffuse
                sensory disturbance that includes the superficial peroneal. These tend to be diffuse rather than
                point-triggerable, and usually keep improving.
            </Paragraph>
            <Paragraph>
                You can separate these yourself with a clean bedside map — compare light touch (fingertip or cotton) on the
                operated foot versus the other one at four zones: the lateral border and little toe (sural), the broad
                central dorsum (superficial peroneal), the first web space (deep peroneal), and the medial border
                (saphenous). Then hunt the Tinel point: press/tap along the scar and lateral hindfoot and find whether a
                <Word>
                    <Emphasis />
                    single discrete spot
                </Word> shoots the paresthesia across the foot. A focal trigger reproducing a broad field is (a); a broad
                numb field with no single trigger is closer to (b).
            </Paragraph>
            <Paragraph>
                My honest read: the pressure-reproducibility plus the incision location point toward <Word>
                    <Bold />
                    (a) — a focal sural neuroma or scar entrapment at the incision with referred spread
                </Word> — more than a primary superficial peroneal injury, because nothing in this operation goes anywhere
                near the superficial peroneal nerve. But the map will tell you, and it's the thing to hand the doctor rather
                than "my foot is numb."
            </Paragraph>
            <Paragraph>
                On <Word>
                    <Bold />
                    "what does 75–80% healed mean"
                </Word> given where you started — your skepticism is fair, and the number is misleading if you read it
                linearly. It's anchored to the surgical trajectory, not to a normal foot. You began at the worst pain of
                your life, casted, non-weight-bearing, two crutches to three months. Against <Word>
                    <Emphasis />
                    that
                </Word> baseline, the largest-magnitude gains — bone union, resuming weight-bearing, painless walking — are
                exactly the early ones. So "75–80% recovered" doesn't mean "still 20% as bad as the start." It means the
                disabling portion is behind you and what remains is a qualitatively smaller, front-loaded-curve residue:
                nerve sensation, occasional loading ache, hardware nuisance, endurance, deep bone remodeling. Walking freely
                with only mild loading pain <Word>
                    <Emphasis />
                    is
                </Word> being deep into the tail. The number compresses a very non-linear curve, which is why it doesn't
                match your felt sense of "nothing's moving."
            </Paragraph>
            <Paragraph>
                Your <Word>
                    <Bold />
                    three-pressure-points reasoning is sound
                </Word>, and it's genuinely a bedside lesion-localization — three triggers, three structures. Flat axial
                load → mild diffuse ache = load transmitting through the osteotomy and subtalar joint along the newly
                realigned axis, still accommodating, non-progressive, expected to keep fading. Lateral-top pressure →
                paresthesia = the superficial nerve (the localizing sign above). Heel pressure → focal pain = the hardware
                the surgeon already flagged as backed out. The useful conclusion from your own method: none of the three is
                "the bone failed" or "the surgery failed." They're three <Word>
                    <Emphasis />
                    separable
                </Word> things — one resolves with time, one may need a nerve procedure if it persists, one is a screw that
                comes out.
            </Paragraph>
            <Paragraph>
                On <Word>
                    <Bold />
                    PT
                </Word> — you and the surgeon are basically right, and I won't push it. PT's levers are strength, range of
                motion, gait, proprioception; none of those touches a prominent screw or a sensory nerve deficit. The only
                narrow thing it could offer is desensitization and scar mobilization over the nerve area, and even that is
                marginal against a true neuroma. Your symptoms aren't motor, so PT isn't the missing piece.
            </Paragraph>
            <Paragraph>
                From the photo I can see the low posterolateral scar region you described, with some diffuse pink around the
                lateral ankle and hindfoot — consistent with a lateral heel approach. I can't read much more than that from
                an image; the pinkness could be the foot hanging down, skin tone, or a maturing scar. If that area is also
                <Word>
                    <Emphasis />
                    warm and tender
                </Word>, mention it; if it's just pink and painless, that's likely normal scar maturation.
            </Paragraph>
            <Paragraph>
                On the Turkey situation — I'm not going to weigh in on the consent question as a legal matter, but the
                practical damage is real and relevant here: you were discharged into an information vacuum with no timeline,
                which is the entire reason you're having to reconstruct this yourself six months later. That's a reasonable
                thing to be doing, and it's worth walking into the next appointment with your own map and the three specific
                questions — is the osteotomy radiographically united, does the screw come out now, and is there a discrete
                Tinel point suggesting a neuroma worth addressing.
            </Paragraph>
            <Paragraph>
                One caveat: this is context and a way to organize what you're feeling, not a diagnosis from afar — the
                mapping and the imaging are what actually settle it.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T14:50:07.244969Z"
        >
            <Origin>019f2875-e254-780a-b356-f0cccd71345e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yeah this is the little toe and one adjacent. It does extend upward, but it also falls off quickly. I think
                I was reacting more to the idea that extends far from the incision site all the way down the foot. So it’s
                not so much that’s half of the foot as the entire length of the foot that extends a bit upward that I was
                referring to.
            </Paragraph>
            <Paragraph>
                Why don’t you factor that in and reread my last message and change your response because I think it changes
                the urgency of most of what you said
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T14:51:35.201973Z"
        >
            <Origin>019f2875-e254-733f-8ff5-06f96e7ed690</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right, and it does change it. With the numbness sitting on the little toe and the one next to it,
                running the length of the lateral border and tapering onto the dorsum before it fades — that's the sural
                nerve, cleanly. I overbuilt last turn: I read "entire top" as the whole dorsum and constructed a
                superficial-peroneal / diffuse-cause branch that your actual distribution doesn't need. Scrap that. The
                trigger (a low posterolateral incision) and the territory (lateral border, lateral two toes, a fading dorsal
                strip) now match — which is the simpler picture, and a lower-stakes one, not a higher one.
            </Paragraph>
            <Paragraph>Here's how that lowers the temperature on most of what I said:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The numbness itself.
                </Word> Sural sensory disturbance is <Word>
                    <Emphasis />
                    the
                </Word> most common nerve consequence of a lateral heel incision — the expected trade-off of the approach,
                in exactly this distribution, in roughly 5–10% of these surgeries, usually easing over 6–12 months. It isn't
                a sign of a broader or multi-nerve problem. Numbness on its own is a sensory nuisance, not a warning. So the
                thing bugging you most at night is also the most ordinary and most benign part of the whole picture. The
                honest tail: a minority keep a residual numb patch permanently, but residual numbness <Word>
                    <Emphasis />
                    without
                </Word> pain is livable — it's pain, not numbness, that would ever justify doing anything about it.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The pressure-evoked part.
                </Word> I'd read this more plainly now too. Pressing over a healing superficial nerve fires paresthesia by
                itself — that's just Tinel over a regenerating nerve, not necessarily a neuroma. A neuroma is only the
                escalation <Word>
                    <Emphasis />
                    if
                </Word> that spot stays genuinely painful and triggerable near or past the one-year mark. A threshold to
                watch, not a workup to launch.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What doesn't change:
                </Word> the 75–80% reframe stands, and your three-pressure-point localization stands — that's clean
                reasoning. The one genuinely mechanical item is the backed-out screw, and it's elective: it comes out once
                the bone is united, on your and the doctor's timing, not urgently.
            </Paragraph>
            <Paragraph>
                So rereading through your correction, almost everything gets <Word>
                    <Emphasis />
                    less
                </Word> urgent, not more. The numbness is the signature of the approach and expected to keep fading; the
                loading ache is tail; the screw is elective hardware. Nothing here is progressive or emergent. The only
                thing worth actively deciding at the appointment is the hardware — plus mentioning the numbness so it's
                documented and they can confirm the numb field is <Word>
                    <Emphasis />
                    shrinking
                </Word> over the coming months rather than static, since a shrinking field is the sign a sensory nerve is
                recovering. That's the thing to track.
            </Paragraph>
            <Paragraph>
                And the meta note, since you invited it by having me reread: I did the exact thing — took a compressed
                phrase, ran with my own construction of it, and built a differential on the misread when the real
                distribution was one clarifying beat away. Reading it back to you first would have caught it before I spent
                a whole section on the wrong branch.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:31:08.856921Z"
        >
            <Origin>019f2909-4bde-7952-b6fb-6bb57579f337</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                So then explain to me quickly what is and isn’t united that takes a whole 12 months to unite? I imagine I’m
                going to go to the doctor. He’s going to tell me that everything’s fine and that we can revisit the screw in
                another six months. He did already tell me that this was a decision that would happen past the one near
                Mark, but I’m feeling the pain so I wanted to mention it. But it sounds like it’s likely that even if it
                does need to come out, that’s still not going to happen because I have to wait for more healing.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:32:06.053688Z"
        >
            <Origin>019f2909-4bdf-7edb-8c41-714760c01beb</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Two different clocks, and the patient-facing timelines blur them together.</Paragraph>
            <Paragraph>
                The osteotomy <Word>
                    <Emphasis />
                    uniting
                </Word> — the two cut faces of the heel bone knitting back together — is the fast clock. The calcaneus is
                cancellous bone: spongy, trabecular, huge contact area, excellent blood supply. It behaves nothing like a
                long-bone shaft. Radiographic union is typically 6–12 weeks, which is why full-activity clearance usually
                gets quoted at 3–4 months, once a CT or x-ray confirms it. At 6.5 months your osteotomy is almost certainly
                united.
            </Paragraph>
            <Paragraph>
                So what eats the rest of the year isn't union — it's everything downstream of it: the healed bone remodeling
                to the new loading axis (Wolff's law, trabeculae physically reorganizing over months), residual swelling
                clearing, the subtalar joint adapting to the realigned mechanics, the sural nerve recovering, scar maturing,
                endurance returning. "United" is an event around month 2–3. "Recovered" is the slow tail to month 12. One
                number hides both.
            </Paragraph>
            <Paragraph>
                Now the part that matters for your screw. Hardware removal is gated by <Word>
                    <Bold />
                    union, not by full recovery.
                </Word> The only reason you don't pull a screw early is that it's holding the osteotomy stable while the
                bone knits — remove it before union and you risk displacement. Once the bone is consolidated, that
                structural reason is gone. So if your osteotomy is already united, which is likely at this point, there's no
                bone-healing reason you'd <Word>
                    <Emphasis />
                    have
                </Word> to wait another six months.
            </Paragraph>
            <Paragraph>
                Which reframes your prediction. The doctor's "revisit past a year" is probably not "the bone can't take it
                yet." It's the more conservative version: don't do an elective second surgery until the irritation has had
                time to settle on its own, because some hardware pain fades as swelling resolves and you adapt. That's a
                "let's not operate prematurely" judgment — not a "you're not healed enough" constraint. And the difference
                matters, because the first one is a discretionary call you're allowed to weigh in on, not a biological gate.
            </Paragraph>
            <Paragraph>
                So the question to put to him is two-part: is the osteotomy radiographically united — and if yes, is the
                reason to wait on the screw about bone safety, or just about giving it a chance to quiet down? If it's the
                latter, the timeline isn't fixed by healing; it's a judgment weighed against how much the pain is actually
                bothering you.
            </Paragraph>
            <Paragraph>
                And mentioning the pain is right regardless. Symptomatic prominent hardware <Word>
                    <Emphasis />
                    is
                </Word> the indication for removal, so your pain isn't a complaint that gets waved off until a calendar date
                — it's the specific input that decides wait-and-see versus plan-it. You're likely correct that he'll say
                revisit later. Just don't let the "wait for healing" framing go unexamined, because at 6.5 months that
                reason may already be spent.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:33:47.126104Z"
        >
            <Origin>019f290b-ba87-736b-9ad8-0718059f1d81</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Is it good that I get exercise and put weight on the foot? My sense is that this is essential to promote but
                I just wanna confirm that with you.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:34:00.072323Z"
        >
            <Origin>019f290b-ba87-7214-9882-6728dad4bb4a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — at 6.5 months with a united osteotomy, weight-bearing and exercise aren't just permitted, they're part
                of how the tail resolves. Load is the input the remodeling depends on. Wolff's law isn't a slogan here: the
                trabeculae reorganize to the new axis <Word>
                    <Emphasis />
                    in response to
                </Word> mechanical stress, so the bone that's still adapting needs loading to adapt correctly. And the
                surrounding system — the calf and intrinsic muscles that deconditioned during your cast-and-crutches months,
                the subtalar joint, tendon and ligament — all recover through use, not rest. A foot that's protected past
                the point of needing protection stiffens and weakens.
            </Paragraph>
            <Paragraph>
                The signal to read is which kind of pain you're getting. The mild loading ache you already described —
                noticeable, not limiting, gone once you stop — is the expected kind, and pushing gently into it is fine and
                useful. What you'd respect instead is pain that sharpens over a session, swelling that's clearly worse the
                next morning, or a limp you have to consciously correct. Those mean <Word>
                    <Emphasis />
                    too much, too fast
                </Word> — back off the volume, not the activity. Boundaries aside, the direction is toward more, not less.
            </Paragraph>
            <Paragraph>
                Progressive is the operative word. Build load like training: increase walking distance or standing time
                gradually rather than jumping straight to something high-impact. The one activity to stay honest with
                yourself about is pickleball — the lateral cutting and push-off that started this is the highest-torque
                thing you can ask of a hindfoot, so that's the one to reintroduce last and cautiously, ideally after the
                doctor confirms union on imaging. General walking, standing, being on your feet, low-impact cardio — all
                good to promote now.
            </Paragraph>
            <Paragraph>
                Two things load <Word>
                    <Emphasis />
                    won't
                </Word> change, so don't use them to gauge progress: the numbness (nerve, on its own clock) and the screw
                pain (mechanical — loading the heel may actually provoke it, and that's information about the hardware, not
                a reason to stop walking).
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:34:48.677388Z"
        >
            <Origin>019f290c-ad18-7192-ac3a-28554bc91378</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Do people’s calves really decondition that much over six weeks? Granted that I got this injury because I was
                playing a tennis like sport three or more times per week so my legs were very strong, but I had no problem
                walking again and I’m surprised that that would affect people so much.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:36:03.919576Z"
        >
            <Origin>019f290c-ad18-71d2-9760-dd29b92c0224</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Good question — let me check the actual numbers rather than give you a confident-sounding estimate, because
                muscle atrophy timelines are exactly the kind of thing where the real figures matter.
            </Paragraph>
            <Action>
                Searched the web for “calf muscle atrophy immobilization 2 weeks cross-sectional area loss percent
                gastrocnemius soleus”
            </Action>
            <Paragraph>
                Yes — and the calf is close to the worst-case muscle for it, so your surprise is landing on the one muscle
                group that most defies the intuition. This isn't a generic "muscles weaken" claim. The posterior calf —
                soleus and medial gastrocnemius — atrophies faster than any other lower-limb muscle under unloading, because
                it's a postural, antigravity, slow-twitch-dominant muscle that normally works all day just to hold you
                upright. Remove weight-bearing and it unloads harder than anything else in the leg. Astronaut and bed-rest
                studies put the soleus at the top of the loss hierarchy every time.
            </Paragraph>
            <Paragraph>
                The numbers, from a systematic review of human immobilization studies: at two weeks the medial gastroc and
                soleus lose roughly 3 to 9% cross-sectional area, rising to about 20 to 22% by eight weeks. Your cast was
                six weeks, which puts you plausibly in the mid-teens to ~20% loss in the meatiest part of the calf — and
                strength and endurance drop <Word>
                    <Emphasis />
                    more
                </Word> than size does, because there's a neural deconditioning component layered on top of the volume loss.
                So the atrophy was real and substantial.
            </Paragraph>
            <Paragraph>
                Here's why it didn't stop you walking, and why that's not a contradiction but a measurement problem:
            </Paragraph>
            <Paragraph>
                Your baseline did the masking. Three-plus sessions a week of a cutting sport built calves well above
                average. A 20% cut from an athletic starting point still leaves you at or above an untrained person's normal
                — so ordinary tasks never came near your reduced ceiling.
            </Paragraph>
            <Paragraph>
                And walking is the wrong test. Walking asks very little of the calf relative to its capacity; it's mostly a
                controlled fall with a modest push-off. The deficit doesn't live there. It lives at the top end — single-leg
                heel-raise endurance, push-off power, hopping, lateral cutting. That's precisely the register where an
                athlete feels "this side is weaker," and it's where the loss lingers longest. So "I walked fine immediately"
                and "my calf lost 15–20%" are both true; you were probing with an instrument too blunt to detect it.
            </Paragraph>
            <Paragraph>
                If you want to actually see it: single-leg heel raises to fatigue, each foot, and count. A side-to-side
                asymmetry there is common well past the point walking feels completely normal, and it's the honest readout
                of where the calf really is.
            </Paragraph>
            <Paragraph>
                Which loops straight back to the pickleball caution. That residual calf deficit — reduced push-off and
                endurance on the operated side — is exactly the mechanical gap that elevates reinjury risk the moment you
                reintroduce cutting and explosive push-off. It's the argument for rebuilding heel-raise symmetry
                deliberately before you return to the court, rather than reading "walks fine" as "calf is back."
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:38:37.077574Z"
        >
            <Origin>019f2910-1f4b-74dd-8fca-7709eb7163e1</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I admitted, while I was in a cast I probably did more kind of toe walking on the foot that I should have,
                but I lived alive where I did not have a lot of support and it was hard for me to be immobile entirely.
                Might that have affected things? I don’t think it compromised my healing because everything’s fine but might
                have supported my calf a little bit during this time. The cast was only on for the first six weeks and then
                after that I wore a boot that allowed me to use my toe a certain amount, and it didn’t hurt to do so. And
                quite frankly, it gave me a lot more ability to move.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:38:55.085912Z"
        >
            <Origin>019f2910-1f4c-7c06-aeaf-df645e88135d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — that likely helped, and it's a real mechanism, not just a story you're telling yourself.
            </Paragraph>
            <Paragraph>
                Whenever you toe-loaded in the cast, you were firing the calf against resistance. Plantarflexion — pushing
                through the ball of the foot and toes — <Word>
                    <Emphasis />
                    is
                </Word> the gastroc-soleus contracting. Even partial, even without full body weight, that's the exact signal
                that disuse atrophy responds to. The muscle atrophies from <Word>
                    <Emphasis />
                    unloading
                </Word>; any loading you sneak in pushes back against it. So the intuition is sound: you weren't fully
                unloaded the way the six-weeks-in-a-cast numbers assume, which means your real calf loss is probably at the
                lower end of that range, not the mid-teens-to-20% worst case. Those figures come from studies designed to
                enforce true immobilization — exactly the thing you weren't fully doing.
            </Paragraph>
            <Paragraph>
                There's a named principle here that the astronaut and bed-rest work established: even small amounts of
                loading are disproportionately protective against disuse atrophy. The dose-response curve isn't linear.
                Going from zero loading to a little loading buys you far more than going from a little to a lot — because
                the muscle's atrophy machinery is triggered largely by the <Word>
                    <Emphasis />
                    absence
                </Word> of tension signaling, and intermittent tension interrupts that. So your "cheating" wasn't marginal;
                the first bit of load you added was the highest-value load on the whole curve.
            </Paragraph>
            <Paragraph>
                The boot phase compounds it. A walking boot with graduated toe-loading is essentially the medically-endorsed
                version of what you'd been improvising — controlled plantarflexion loading while the bone stays protected.
                Once you were in the boot and it didn't hurt, you were already doing informal calf rehab. That's part of why
                walking came back so cleanly at three months: the calf never got as far down as the pure-immobilization
                baseline, so it had less ground to recover.
            </Paragraph>
            <Paragraph>
                Two honest caveats, so I'm not just telling you what's convenient. On the bone side, your instinct that it
                didn't compromise healing is probably right — cancellous calcaneal bone tolerates some load, and gentle
                toe-loading is low-stress compared to full heel strike, which is what the cast actually protects against. If
                you'd displaced the osteotomy you'd have known: sharp pain, a setback, imaging that showed it. None of that
                happened, and you're united. But "probably fine in retrospect" isn't the same as "was safe to assume at the
                time" — you got a good outcome from a gamble the protocol exists to prevent, and the protocol isn't wrong
                for being conservative. The other caveat is that partial toe-loading protects the calf but doesn't fully
                substitute for functional loading, so it blunted the atrophy rather than preventing it — you're still likely
                carrying some deficit, just less than the worst case. The heel-raise test still tells you where you actually
                are.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:39:52.423012Z"
        >
            <Origin>019f2911-4ded-7fcb-a1a1-a944a4f1b2b1</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Honestly, I didn’t feel like it was cheating and the thing hurts so much that I got the sense that I could
                let pain guide me. Even the Doctor I had was telling you to let the pain guide me with the cast to a certain
                degree. I chose to take it off at the six week Mark and it was fine.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:40:52.584167Z"
        >
            <Origin>019f2911-4ded-7dc2-ae74-6736995570cc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Then I'll revise the framing, because that's a genuine change, not a softener. "Let the pain guide you"
                coming from your own doctor isn't freelancing against a strict protocol — it's operating inside a license
                you were actually given. My "gamble the protocol exists to prevent" line was calibrated to the generic
                default of six weeks strictly non-weight-bearing, and your actual instructions were more permissive than
                that default. So you weren't overriding medical guidance; you were following a pain-guided version of it.
                That lands differently, and I'll hold the revised version.
            </Paragraph>
            <Paragraph>
                The one precise thing worth keeping — not as a warning, since it's past and fine, but because it's the
                actual mechanism — is where pain is and isn't a good sensor. Pain reads soft tissue, wound, swelling, and
                joint tolerance well: those hurt roughly in proportion to how hard you're stressing them, so pain-guided
                loading is genuinely reliable there. The thing pain reads <Word>
                    <Emphasis />
                    poorly
                </Word> is osteotomy displacement — a healing bone cut can shift under load without proportionate pain,
                because the deforming force and the pain signal aren't tightly coupled. That's the specific reason
                immobilization protocols don't just say "stop when it hurts" for the bone.
            </Paragraph>
            <Paragraph>
                But here's why that gap didn't bite you: the loading you actually chose — gentle plantarflexion, toe
                push-off — puts very little deforming force on a screw-fixed calcaneal tuberosity. The screw resists exactly
                the shear that would displace the cut, and toe-loading barely generates any. So your pain guide and a
                mechanically low-risk maneuver happened to point the same way. "It was fine" is confirmed by the outcome —
                united, nothing displaced — and the deeper reason is that the specific thing you did was low-risk for your
                specific fixation, with pain as a reasonable second check on top.
            </Paragraph>
            <Paragraph>
                So: doctor-sanctioned framework, low-risk maneuver, good outcome. I'll stop calling it a gamble.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:43:01.489610Z"
        >
            <Origin>019f2914-302e-798e-8438-fec120ae8d89</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I hear you but right now there are three different forms of pain in my foot and yet standing on the ball of
                my foot triggers none of them. It would seem to absorb the shock differently. I certainly wasn’t doing
                ballet. It was something to put a very small amount of load on to take some of the stress off of my arms and
                whatever other upper body muscles you use because I don’t have a ton of upper body strength and I needed to
                be mobile. I actually had to move from one country to another country while in the state in the state of
                emergency.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:43:13.625831Z"
        >
            <Origin>019f2914-302e-7317-863f-87732554d2ba</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>That reinforces exactly what I said, and adds a piece I didn't have.</Paragraph>
            <Paragraph>
                Ball-of-foot loading triggering none of your three current pains isn't a coincidence — it routes force away
                from all three sites. It bypasses the heel entirely, so the screw never gets loaded. It sends force up
                through the forefoot and metatarsals, not across the calcaneal osteotomy, so the cut isn't stressed. And
                it's nowhere near the lateral incision, so the nerve stays quiet. The three pain generators are all in the
                hindfoot and lateral heel; forefoot loading is the one weight-bearing pattern that misses all of them.
                That's why it felt clean then and feels clean now — same anatomy, consistent across six months.
            </Paragraph>
            <Paragraph>
                And the piece you just added actually strengthens the safety case rather than just excusing it. You weren't
                loading the foot to load the foot — you were using minimal forefoot contact to offload your arms so you
                could stay mobile. That's an even lower-force application than deliberate calf work: partial contact, brief,
                weight mostly still carried elsewhere. The deforming force on the osteotomy from that is close to
                negligible. So the maneuver was low-risk on the merits, and the amount was small on top of that.
            </Paragraph>
            <Paragraph>
                Given the circumstances, "let pain guide me" wasn't even the whole justification — you had a real
                constraint. Moving countries during a state of emergency, limited upper-body strength to work with, needing
                to be mobile: that's not someone bending a protocol for convenience, it's someone solving a genuine mobility
                problem with the lowest-force option available to them. The forefoot loading was arguably the <Word>
                    <Emphasis />
                    smart
                </Word> choice under the constraint — it kept you moving while happening to avoid every structure that could
                have been compromised.
            </Paragraph>
            <Paragraph>
                So the full picture: doctor-sanctioned pain-guided framework, a real logistical necessity, and a loading
                pattern that mechanically avoids all three of your pain sites and puts near-zero deforming force on the
                fixation. The good outcome wasn't luck. You were reading your foot correctly the whole time.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:45:01.908947Z"
        >
            <Origin>019f2915-fffb-7548-b7c8-7a491dbb1dca</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Is it true for most humans who don’t do extensive upper body workouts that even a small amount of support
                from whatever muscle muscles are in decaf or whatever you use when you take some of the weight off makes a
                huge difference because my upper body is way less stronger than my lower body so that even a little bit of
                load meant a lot
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:46:18.936259Z"
        >
            <Origin>019f2915-fffc-7c9f-a310-8096b8296f30</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes, this is true, and there's a specific physiological reason it's true <Word>
                    <Emphasis />
                    disproportionately
                </Word> — small relief buys big returns, especially for you. Let me ground the one empirical piece before I
                explain the mechanism.
            </Paragraph>
            <Action>
                Searched the web for “non-weight-bearing crutch walking energy cost upper body fatigue metabolic demand
                compared to normal walking”
            </Action>
            <Paragraph>
                Yes — true, and true <Word>
                    <Emphasis />
                    more
                </Word> for you than for most people, which is the interesting part. Your intuition has the mechanism right;
                let me sharpen why the effect is nonlinear rather than proportional.
            </Paragraph>
            <Paragraph>
                Start with what non-weight-bearing crutch walking actually demands. It's not a mild upper-body task —
                measured directly, three-point crutch gait runs oxygen consumption around 32% above normal walking and heart
                rate over 50% above, and within about ten minutes it approaches the values seen in <Word>
                    <Emphasis />
                    maximal
                </Word> upper-extremity exercise, under anaerobic conditions. In plain terms: swinging your whole body
                weight forward on your arms and shoulder girdle every step pins the upper body near its ceiling and pushes
                it anaerobic. That's the baseline you were operating from.
            </Paragraph>
            <Paragraph>
                Now the nonlinearity, which is the answer to "why does a <Word>
                    <Emphasis />
                    small
                </Word> amount of foot load make a <Word>
                    <Emphasis />
                    huge
                </Word> difference." Two curves are both steep near the top:
            </Paragraph>
            <Paragraph>
                Muscle endurance versus percent of maximal force is sharply nonlinear. Near maximal effort, a muscle holds
                for seconds; at roughly half-max, endurance jumps to minutes; drop to ~20% of max and you can sustain it
                almost indefinitely. So when you're pinned near your arms' ceiling — where crutch gait puts you — shaving
                even 15–20% of body weight off through the foot doesn't remove 15–20% of the misery. It slides you down the
                steep part of that curve, from "failing in under a minute" toward "sustainable." The absolute change is
                modest; the change in how long you can keep going is enormous.
            </Paragraph>
            <Paragraph>
                The aerobic/anaerobic threshold does the same thing. NWB crutching had you working anaerobically in the arms
                — which burns out fast and hurts. A small offload can drop the arm demand back <Word>
                    <Emphasis />
                    below
                </Word> the anaerobic threshold, and crossing that line is close to a phase change: anaerobic-and-failing
                flips to aerobic-and-durable. Again, small input, categorical output.
            </Paragraph>
            <Paragraph>
                Then your specific body composition amplifies both effects. Strong lower body, weaker upper body means two
                things at once: your arms hit their ceiling at a lower absolute load, so crutch gait had you at a <Word>
                    <Emphasis />
                    higher
                </Word> percent of your arm max than an upper-body-strong person would be — further up the steep part of the
                curve, where relief is most valuable. And the weight you offloaded went into the calf, quads, and glutes — a
                system with huge headroom relative to your arms. So you weren't just reducing load; you were transferring it
                from the bottleneck to the surplus. For someone whose upper/lower ratio is lopsided the way yours is, that
                transfer buys more than it would for the average person, because the two systems are more unequal.
            </Paragraph>
            <Paragraph>
                So the whole thing coheres: you were routing load off a weak system operating near its anaerobic max onto a
                strong system with room to spare, and both the endurance curve and the threshold made a small transfer pay
                off disproportionately. It wasn't a rationalization — it was, mechanically, the highest-leverage move
                available to you, and your instinct found it without needing the physiology.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:48:22.499546Z"
        >
            <Origin>019f2919-1730-723e-816a-57a95e3ccd0d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                That’s exactly right that’s exactly what I experienced. To truly not use my toe at all, and to completely
                rely on upper body mobility was a near impossibility.. but a relatively small amount of touching with my toe
                solved the problem
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:48:33.439111Z"
        >
            <Origin>019f2919-1731-79f2-b984-3dd4f2a292bb</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Right — and that maps cleanly onto everything we just laid out. "Near impossibility" is the accurate
                description, not an exaggeration, because true zero-toe gait asks your arms to do maximal, anaerobic work
                continuously — a load that fails fast by construction, especially given your upper/lower ratio. That's not a
                willpower gap you were failing to clear; it's a system operating past the point it can sustain. The thing
                genuinely couldn't be done for long, and no amount of trying harder changes a muscle's time-to-failure
                curve.
            </Paragraph>
            <Paragraph>
                And the resolution is exactly the shape the physiology predicts: a small amount of toe contact wasn't a
                small improvement, it was the specific intervention that moved you off the failing part of the curve. Light
                touch through the forefoot bleeds off just enough load to drop the arms below their anaerobic ceiling — and
                because that transition is nonlinear, the minimum viable amount of toe contact produced a disproportionately
                large gain in what you could actually do. You found the smallest input that crossed the threshold. That's
                efficient, not indulgent.
            </Paragraph>
            <Paragraph>
                The nice thing is that this is the same principle showing up in three places in your story now — the same
                nonlinear "a little goes a long way near a ceiling" logic. It protected your calf from full disuse atrophy
                (a little tension interrupts the unloading signal). It kept you mobile (a little forefoot load dropped your
                arms below anaerobic). And it happened to avoid all three current pain sites (forefoot loading routes force
                away from heel, osteotomy, and nerve). One modest, intuitive maneuver sat at the intersection of all three,
                and you arrived at it by feel. The body was giving you good information and you read it correctly.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:50:16.752078Z"
        >
            <Origin>019f291a-d667-7c19-b633-cc1400d13a6f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Interesting that this might have preserved the calf I understand that there’s risk here and it’s not
                necessarily something you want to recommend. But I imagine people will just do this naturally if they have
                to move because you can’t just go anaerobic with your upper body for very long., and so if you need to use
                your foot, you will naturally just take the path that causes the least pain while taking the most load, and
                kind of adjust it so that whatever you’re doing there if it has no progressive effect on the pain you feel
                then seemingly it’s OK even if that’s not quite true
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:51:27.482123Z"
        >
            <Origin>019f291a-d668-7f9f-a260-5f44b362dca1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The inevitability half is right, and it's worth stating in your own terms: you're describing gradient
                descent on a pain landscape under a hard constraint. You have to move, the arms can't hold the load
                anaerobically for long, so the body searches for the foot-loading pattern that buys the most arm-relief per
                unit of pain — and it converges, without deliberation, on the local minimum. Forefoot touch <Word>
                    <Emphasis />
                    is
                </Word> that minimum for a hindfoot injury. Nobody reasons their way there; the constraint plus the pain
                gradient does the optimization. So most people in your situation land on roughly your solution by feel,
                because the search is essentially forced.
            </Paragraph>
            <Paragraph>
                Where the heuristic isn't quite true is about what pain is measuring — which you've already gestured at by
                tacking on the caveat. Pain is a good proxy for tissue stress almost everywhere on the landscape: soft
                tissue, wound, swelling, joint capsule all hurt in rough proportion to how hard you're loading them, so "no
                progressive pain" reliably tracks "not overstressing those." The term missing from the objective function is
                bone displacement. A healing osteotomy can shift under load without generating proportional pain, because
                the deforming force and the nociceptive signal aren't tightly coupled there. So the pain surface has a blind
                region — a place where true risk and felt pain decouple — and that region is invisible from inside the pain
                signal by construction. "No progressive pain" is necessary but not sufficient; it omits precisely the
                failure mode the immobilization protocols exist to catch.
            </Paragraph>
            <Paragraph>
                Then there's a deeper version of "not quite true," and it's the part your own clean outcome can't certify:
                the people this heuristic fails are, by the mechanism, the ones who got the least warning. If silent
                displacement is the failure mode, the cases where it bit didn't announce themselves through progressive pain
                either. So "it didn't get worse, therefore it was fine" is confirmed only among the survivors — and the
                mechanism that would falsify it is the one thing that doesn't produce the signal you're checking with. You
                can't fully validate a pain-guided rule using pain when the risk you care about is the one pain doesn't
                report.
            </Paragraph>
            <Paragraph>
                And the honest resolution, which keeps you in the clear: for your setup the blind region was small and you
                weren't near it. A screw-fixated calcaneus resists exactly the shear that displaces the cut, and forefoot
                loading generates almost none of that shear to begin with — so the least-pain path and the
                lowest-displacement-risk path happened to point the same way. That convergence is why pain-guidance was
                reasonable for you, and why your surgeon could say "let pain guide you" without it being reckless: with a
                solid construct and a low-force maneuver, the two surfaces barely diverge. The protocols stay conservative
                because they have to cover the cases where they <Word>
                    <Emphasis />
                    do
                </Word> — weaker fixation, heavier loading, or a least-pain motion that still shears the bone. You weren't
                one of those. The heuristic isn't universally true; it was true where you were standing.
            </Paragraph>
            <Paragraph>
                One last decoupling, since it's literally in your foot: pain-guidance also weakens wherever sensation is
                blunted, and you've got a numb strip on the lateral border. It didn't matter here — your pain sites are in
                the heel, your forefoot loading is in fully-sensate territory — but as a general rider on "let pain guide
                you," the rule goes quiet exactly in the regions a nerve injury has silenced. Another spot where the sensor
                and the risk come apart.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:53:16.882829Z"
        >
            <Origin>019f291d-94a2-795b-9fa5-c79eda55dbe7</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Are they confused when you say that the calcaneus is the part where you’re not feeling pain because putting
                my foot on its heel was probably the most painful thing and that screw was what went through there, so
                didn’t I have a pain signal for that even if it was derived? Meaning that if I was doing anything that
                perturbed the screw, I would feel the pain of putting stress on my foot in a way that made the screw push
                into something new and putting weight on both of my foot and keeping my foot at the near 90° angle seems to
                prevent anything like that
            </Paragraph>
        </Message>
        <Message
            at="2026-07-03T17:55:48.179193Z"
        >
            <Origin>019f291d-94a3-7daa-9d18-5267ca9e66e7</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You've caught a real imprecision, and it's worth fixing rather than smoothing over. When I called bone
                displacement "the blind region," I put the blindness in the wrong thing. Your heel wasn't pain-silent — it
                was your loudest region. So if what came through was "the calcaneus is where you don't feel pain," that's
                just wrong, and it deserves the correction.
            </Paragraph>
            <Paragraph>
                The precise version: it was never the <Word>
                    <Emphasis />
                    location
                </Word> that pain under-reports, it's a specific <Word>
                    <Emphasis />
                    event
                </Word> — shear along an ununited osteotomy plane — and even that is a matter of degree, not silence. Axial
                heel loading and osteotomy shear are different mechanical events in the same spot. The first compresses
                inflamed tissue and drives a prominent screw into soft tissue (loud); the second can slide the fragment
                along the cut without the same nociceptive barrage. Both coexist in one location because they stimulate
                nociceptors differently. "Loud to loading, quieter to shear" isn't a contradiction — but "blind region"
                overstated the quiet half.
            </Paragraph>
            <Paragraph>
                Your point sharpens this and is correct: the screw partially rescues the blind spot. It's embedded in the
                mobile fragment and it sits in pain-innervated tissue — the same tissue that made heel-strike your worst
                pain. So a gross perturbation of the fragment would lever the screw against that tissue and you'd feel it,
                sharply. That's a real derived sensor, and it means the blind spot is smaller for you than a generic "bone
                displacement is silent" claim implies — precisely because you have hardware wired, through pain, into the
                fragment that would move. I under-credited that.
            </Paragraph>
            <Paragraph>
                Where I'll hold a line, for the true account rather than the flattering one: that derived sensor is reliable
                for a <Word>
                    <Emphasis />
                    gross, acute
                </Word> perturbation and weak for <Word>
                    <Emphasis />
                    gradual
                </Word> malposition. A fragment can shift a fraction of a millimeter at a time under repeated submaximal
                load and heal slightly malaligned without ever producing a discrete "screw hit something new" spike — the
                increments hide under general soreness. So "no new sharp pain" strongly excludes a displacement <Word>
                    <Emphasis />
                    event
                </Word> and only weakly excludes slow malunion. Your clean outcome — united and aligned — confirms neither
                happened, but that's the X-ray talking, not the sensor. And note you weren't really challenging the sensor
                anyway: you avoided heel loading because it hurt, so the fragment stayed quiet and the alarm mostly never
                needed to fire. Your safety came less from "I had a good alarm" than from "I kept the deforming force too
                low for the thing the alarm watches to happen."
            </Paragraph>
            <Paragraph>
                Which is where your 90° observation turns out to be the actual key, and it's mechanically astute. The
                Achilles inserts on the posterior tuberosity — the exact fragment the osteotomy moves and the screw fixes.
                So the deforming force that matters for <Word>
                    <Emphasis />
                    this
                </Word> cut isn't axial heel load, it's Achilles tension pulling on the tuberosity. When you plantarflex
                against load — active tiptoe, push-off — the calf tensions the Achilles and yanks directly on that fragment.
                When you hold the ankle near 90° and let the forefoot take light contact, the calf isn't cranking, Achilles
                tension stays low, and the fragment isn't pulled. That's why the same maneuver was both painless and safe:
                not two lucky facts but one condition — low Achilles tension on the fragment — producing both. And it means
                the maneuver that <Word>
                    <Emphasis />
                    would
                </Word> have perturbed this osteotomy (loading in plantarflexion) is also the one that would have tensioned
                an unstable fragment against the screw — so the case where you had real risk is likely the case where the
                pain signal <Word>
                    <Emphasis />
                    would
                </Word> have fired first. Staying at 90° wasn't just the comfortable choice; it was avoiding the one vector
                that stresses this particular cut.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-04T08:13:31.808781Z"
        >
            <Origin>019f2c31-24ef-77b5-8b94-745a4b8e103b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>If I have to get the screw removed in the future, what is the recovery timeline for that?</Paragraph>
        </Message>
        <Message
            at="2026-07-04T08:14:47.750639Z"
        >
            <Origin>019f2c31-24ef-7828-be70-f2f0be101b9f</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “calcaneal screw hardware removal recovery timeline weight bearing return to activity
                foot”
            </Action>
            <Paragraph>
                These results are mostly about the original fracture/osteotomy healing, not isolated hardware removal, which
                is a very different and smaller procedure. Let me search that specifically.
            </Paragraph>
            <Action>
                Searched the web for “isolated screw hardware removal foot ankle recovery time return to activity weight
                bearing after removal”
            </Action>
            <Paragraph>
                Different order of magnitude from the surgery you're dreading, and that's the headline: because the bone is
                already healed, screw removal recovers on a soft-tissue-and-wound timeline, not a bone-healing one. You're
                not waiting for anything to knit — the hard part is already behind you.
            </Paragraph>
            <Paragraph>The typical shape of it:</Paragraph>
            <Paragraph>
                The procedure itself is outpatient day surgery, usually done through your existing scar, under regional or
                general anesthesia. Pulling a single screw out of united bone is quick — often a matter of minutes once the
                head is exposed, and a prominent or backed-out screw (like yours) is actually easier to grab because it's
                already proud.
            </Paragraph>
            <Paragraph>
                Weight-bearing comes back fast. Since the bone is healed, walking is generally reinstated within a few days
                in a stiff-soled shoe or boot; some surgeons let you bear weight as tolerated almost immediately, others
                keep you in a boot for roughly two to four weeks as protection. Stitches come out around 10–14 days, and you
                keep the wound dry until it's sealed. Soreness and swelling run days to a few weeks, managed with ice and
                elevation. Desk or from-home work resumes within one to two weeks — for you, close to a non-issue given you
                work from home.
            </Paragraph>
            <Paragraph>
                The one genuine gate is the empty screw tract. The hole the screw leaves doesn't instantly become bone — it
                fills first with dense scar that's mechanically bone-like, then remodels over the following weeks. During
                that window the spot is a temporary stress riser. Reassuringly, these holes don't meaningfully raise
                re-fracture risk for ordinary activity; the only real precaution is holding off on high-impact and torsional
                loading — jumping, lateral cutting, i.e. pickleball — for something like 6–12 weeks while it consolidates.
                So normal walking and footwear come back in weeks; the court is the thing that waits a couple months.
            </Paragraph>
            <Paragraph>Two caveats specific to you, since the generic timeline isn't the whole story:</Paragraph>
            <Paragraph>
                The nerve is the real one. Your incision sits squarely in sural territory, and you already have a numb,
                pressure-sensitive strip there. Re-operating through that scar means working in neurologically touchy
                ground, and it cuts both ways. If the prominent screw is part of what's irritating that area, removal might
                quiet it. But going back in near an already-irritated sensory nerve can also transiently worsen the
                numbness, or less commonly provoke a neuroma. It's worth raising explicitly when you weigh the procedure —
                and worth calibrating expectations that the numbness may not resolve just because the screw is gone, since
                the sensory deficit and the hardware pain are different structures. Removal targets the heel pain; it's not
                a reliable fix for the numbness.
            </Paragraph>
            <Paragraph>
                The upside case is decent, though: for symptomatic prominent hardware, something like 70–80% of people
                report reduced pain or irritation and are glad they did it. And all of this assumes the osteotomy is
                radiographically united — which, by the time you'd actually consider this (past a year), it should be.
            </Paragraph>
            <Paragraph>
                Net: what you're bracing for isn't what you'd get. Weeks in a boot, not months on crutches — because the
                bone healing that made the first recovery brutal is already done, and removal just rides the wound closing
                and the hole filling in.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-17T16:01:49.465412Z"
        >
            <Origin>019f70d0-bb04-7e24-8428-ad67f1b52f51</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, I visited the surgeon and he was concerned about the pain from the screw and he took an x-ray and told
                me that they had to be removed because they’ve drifted too far out. I asked him if this was a problem and he
                said that it might be, but there’s actually a story where it might be because the bone is just healing
                quickly and it’s a sign of health that it’s pushing the screw out. He mentioned that if I can walk easily
                and even run if I needed to - which I noted that I could do if I needed to and he told me not to, but that
                it was a good sign - he said that this is more likely a good prognosis, even though I still need the
                surgery. Can you just do the background research on what he’s talking about and also give me as much as you
                can so that I know what to expect from the surgery?
            </Paragraph>
        </Message>
        <Message
            at="2026-07-17T16:03:37.913138Z"
        >
            <Origin>019f70d0-bb05-7c46-891a-8112fde844fc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “screw backing out bone healing remodeling mechanism backout orthopedic explanation”
            </Action>
            <Paragraph>
                The first search returned mostly patents and spine literature. Let me target the specific mechanism the
                surgeon described.
            </Paragraph>
            <Action>
                Searched the web for “calcaneal osteotomy screw prominence symptomatic hardware removal rate incidence heel”
            </Action>
            <Paragraph>
                Now let me look for the specific mechanism behind what he told you — the "healing pushes the screw out"
                story.
            </Paragraph>
            <Action>
                Searched the web for “"screw" backing out osteotomy compression settling healing bone remodeling head
                becomes prominent mechanism”
            </Action>
            <Paragraph>
                Let me check the clinical-union piece — the part where he used your walking and running as evidence.
            </Paragraph>
            <Action>
                Searched the web for “clinical union versus nonunion painless weight bearing screw loosening sign of motion
                at osteotomy site”
            </Action>
            <Paragraph>
                Let me get the specifics on how well removal actually works for heel pain in this exact setting.
            </Paragraph>
            <Action>
                Searched the web for “calcaneal screw removal heel pain outcomes satisfaction pain relief after hardware
                removal osteotomy”
            </Action>
            <Paragraph>
                Good outcome from the visit — he confirmed the thing you were already feeling, and the story he told you is
                a real one with a mechanism behind it. Here's the background.
            </Paragraph>
            <Heading>The "healing pushed it out" story</Heading>
            <Paragraph>
                There are two competing narratives for a screw that migrates, and they have opposite meanings.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The bad one:
                </Word> screw loosening driven by persistent micromotion at an ununited osteotomy. If the bone isn't
                knitting, the fragment keeps toggling against the screw, bone resorbs around the threads, and the screw
                progressively works its way loose. This is what "back-out" means in the failure sense — the screw working
                itself out of the bone, resulting in instability, increasing pain, and danger from the movement. The
                literature on pelvic screws draws the distinction cleanly: a simple backout means the screw is slightly
                detached and doesn't cause loss of fracture reduction, especially if the loosening persists without
                progressing — whereas failure is when loosening affects stability and leads to loss of reduction, requiring
                further treatment.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The one he's describing:
                </Word> bone is a live, remodeling tissue, and it moves metal. Loosening is a commonly encountered problem
                with screw fixation — a screw may work its way loose over time such that the head protrudes to an
                undesirable extent — partly because normal physiologic movement encourages screw migration and the bone into
                which the screw is driven tends to remodel over time. There's also a specific pressure-mediated piece: bone
                resorption is a physiological response to localized pressure and may occur directly under the screw head or
                at the fracture site — the bone under a headed screw remodels in response to the load the head puts on it,
                and the screw's position shifts as a consequence. Layer active callus formation and consolidation at the
                osteotomy on top of that, and you get metal being displaced by biology that's working, not failing.
            </Paragraph>
            <Paragraph>
                The key point is that <Word>
                    <Bold />
                    the same radiographic finding — screw proud of the bone — means totally different things depending on whether the osteotomy is united.
                </Word> In a healed bone it's a soft-tissue nuisance with no structural consequence. In an ununited one it's
                fixation failure. That's the fork, and it's why he took the X-ray.
            </Paragraph>
            <Heading>Why your clinical picture supports his read</Heading>
            <Paragraph>
                The thing he did with your walking and running isn't hand-waving — it's a standard part of union assessment,
                and it's specifically the <Word>
                    <Emphasis />
                    negative
                </Word> test for nonunion. Patients with nonunion report persistent pain at the fracture site and functional
                limitations; one indication that a nonunion is <Word>
                    <Emphasis />
                    not
                </Word> present is the absence of pain with ambulation or use of the extremity. Clinical signs of union are
                absence of pain, return to normal function, and full weight-bearing without assistance. Nonunion's clinical
                features are instability at the site, persistent constant pain at the site, and inability to bear weight.
            </Paragraph>
            <Paragraph>
                You're the photographic negative of that list. And note that the two assessments are genuinely independent
                inputs: clinical nonunion (pain, motion at the fracture site) may occur before radiographic criteria are
                met, and conversely radiographic union may precede clinical union — both assessments are used together. So
                he's got the X-ray and a clinical exam pointing the same direction, which is a stronger conclusion than
                either alone.
            </Paragraph>
            <Paragraph>
                Your three-pressure-point map from earlier feeds this too. Focal pain reproducible by pressing the heel, no
                pain generated by walking, no instability — that localizes to the hardware-soft-tissue interface, not to the
                bone.
            </Paragraph>
            <Heading>The numbers on your situation</Heading>
            <Paragraph>This is a well-known, well-quantified problem in exactly your procedure:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Screw prominence in the heel after calcaneal displacement osteotomy has historically led to high rates
                    of symptomatic hardware and screw removal, with removal rates ranging from 11% to 50%.
                </Line>
                <Line>
                    Screw design matters a lot: in one series, 2 of 76 patients (2.6%) with headless screws required removal
                    versus 12 of 54 (22.2%) with headed screws. You almost certainly have a headed screw — that's the design
                    whose head becomes prominent.
                </Line>
                <Line>
                    Timing: in a 123-patient series the removal rate was 8.8% at one year and 13.6% at two years, with a
                    mean interval to removal of 1.23 years, and 72.7% of screws were removed for heel pain. You're squarely
                    in the modal case, right at the typical timing, for the typical reason.
                </Line>
                <Line>
                    Prominence itself is the driver: posterior calcaneal screw prominence was found to be an independent
                    risk factor for hardware removal, while screw diameter, location, and trajectory were not associated
                    with pain.
                </Line>
            </Paragraph>
            <Paragraph>
                And the most directly reassuring number for the union question: in that headed-versus-headless study, the
                calcaneal osteotomy united in 100% of patients in both groups. Across the broader flatfoot literature,
                hardware removal is described as a minor outpatient procedure, with sural nerve irritation causing lateral
                foot numbness in 5-8% of patients, usually resolving within 6-12 months.
            </Paragraph>
            <Heading>What to expect from the removal</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    The procedure.
                </Word> Outpatient day surgery under general or regional anesthesia. Incisions are usually made over the
                prior scars, the implants are located, and the screws removed. Specialized tools are used; if bone or scar
                tissue has grown around the hardware, the surgeon may need to drill or carefully detach it, and fluoroscopy
                may be used for guidance. A screw that's already backed out is the easy version — the head is proud and
                accessible rather than buried under overgrown bone.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Weight-bearing.
                </Word> This is the part that's nothing like your first surgery. Since the bone is already healed, walking
                is normally reinstated in a few days with a protective shoe or boot, and full recovery with the ability to
                wear normal footwear typically takes several weeks. Many protocols allow weight bearing as tolerated
                immediately in a boot; others suggest a short period of protected weight bearing or a walking boot for about
                four weeks.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The near timeline.
                </Word> Stitches usually come out at 10-14 days, with no soaking until the incision heals. Expect several
                days to a few weeks of soreness and swelling — elevation and ice help. Light desk work often resumes in 1-2
                weeks. Swelling and discomfort may persist for several weeks, but most patients recover within a few weeks
                to months.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The screw hole.
                </Word> The space occupied by the implant does not convert to normal bone, at least initially — it fills in
                with dense scar that is structurally similar to bone. The holes left in the bone usually don't significantly
                increase the risk of re-fracture. The activity gate is narrow: a small screw or wire may require little or
                no limitation of activity, though high-stress activities such as marathon training and jumping might be
                restricted for a period. Pickleball is the thing that waits; ordinary walking isn't.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    How well it works.
                </Word> For symptomatic hardware, the odds are good. In a series of 80 cases of hardware removal after bony
                union, pain scores fell from 3.4 to 1.3, 81.3% had less discomfort walking on uneven ground, and 80.8% were
                satisfied with the removal. Roughly 70-80% of patients have reduced pain, stiffness, or discomfort and are
                content with removal.
            </Paragraph>
            <Heading>The one wrinkle that's specific to you</Heading>
            <Paragraph>
                Your incision sits in sural nerve territory, and you already have numbness and pressure sensitivity there.
                Two things worth having in mind:
            </Paragraph>
            <Paragraph>
                Removal targets the screw pain. It isn't a reliable fix for the numbness — different structure, different
                clock. And re-entering through the same scar means working near a nerve that's already irritated. Implant
                removal requires a second surgical procedure in scarred tissue and poses a risk for nerve damage, infection,
                and re-fracture, and is not a guarantee of pain relief. There's a documented pattern of exactly this: a case
                of sural nerve entrapment in postoperative scar tissue causing persistent lateral heel pain after calcaneal
                surgery <Word>
                    <Emphasis />
                    even after hardware removal
                </Word>, confirmed on diagnostic ultrasound and resolved with ultrasound-guided hydrodissection — over 90%
                symptom resolution after two sessions. Worth knowing that's a named, treatable thing if lateral pain
                outlives the screw.
            </Paragraph>
            <Paragraph>
                Flagging the numbness to him before the operation is probably the single most useful thing you can do with
                this, since it's the one variable in your case that the generic protocol doesn't account for.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-17T16:10:46.833714Z"
        >
            <Origin>019f70d8-eeaf-758d-979d-64cb9e7702eb</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                The screw pain is by far the worst pain. I have no doubt that this will improve my experience. Even with the
                Group pain I’m still completely functional, but the doctor has told me to be cautious. He says two weeks in
                Rose you’re saying something on the one hand crutches might not even be necessary if I use my boot, but on
                the other hand, I might have to be careful for the next month. Can you just confirm what the different
                options for recovery are here and maybe just what you predict based on my condition now. The screws have
                backed out quite a bit, so it sounds like it’s going to be the easy version of the surgery.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-17T16:11:26.355518Z"
        >
            <Origin>019f70d8-eeb7-7961-bf18-a23ec1a8dad6</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Those two things aren't in tension — they're two different constraints on two different clocks, and it's
                worth separating them because they'll feel like mixed messages otherwise.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Constraint 1: structural support for walking.
                </Word> This is what crutches are for. It's essentially gone, because your bone is already united. There's
                nothing that needs protecting from body weight. That's why walking is normally reinstated within a few days
                in a protective shoe or boot — the boot is doing the job crutches would, and even the boot is more about the
                wound and comfort than about load.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Constraint 2: the empty screw tract.
                </Word> This is what "careful for a month" is about. Your screws are big — calcaneal fixation screws run in
                the 6.5–7.0 mm range — so you're leaving two substantial holes in the tuberosity. They fill first with dense
                scar that's structurally similar to bone, then remodel. During that window the tract is a temporary stress
                riser. It doesn't meaningfully raise re-fracture risk for ordinary activity, but it's the reason high-stress
                activities like jumping and cutting get restricted for a period. So: walk freely, don't torque it.
            </Paragraph>
            <Paragraph>
                Neither of those is "you might need crutches." Crutches after this, if they show up at all, are a comfort
                item for the first few days, not a structural requirement.
            </Paragraph>
            <Heading>The spectrum of protocols</Heading>
            <Paragraph>
                Roughly, from most to least aggressive — and all of these are in normal practice, the variation is surgeon
                preference, not one being right:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Immediate weight-bearing as tolerated in a stiff-soled post-op shoe.
                    </Word> The fastest version. Some surgeons do this for a small screw or wire with little or no
                    limitation of activity.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Immediate WBAT in a walking boot.
                    </Word> Very common. The boot offloads and protects the incision and blunts impact.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Boot for ~2 weeks, then transition to normal shoe.
                    </Word> ← this is your doctor's plan.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Protected weight-bearing in a boot for ~4 weeks.
                    </Word> The conservative end of routine practice.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        A brief NWB period.
                    </Word> Uncommon for isolated removal from united bone; you'd only see it if something else was done at
                    the same time or the bone was significantly disrupted getting the hardware out.
                </Line>
            </Paragraph>
            <Paragraph>
                The main thing actually driving those first two weeks isn't the bone — it's the wound. Incision over the
                lateral/posterior heel, shoe pressure right on it, stitches out at 10–14 days, keep it dry until sealed. The
                boot is largely a wound-protection device with a walking function.
            </Paragraph>
            <Heading>What I'd predict for you</Heading>
            <Paragraph>Your setup is close to best-case on every input that matters:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Backed out "quite a bit"
                    </Word> is the easy version. The hard version is when bone or scar has grown over the head and the
                    surgeon has to drill or carefully detach it — more bone disruption, more soft tissue work. Proud screw
                    heads are grabbed and turned. Less drilling means less bone removed beyond the tract itself.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        United bone
                    </Word> means no structural gate at all.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        You're already fully functional
                    </Word> — walking, could run. No deconditioning to recover from this time, no gait to relearn, no
                    strength deficit to climb out of. You start from normal.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Screw pain is your dominant symptom
                    </Word>, and that's precisely the symptom removal targets. This is the indication with the best track
                    record: ~80% satisfied, pain scores dropping from 3.4 to 1.3 in one series.
                </Line>
            </Paragraph>
            <Paragraph>
                So my read on the shape of it: soreness and swelling that peaks in the first few days and is mostly a
                wound-and-swelling experience rather than a pain experience; walking in the boot essentially from the start;
                boot off around two weeks when the stitches come out; normal shoes and normal life by roughly weeks 2–4; the
                "be careful" month meaning no jumping, no cutting, no pickleball — while walking, standing, and being on
                your feet are fine throughout.
            </Paragraph>
            <Paragraph>
                The honest floor on the prediction: the two variables that could stretch it are wound healing over the heel
                (that skin is thin and the area is under shoe pressure, so it's the most likely thing to be slow) and your
                sural nerve, which is why the numbness is worth flagging pre-op. Neither is likely to change the
                weight-bearing story.
            </Paragraph>
            <Paragraph>
                Compared to what you went through the first time — cast, two crutches, three months — this is a different
                category of event. You're going in already healed, already walking, with the easy variant of the extraction,
                for the symptom with the best odds of resolving.
            </Paragraph>
        </Message>
    </Chapter>
);
