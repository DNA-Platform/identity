import { Bold, Chapter, Emphasis, Heading, Line, List, Paragraph, Reference, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-06-04T12:46:13.824941Z"
        >
            <Origin>019e92ab-74a0-7aad-a983-a7269377318f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                News talks about a possible broad travel ban in Russia, which happened before their last draft. Also Russian
                news sources tell me Russian government does relatively coercive things to get people into service, making
                it harder to pay debt but having service relieve it. Is another draft likely? How many people are electing
                to fight? How many coerced? Is there a way to approximate? What is the process like for signing up? I assume
                Russia must make it easy to enlist and hard to get out of it as part of coercion
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T12:47:55.422665Z"
        >
            <Origin>019e92ab-74a0-7735-ac1e-ae9f01468a89</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                I'll research the current state of Russian mobilization, recruitment, and the exit/travel ban situation. Let
                me search.
            </Paragraph>
            <Action>Searched the web for “Russia new mobilization 2026 likelihood”</Action>
            <Paragraph>
                Let me search for the travel ban development the user mentioned and the debt-relief coercion mechanism.
            </Paragraph>
            <Action>Searched the web for “Russia exit ban conscripts draft age men leaving 2026”</Action>
            <Paragraph>
                Now let me search for the debt-relief-through-service coercion mechanism and volunteer numbers.
            </Paragraph>
            <Action>Searched the web for “Russia debt forgiveness military contract recruitment law 2025 2026”</Action>
            <Paragraph>Let me search for the enlistment process and the balance of volunteers versus coercion.</Paragraph>
            <Action>
                Searched the web for “how to sign contract Russian army enlistment process one-stop center 2026”
            </Action>
            <Paragraph>
                Good timing on the question — the picture has shifted meaningfully since your last draft, and several of the
                pieces you're intuiting are now confirmed by recent reporting. Let me take your questions in order.
            </Paragraph>
            <Heading>Is another draft likely?</Heading>
            <Paragraph>
                The honest answer is that a <Word>
                    <Emphasis />
                    declared
                </Word> mass mobilization like September 2022 is the one thing the Kremlin is working hardest to avoid,
                precisely because of what you'd remember — the Upper Lars queues into Georgia, the Dagestan protests, the
                exodus. Russia learned from that episode and shifted toward a more concealed form of mobilization. So the
                realistic question isn't "will there be another 2022" but "how much covert mobilization, through what
                channels."
            </Paragraph>
            <Paragraph>
                On that, the answer is: it's already happening and intensifying. In December 2025 Putin signed a decree
                calling up reservists for 2026 "training assemblies" that ISW describes as a new stage of covert
                mobilization — letting the Kremlin secretly mobilize the strategic reserve at a time when the pool of
                volunteers and contract soldiers is close to exhaustion. Two sections of that decree were classified, hiding
                the headcount. And on the ground, enlistment offices since early 2026 have sharply increased issuing
                conscription orders to reservists, often under the guise of "updating personal records" before issuing the
                order.
            </Paragraph>
            <Paragraph>
                Analysts frame 2026 as a set of scenarios rather than a yes/no. The most limited is a continuation of hidden
                mobilization at roughly 200,000; a renewed "partial" mobilization would bring additional forces to around
                400,000; and a full mobilization could in theory reach into the millions. The capacity for an open
                mobilization clearly exists — draft evasion is now far harder and penalties are higher — but the regime will
                keep trying to avoid it because of the political risk. So: another <Word>
                    <Emphasis />
                    announced
                </Word> draft is possible but disfavored; more covert call-up is near-certain and ongoing.
            </Paragraph>
            <Heading>Volunteers vs. coerced — and can it be approximated?</Heading>
            <Paragraph>
                This is where I'd flag that the categories you're using ("electing to fight" vs. "coerced") don't map
                cleanly onto how the data is generated, and the reason they don't is itself the answer.
            </Paragraph>
            <Paragraph>
                The hard number we have is throughput: officials said Russia recruited 417,000 contract soldiers in 2025,
                and an independent estimate from IStories built on budget expenditures put it around 407,200, with 89,600 in
                Q1 2025 and 37,900 in Q2. But essentially all of these are classified by the state as "voluntary" contracts.
                There is no official "coerced" column, because coercion is laundered through the contract form.
            </Paragraph>
            <Paragraph>
                You can't get a clean split, but you <Word>
                    <Emphasis />
                    can
                </Word> triangulate the coercion load from the machinery the state builds to produce "volunteers." That
                machinery is the approximation method:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Financial dependence as a tell.
                    </Word> The sheer escalation of inducements — 37 federal subjects offering one-off bonuses above 2
                    million rubles in mid-2025, topping out around 2.6 million in Moscow and Tula — signals that genuine
                    supply at lower prices was exhausted. When you have to pay multiples of regional annual income to fill a
                    slot, you're buying compliance, not enthusiasm.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Direct coercion programs you can count.
                    </Word> In February 2026 regional and municipal bodies were instructed to compile lists of "volunteers"
                    drawn primarily from people with unpaid utility bills; where the debtor is a woman, male relatives —
                    husbands, sons, brothers, even parents — are added, to be used as leverage to pressure "voluntary"
                    contracts in exchange for debt forgiveness. The higher education ministry separately ordered that at
                    least 2% of university students be readied to sign contracts.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Corporate quotas.
                    </Word> Companies with more than 150 employees are being pulled into compiling candidate lists — in
                    Ryazan Oblast a gubernatorial order required private and state firms to nominate 2 to 5 employees
                    depending on size — while enlistment in major cities falls.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Captive populations.
                    </Word> Recruitment has expanded to convicted prisoners and to suspects in pretrial detention, and
                    conscripts (the 18–30 fixed-term servicemen legally barred from Ukraine) are reportedly pressured by
                    commanders into contract service that sends them to combat. Migrants and newly naturalized citizens have
                    faced mass detentions used as leverage to enlist.
                </Line>
            </Paragraph>
            <Paragraph>
                So the methodology I'd actually trust: don't try to find a "% coerced" — instead read the <Word>
                    <Emphasis />
                    coercion infrastructure
                </Word> as a proxy for how short genuine volunteering falls. The debtor-list and corporate-quota programs
                are direct evidence that the marginal recruit in 2026 is being manufactured, not recruited. The fact that
                recruitment "barely covers losses" while these programs proliferate is the strongest available signal.
            </Paragraph>
            <Heading>The process — and yes, your "easy in, hard out" instinct is correct</Heading>
            <Paragraph>The asymmetry you predicted is real and now largely automated.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Getting in is frictionless and multi-channel.
                </Word> A person can walk into the enlistment office at their place of residence, be interviewed, undergo a
                medical exam, and have the documents executed. Online, the recruitment portal offers four enlistment paths —
                the Defense Ministry site, the Gosuslugi state-services platform, and dedicated Moscow and St. Petersburg
                pages — and there are one-stop recruitment centers. Employment offices even list military "vacancies" to job
                seekers.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Getting out, or staying out, is the engineered-hard side.
                </Word> This is the development you'd heard about. As of 2026 Russia moved to year-round conscription —
                draft boards and medical commissions now operate continuously rather than in two seasonal windows. Combined
                with the electronic registry, that means: a travel ban is triggered the moment a draft notice appears in the
                electronic registry, and because the process runs year-round that can happen at any time — any notice, even
                one issued merely to update personal information, results in a ban on leaving the country. The cascade
                beyond the exit ban is the coercive part: about 20 days after a missed appointment the system can impose
                bans on registering as an individual entrepreneur or self-employed taxpayer, plus driving and
                vehicle-registration limits; the travel restriction can only be lifted by an in-person visit to the
                enlistment office. Further restrictions, including on property transactions, can follow after 27 days.
            </Paragraph>
            <Paragraph>
                The debt mechanism you flagged works on both ends — incentive in, harder to climb out of debt otherwise. A
                new law Putin signed in late May 2026 forgives up to 10 million rubles (around $140,000) in debt for anyone
                signing at least a one-year contract after May 1, 2026, and the exemption extends to the recruit's spouse.
                Read alongside the utility-debtor lists, the design is legible: the state both makes ordinary debt harder to
                escape and offers service as the exit, then builds lists of the indebted to "invite."
            </Paragraph>
            <Heading>One honesty caveat on enforcement</Heading>
            <Paragraph>
                I'd resist overstating the exit ban as an impermeable wall. After restrictions began to be widely applied in
                September 2025, reports of border guards actually stopping people were often outnumbered by accounts of
                people who left despite having received ban notifications, and the other restrictions were rarely enforced
                in practice. So the architecture is coercive and the legal trigger is instant, but enforcement has been
                uneven. That gap between the legal design and the operational reality is itself the kind of thing that
                matters for how you'd characterize the system — the coercion is structural and on-paper total, while
                implementation is patchy. Both halves of that are true at once, and which one you lead with depends on what
                you're using it for.
            </Paragraph>
            <Paragraph>
                Worth noting the obvious tie to the broader frame you've been building: this is the same post-2017 pattern
                of the state withdrawing protection from some classes while extending coercive reach over others —
                institutional coercive control as policy, documented in the state's own decrees and quotas. If you want, I
                can pull the primary-source decree texts or the IStories/Meduza pieces in full rather than the secondary
                aggregators, which would be cleaner if any of this is headed toward the file.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T12:51:37.591677Z"
        >
            <Origin>019e92b0-6558-7b71-8d1e-171108529d4b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                "Online, the recruitment portal offers four enlistment paths — the Defense Ministry site, the Gosuslugi
                state-services platform, and dedicated Moscow and St. Petersburg pages — and there are one-stop recruitment
                centers. Employment offices even list military "vacancies" to job seekers." - I don't understand how online
                could be an enlistment option. Although Ana told me the army would draft people who were missing legs (when
                they did the draft) - not sure if she is exaggerating (or if it's published because Russia is good at
                keeping these things out). After you sign up online, surely you have to get a medical exam. I assume the
                Russian government must have medical conditions that they reject right? Is it like Vietnam in US where there
                were lots of valid reasons to avoid draft?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T12:53:00.882227Z"
        >
            <Origin>019e92b0-6558-7d0b-a83f-2bcd86dd5a46</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Good questions — there are a few real things tangled together here, and Ana is closer to right than you
                might expect. Let me verify the current details rather than rely on what I half-remember.
            </Paragraph>
            <Action>
                Searched the web for “Russia online military enlistment Gosuslugi application then medical exam process”
            </Action>
            <Paragraph>
                Now let me check the reports about unfit and disabled people being taken, and how exemption categories have
                eroded.
            </Paragraph>
            <Action>
                Searched the web for “Russia mobilizing disabled sick men lowered medical standards fitness category”
            </Action>
            <Paragraph>
                Your instinct is right on the central point: online is the front door, not the whole house. Let me untangle
                it, because two different "online" systems got collapsed together in what I told you, and the distinction
                matters.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What "online enlistment" actually is.
                </Word> For <Word>
                    <Emphasis />
                    contract
                </Word> service, the online step is application/intake only — you submit interest through the Defense
                Ministry site, the Gosuslugi portal, or a regional recruitment page, and that routes you to a physical
                selection point. You then have to appear in person at the selection point to pass the military medical
                board, undergo psychological testing, confirm you meet health requirements, and pass physical standards
                before you sign. So you were correct — the medical exam is unavoidable and in-person. What's striking is the
                speed: recruiters advertise an accelerated track where the whole process takes one or two days. Separately,
                the Gosuslugi system also does something I shouldn't have lumped in with "enlisting" — it's the channel for
                <Word>
                    <Emphasis />
                    delivering conscription summonses
                </Word> electronically and triggering the exit ban. That's the e-summons machinery, not voluntary sign-up.
                My earlier list blurred the two; the cleaner statement is: you can <Word>
                    <Emphasis />
                    apply
                </Word> for contract service online, but you can't <Word>
                    <Emphasis />
                    complete
                </Word> enlistment online, and the same portal is also how the state serves involuntary draft notices.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Does Russia have a real medical-disqualification system?
                </Word> Yes — a formal one that looks much like any conscript army's. A medical board assigns one of five
                fitness categories: A (fit), B (fit with minor restrictions), C (fit for limited service), D (temporarily
                unfit), and E (not fit). The categories are assigned against a "Schedule of Illnesses" appended to a 2013
                government decree, with a commission including a psychiatrist, surgeon, neurologist, ophthalmologist, ENT,
                dentist and GP. On paper, there are plenty of disqualifying conditions.
            </Paragraph>
            <Paragraph>
                The problem is that the system is being deliberately narrowed under wartime pressure, which is the part that
                makes Ana sound less like she's exaggerating. The Defense Ministry has proposed revising the Schedule of
                Illnesses to make it harder to avoid service for high blood pressure, asthma, and obesity, among other
                conditions. Conscripts with stage-1 hypertension would move from category C to a "fit" subcategory, and
                those with certain syphilis diagnoses likewise reclassified upward, with the ministry explicitly citing
                "experience from the special military operation." So the exemption door is real but actively shrinking.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On Ana's "missing legs."
                </Word> Read literally it's hyperbole; read as "people who plainly shouldn't be there get sent anyway,"
                she's describing something well-documented. Two distinct phenomena, and she may be blending them:
            </Paragraph>
            <Paragraph>
                First, the recycling of the already-wounded, which is the more horrifying and better-evidenced one.
                Independent reporting describes "convalescent" units where injured soldiers are re-declared fit and queued
                to return to the front — including a tank driver with a "B" category who'd expected exemption, and accounts
                of men with severe injuries being recategorized "fit" by a single examiner. Putin's mobilization decree
                didn't explicitly bar mobilizing people with disabilities; later announcements said the disabled aren't
                subject to it, but those statements say nothing about men already mobilized who are then wounded in service.
                That loophole is the engine of the convalescent-regiment problem.
            </Paragraph>
            <Paragraph>
                Second, at the intake end, there are credible reports of seriously ill men being taken. One account
                describes people with schizophrenia, active tuberculosis, congenital deafness, and conditions requiring
                urgent hip replacement being sent to the army, with commissions reportedly warning that if they don't
                conscript these "unfit" categories now, they won't get recruits for the brigades later. That last detail is
                the tell — it's the same volunteer-exhaustion logic from your other question, expressed at the medical-board
                level.
            </Paragraph>
            <Paragraph>
                As for whether Russia keeps this quiet: partly. There's no official acknowledgment, but it's not
                successfully suppressed either — Meduza, Current Time, Verstka and others have documented it through
                soldiers' relatives. So Ana isn't repeating something hidden; she's repeating something the state simply
                doesn't confirm.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Is it like Vietnam-era deferments?
                </Word> This is the sharpest of your comparisons, and the answer is <Word>
                    <Emphasis />
                    structurally similar on paper, opposite in trajectory.
                </Word> Russia does have the categories you'd expect — health exemptions, student deferments, deferments for
                sole caregivers and men with multiple children, certain protected professions (the IT carve-out is the
                famous one). So formally, like Vietnam, there's a menu of valid ways out.
            </Paragraph>
            <Paragraph>But the Vietnam analogy breaks in three ways that I think are the actual point:</Paragraph>
            <Paragraph>
                The release valves are being <Word>
                    <Emphasis />
                    closed
                </Word>, not maintained. In the US, deferments were a stable (if grotesquely class-skewed) feature; in
                Russia the medical valve is being narrowed by decree right now, and the geographic valve — the Vietnam-era
                equivalent of fleeing to Canada — has been legally sealed by the exit ban that triggers on any draft notice.
                The 2022 exodus through Georgia and Kazakhstan was exactly that valve, and the whole digital-summons
                architecture exists to prevent its recurrence.
            </Paragraph>
            <Paragraph>
                The dominant valve was never legal anyway. For decades the real Russian "deferment system" ran on bribery
                and purchased medical findings far more than on statute — the informal market in fitness categories and the
                "военный билет" was the actual exit for those who could pay. That's a different moral economy from Vietnam's
                lawyer-and-doctor deferment system, even though both were class-stratified. I'd flag this as something I'm
                characterizing from general knowledge rather than fresh reporting, if you want me to verify the current
                state of that market.
            </Paragraph>
            <Paragraph>
                And the conscript-to-contract pipeline defeats the formal protections. Even a man who is legally a
                fixed-term conscript — barred from Ukraine by law — is, per repeated reporting, pressured by commanders into
                "voluntarily" signing a contract that sends him to combat. So the deferment that exists on paper (conscripts
                can't be deployed) is routinely overridden by coercion downstream.
            </Paragraph>
            <Paragraph>
                The net picture: Russia has a Vietnam-shaped <Word>
                    <Emphasis />
                    formal
                </Word> exemption architecture, but it's being actively dismantled at the medical end, legally sealed at the
                exit end, historically hollowed by corruption in the middle, and overridden at the unit level by the
                contract-conversion pressure. The forms persist; the protection they nominally offer is being withdrawn —
                which is the same structural-withdrawal-of-protection pattern that's been the spine of the broader argument.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T12:58:06.451020Z"
        >
            <Origin>019e92b6-53fd-7ee9-b8e9-0d1f5d5bedb6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I hear that Russia will place a travel ban on your once you enlist, making it hard for you to change you
                mind. Is that true? That's part of the coercive process. You never confirmed reading about - in meduza
                english say - something about Russia issueing some sort of broad travel ban. Are enlistment avenues out of
                school, after online confirmation, or other in-person easy to sign things - are they coercive in the sense
                that perhaps they carry penalties if not carried through?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T12:59:43.116974Z"
        >
            <Origin>019e92b6-53fd-798f-9cce-24ffd01cd5f1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Let me pull the Meduza piece you're pointing at and verify what happens after you actually sign — those are
                the two things I haven't nailed down.
            </Paragraph>
            <Action>Searched the web for “Meduza Russia broad travel ban exit restrictions 2026”</Action>
            <Paragraph>
                Found the broad measure you mean — let me verify it against a primary/Meduza source rather than a secondary
                asylum site, because it's a big claim.
            </Paragraph>
            <Action>
                Searched the web for “Russia reservists permission voenkomat travel abroad law 2025 2026 reserve register”
            </Action>
            <Paragraph>
                Three things here, and they separate cleanly once you distinguish <Word>
                    <Emphasis />
                    before signing
                </Word> from <Word>
                    <Emphasis />
                    after signing
                </Word> — which I don't think I've drawn sharply enough so far.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Yes on the travel ban — but it's the weaker of two locks, and they apply at different moments.
                </Word>
            </Paragraph>
            <Paragraph>
                The travel ban you're describing is real, but it's primarily the <Word>
                    <Emphasis />
                    pre-commitment
                </Word> coercion aimed at conscripts and reservists, not the thing that traps you after you've signed a
                contract. A travel ban takes effect the moment a draft notice is entered into the electronic registry; after
                20 days additional restrictions follow — no driving, no vehicle or real-estate registration, no loans.
                That's the mechanism that stops a draft-eligible man from fleeing <Word>
                    <Emphasis />
                    while he's being processed
                </Word>. It keeps you in the country so the system can get to you.
            </Paragraph>
            <Paragraph>
                But once you actually sign a contract, the travel ban is almost beside the point, because a much stronger
                lock takes over: you are now military personnel, contracts during the war have effectively become open-ended
                (you can't unilaterally resign for the duration), and leaving service is desertion — a criminal matter with
                penalties that were stiffened across late 2025 and early 2026. So "hard to change your mind" undersells it.
                Before you sign, a travel ban discourages flight; after you sign, the contract itself is the cage and
                walking away is a crime. If you're modeling the coercion, those are two separate stages, and the second is
                the severe one.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The broad travel ban you remembered — I can now confirm it, with a sourcing caveat you'll want.
                </Word>
            </Paragraph>
            <Paragraph>
                You're right that I hadn't confirmed this, and it's a genuinely broader measure than the per-summons exit
                ban. The development is a September 2025 government resolution on restricting exit for citizens liable for
                military service, under which all military-age men (18–65) on the reserve register now need permission from
                their local military commissariat to travel abroad — permission that can be refused without explanation,
                which in practice means many Russian men cannot legally leave. That's the qualitative jump: from "you're
                blocked once a notice names you" to "the whole reserve-registered male population is presumptively grounded
                unless the voenkomat releases them."
            </Paragraph>
            <Paragraph>
                The honesty caveat, since you asked specifically about Meduza English: I could not pull a Meduza English
                headline stating the broad reservist-permission rule in those terms. What I'm sourcing it from is a
                human-rights/asylum analysis citing the September 2025 resolution and a Novaya Gazeta Europe report, plus
                separate confirmation that people eligible for military service have been blocked from traveling abroad
                following the launch of electronic military registration. Meduza's English coverage that I <Word>
                    <Emphasis />
                    can
                </Word> confirm is narrower and more careful — it's about the per-summons exit ban and the year-round
                system, and it stresses that enforcement has been uneven, with reports of people stopped at the border
                outnumbered by accounts of people who left despite having a ban notification. So: the broad measure exists
                on paper; the strongest framing of it comes from advocacy/secondary sources; Meduza itself is more measured
                about how completely it's actually enforced. I'd treat the law as real and the enforcement as
                patchy-but-tightening, and not lean on "Meduza said the borders are closed," because that's not quite what
                they said.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On whether the easy sign-up avenues carry penalties for not following through — your hypothesis is half-right, and the half that's wrong is the important half.
                </Word>
            </Paragraph>
            <Paragraph>
                The distinction that matters is <Word>
                    <Emphasis />
                    application
                </Word> versus <Word>
                    <Emphasis />
                    contract
                </Word>. Submitting interest online, walking into a one-stop center, responding to a student or
                employment-office pitch — at that stage you have not signed anything binding. A contract is concluded only
                after you appear in person, pass the medical board, and sign at the selection point. Before that signature
                there's no service obligation, so there's no desertion exposure and no penalty for simply not proceeding.
                The online "apply" button is a <Word>
                    <Emphasis />
                    funnel
                </Word>, not a trap: it's engineered to be frictionless precisely because it's harmless to the state if some
                fraction abandon it — they've widened the top of the pipe. So the genuinely voluntary avenues are not, by
                themselves, penalty-bearing if you back out before signing.
            </Paragraph>
            <Paragraph>
                Where the penalties actually live is in the avenues that only <Word>
                    <Emphasis />
                    look
                </Word> voluntary:
            </Paragraph>
            <Paragraph>
                The conscription summons is the one with teeth. It's a legal obligation, not an offer — non-appearance
                triggers the exit ban and the restriction cascade above, and persistent evasion is a criminal matter. If a
                man receives what he thinks is a "come verify your data" notice and doesn't show, that's the penalized
                non-follow-through. Rights advocates warn these notices are often misleading — people are summoned
                ostensibly to verify personal data but are in reality drafted on arrival.
            </Paragraph>
            <Paragraph>
                The soft-coercion programs penalize you by <Word>
                    <Emphasis />
                    withdrawing the relief and raising your exposure
                </Word>, not by a formal fine. The utility-debtor lists, the student quotas, the corporate-nomination quotas
                — if you don't sign, your debt simply stays, your name remains flagged, and you've been identified for
                priority call-up if mobilization widens. The debtor lists are explicitly intended as a pressure tool to push
                people into "voluntary" contracts using debt forgiveness as the reward, and those same individuals are
                expected to be prioritized for conscription notices if mobilization is declared. So the "penalty" is
                structural: refusal returns you to a worse baseline and marks you.
            </Paragraph>
            <Paragraph>
                And the conscript-to-contract conversion is coercion applied to people <Word>
                    <Emphasis />
                    already
                </Word> captured. A fixed-term conscript is legally barred from Ukraine, but reporting is consistent that
                commanders pressure them into signing contracts that send them anyway. There's no statutory penalty for
                refusing — but the man is already inside the institution, which is its own pressure.
            </Paragraph>
            <Paragraph>
                So your framing — "easy to sign, penalties if you don't carry through" — is exactly right for the <Word>
                    <Emphasis />
                    conscription
                </Word> track and for anything <Word>
                    <Emphasis />
                    after
                </Word> signature, and not right for the genuinely voluntary online/walk-in application <Word>
                    <Emphasis />
                    before
                </Word> signature, which is deliberately consequence-free at the front end so the funnel stays wide. The
                architecture's cleverness is that it keeps the voluntary door penalty-free and inviting while making the
                involuntary door (the summons) and the exit door (post-signature) the places where all the punishment is
                concentrated.
            </Paragraph>
            <Paragraph>
                If you want, I can try to fetch the actual text or a primary summary of the September 2025 exit-restriction
                resolution — that's the one document underpinning the "broad travel ban," and having its real scope and
                wording would let you characterize it precisely rather than through the advocacy framing.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:01:42.468875Z"
        >
            <Origin>019e92b9-a045-7a27-8ccd-88b087312037</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                "pre-commitment coercion" - like if you agreed online, but didn't show up for the next step? Or something
                else? What are the penalties for non-compliance at each stage of the recruitment pipeline. That seems like a
                way to measure the injustice. Start with the Gosuslugi or DM or what applying to a military vacancy online.
                There is a pipeline right? You agree to things. What happens at each case if you don't go. Go all the way to
                the front lines. At some point you have a travel ban and can't leave. What if you just don't show up to
                service. What if you leave active duty and flee? Just curious what the A-Z is for this pipeline because I
                bet its scarier than an American might suspect. Search in Russian check Russian sources
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:04:12.157638Z"
        >
            <Origin>019e92b9-a046-73a9-8775-5c64e2bbd696</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Right — let me map the whole pipeline stage by stage with the actual penalty attached to each refusal point,
                and I'll go to Russian sources since the criminal-code specifics and the informal practices are documented
                far more precisely there than in English coverage.
            </Paragraph>
            <Paragraph>
                First, to answer the narrow "pre-commitment" question directly: I meant the case where you've received a
                <Word>
                    <Emphasis />
                    summons
                </Word> (повестка) and don't appear — not where you clicked "apply" online. Whether clicking apply binds you
                is exactly one of the things worth verifying. Let me dig.
            </Paragraph>
            <Action>
                Searched the web for “подал заявку на контракт военная служба но передумал не пришел последствия”
            </Action>
            <Paragraph>
                The front end is now clear. Let me get the conscription-summons penalties and the criminal stages from
                Russian legal sources.
            </Paragraph>
            <Action>
                Searched the web for “неявка по повестке военкомат ответственность статья 328 УК штраф 2025 реестр повесток”
            </Action>
            <Paragraph>
                Now the post-signature criminal stages — going AWOL and desertion under mobilization conditions.
            </Paragraph>
            <Action>
                Searched the web for “статья 337 338 УК РФ самовольное оставление части дезертирство наказание в период
                мобилизации срок”
            </Action>
            <Paragraph>
                Let me get the refusing-orders and surrender provisions, plus the informal practices used on those who
                refuse at the front.
            </Paragraph>
            <Action>
                Searched the web for “отказники СВО неисполнение приказа статья 332 ямы подвалы удержание Шторм Z что
                грозит”
            </Action>
            <Paragraph>
                This is exactly the right way to measure it — the penalty gradient <Word>
                    <Emphasis />
                    is
                </Word> the injustice, and it's steep in a way that isn't obvious from outside. The Russian sources let me
                walk it stage by stage. The single most important structural fact, which I'll state up front and then show:
                <Word>
                    <Bold />
                    the penalty for backing out is essentially zero at the voluntary front door and rises to fifteen years by the back, and the exit from the country is being sealed in parallel.
                </Word> That asymmetry is the whole design.
            </Paragraph>
            <Paragraph>Here's the A-to-Z.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 0 — Military registration (воинский учёт).
                </Word> The baseline. Every man is on the register; reservists on the mobilization reserve register. This is
                the layer the broad travel-permission rule now sits on top of — being on the register is what makes you
                presumptively grounded. No "action" here, just status.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 1 — The voluntary front door: applying online (Gosuslugi / mil.ru / the «служба по контракту» portal / a military "vacancy").
                </Word> This is where your instinct was worth checking, and the answer is clean: applying binds you to
                nothing. Russian legal-aid sites are unambiguous. There is no liability for submitting a Gosuslugi
                application for SVO service and then not showing up at the voenkomat — until you have signed a contract with
                the Defense Ministry, no consequences arise. Because it's a voluntary expression of will, no legal
                consequences follow; there are no fines, and no one can force you to go — you simply come to the voenkomat
                and write a statement withdrawing. So the front door is frictionless <Word>
                    <Emphasis />
                    by design
                </Word> — costless to enter, costless to abandon — which is what lets them keep the funnel wide. The
                penalties don't live here.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 2 — The involuntary front door: a summons (повестка) appears in the registry.
                </Word> This is the "pre-commitment coercion" I meant, and it's a different legal universe from Stage 1. The
                instant the e-summons lands in the registry, the exit ban attaches automatically. As soon as an electronic
                summons enters the Registry, the first restriction is imposed automatically — the border is closed.
                Non-appearance then escalates in layers:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Emphasis />
                        Administrative:
                    </Word> the basic penalty for failing to appear is an administrative fine of 10,000–30,000 rubles under
                    Article 21.5 of the Administrative Code, plus automatic restrictive measures. After ~20 days the cascade
                    you already know kicks in — driving, vehicle/property registration, loans, self-employment status.
                </Line>
                <Line>
                    <Word>
                        <Emphasis />
                        Criminal:
                    </Word> only for proven willful evasion, not a single missed "data-update" visit. Liability under
                    Article 328 doesn't arise automatically or after a first violation — it requires repeated
                    non-appearance, absence of valid reasons, or proven intent to evade service. With proven intent to dodge
                    service, a case under Article 328 can bring up to 2 years of imprisonment. Two precisions that matter:
                    Article 328 speaks only of evading <Word>
                        <Emphasis />
                        service
                    </Word>, and does not cover failure to appear merely to update one's records; and it tops out at 2 years
                    because it's the <Word>
                        <Emphasis />
                        conscription
                    </Word> track (ages 18–30). The truly severe numbers below don't apply to the man who ignores an ad —
                    they apply to the man who's already inside.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 3 — Medical board (ВВК) and draft board.
                </Word> The fitness-category gate (А/Б/В/Г/Д), with standards being narrowed as we discussed. If you skip
                it, you're back under Stage 2's penalties. This isn't a separate offense; it's the filter, and it now lets
                through people it used to exempt.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 4 — Signing the contract. This is the threshold, and it is a one-way door.
                </Word> Up to the moment of signature you can still walk (Stage 1). The instant the contract takes effect
                you are a serviceman, and the exits nearly vanish. Russian lawyers describing men who signed and changed
                their minds spell it out: there are essentially no grounds to leave — you serve until the end of the
                mobilization period, after which you're discharged; the only exits are reaching the age limit, being found
                unfit by the medical commission, or a court sentence of imprisonment. Read that last clause carefully: under
                the current framework, <Word>
                    <Emphasis />
                    a prison sentence is one of the few legal ways out of the contract.
                </Word> That tells you how the gradient is built.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 5 — After signing, not reporting / leaving the unit (самовольное оставление части, Article 337).
                </Word> This is where the numbers jump, because the Sept 2022 amendments added mobilization-specific tiers.
                Unauthorized absence of more than 2 but not more than 10 days, by a conscript or contract soldier during
                mobilization, martial law, wartime, or armed conflict, is punishable by up to 5 years. Absence of more than
                10 days but under a month, in those same conditions, carries up to 7 years — and Article 337 was further
                tightened with a new subsection effective January 9, 2026 (Federal Law 534-FZ of December 29, 2025). Longer
                absences scale up from there. So leaving your unit for a week and a half is already a five-year exposure.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 6 — At the front, refusing orders / refusing to fight (неисполнение приказа, Article 332).
                </Word> Article 332 was expanded on September 24, 2022 (Federal Law 365-FZ) with new combat/mobilization
                subsections — refusal causing substantial harm to service interests carries up to 5 years, and the
                aggravated/group form carries 3 to 10 years. Alongside the statute there's documented informal coercion of
                refuseniks. Novaya Gazeta's reporting on "отказники" — servicemen who refuse to deploy — notes that after
                the September 2022 amendments the courts hardened sharply: suspended sentences became rare and fines
                effectively stopped being issued. (The reported holding of refusers in improvised detention and their
                assignment to assault units sits alongside this; I'd flag that as documented practice rather than statute,
                and can source it more tightly if you want it for the file.)
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Stage 7 — Fleeing service to get out for good (дезертирство, Article 338).
                </Word> The top of the gradient. Desertion — leaving the unit or failing to report with the aim of evading
                service entirely — carries up to 7 years; with a service weapon or by a group, up to 10; and committed
                during mobilization, martial law, wartime, or armed conflict, from 5 to 15 years (part 3, added by Federal
                Law 365-FZ of September 24, 2022).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    So the gradient, laid flat:
                </Word> 0 (abandon an application before signing) → 10–30k ruble fine + automatic border closure (ignore a
                summons) → up to 2 years (proven conscription evasion) → contract signed: only ways out are age, unfitness,
                or <Word>
                    <Emphasis />
                    prison
                </Word> → up to 5–7 years (leave the unit) → 3–10 years (refuse orders) → 5–15 years (desert).
            </Paragraph>
            <Paragraph>
                That shape is the measurable injustice, and a couple of features make it worse than the bare numbers:
            </Paragraph>
            <Paragraph>
                The "voluntariness" is real only at the single first step, and it's engineered to be costless precisely so
                the state can advertise the whole thing as voluntary. Every step after the summons or the signature is a
                ratchet that only turns one way.
            </Paragraph>
            <Paragraph>
                The two release valves a person would reach for — a medical exemption and physically leaving — are being
                narrowed and sealed <Word>
                    <Emphasis />
                    at the same time
                </Word> the criminal penalties are escalating. You can't be carved out by the ВВК as easily as before, and
                you increasingly can't cross the border. The catch-22 structure you've been documenting in the custody
                context has a direct military analogue here: the legal mechanisms that would let you out are withdrawn in
                the same motion that punishes you for not being in.
            </Paragraph>
            <Paragraph>
                And the practice hardened deliberately at a datable moment — the September 2022 package (365-FZ) is what
                converted these from sleepy peacetime articles into the live wartime regime, and the late-2025/early-2026
                amendments (534-FZ) show it's still tightening, not stabilizing.
            </Paragraph>
            <Paragraph>
                If this is headed anywhere near the file, the cleanest primary anchors are the consultant.ru / garant.ru
                texts of Articles 328, 332, 337, and 338 with the 365-FZ and 534-FZ amendment dates attached — those are the
                load-bearing citations, and I can pull the exact current wording of any of them rather than the paraphrase.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:06:07.956415Z"
        >
            <Origin>019e92bd-ad6a-769c-83a1-d469d2b5a250</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                "Stage 1 — The voluntary front door: applying online (Gosuslugi / mil.ru / the «служба по контракту» portal
                / a military "vacancy"). This is where your instinct was worth checking, and the answer is clean: applying
                binds you to nothing. Russian legal-aid sites are unambiguous. There is no liability for submitting a
                Gosuslugi application for SVO service and then not showing up at the voenkomat — until you have signed a
                contract with the Defense Ministry, no consequences arise. Because it's a voluntary expression of will, no
                legal consequences follow; there are no fines, and no one can force you to go — you simply come to the
                voenkomat and write a statement withdrawing. So the front door is frictionless by design — costless to
                enter, costless to abandon — which is what lets them keep the funnel wide. The penalties don't live here.
                <Word>
                    <Reference>https://pravoved.ru/question/4744330/</Reference>
                    Pravoved
                </Word><Word>
                    <Reference>https://dostupnoepravo.ru/questions/241205-podal-zayavlenie-na-gosuslugah-na-dobrovolnyy-ili-kontrakt-svo-no-pere</Reference>
                    Доступное Право
                </Word> Stage 2 — The involuntary front door: a summons (повестка) appears in the registry. This is the
                "pre-commitment coercion" I meant, and it's a different legal universe from Stage 1. The instant the
                e-summons lands in the registry, the exit ban attaches automatically. As soon as an electronic summons
                enters the Registry, the first restriction is imposed automatically — the border is closed. Non-appearance
                then escalates in layers: <Word>
                    <Reference>https://pomoshch-prizyvnikam.ru/blog/shtraf-za-neyavku-po-povestke-v-voenkomat/</Reference>
                    Помощь призывникам
                </Word>" - Ana is suspicious. She thinks Putin would put penalties. Applying electively doesn't trigger a
                summons like the involuntary case? What if you scheduled something and don't show? What is the purprose of
                the online step even?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:07:43.948343Z"
        >
            <Origin>019e92bd-ad6a-7478-8e2d-9bcc4e4fa5ba</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Ana's suspicion is worth taking seriously rather than waving off — the instinct that "Putin would put
                penalties" is the right prior for this system, and the interesting question is whether the penalties are
                actually absent here or just relocated. Let me check the specific things she's pointing at: does a voluntary
                application get you flagged or summoned, and what's the online step actually <Word>
                    <Emphasis />
                    for
                </Word>.
            </Paragraph>
            <Action>
                Searched the web for “подал заявку на контракт сво через госуслуги что дальше звонят приглашают в военкомат
                повестка”
            </Action>
            <Paragraph>
                Ana's prior is the correct one to hold for this system, and I want to engage it directly rather than just
                repeat "the lawyers say it's fine." Her instinct is right about the system's character; what the sources
                show is that the penalties aren't <Word>
                    <Emphasis />
                    absent
                </Word>, they're <Word>
                    <Emphasis />
                    relocated
                </Word> — and the place she's suspicious of (the in-person step) is exactly where the real exposure sits. So
                she's onto something true, even if it's not located at the click.
            </Paragraph>
            <Paragraph>Three precise answers.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Does applying electively trigger a summons?
                </Word> Not automatically, and not through the application itself — the contract/volunteer track (Gosuslugi
                or the regional portals) routes you to a <Word>
                    <Emphasis />
                    selection point
                </Word> (пункт отбора), which is a different channel from the conscription commission that issues повестки.
                No mechanism converts "I submitted a contract application" into "a summons appears in the registry." That
                part of the reassurance holds.
            </Paragraph>
            <Paragraph>
                But here is where Ana is right to be suspicious, and it's a real hole: the danger isn't the online step,
                it's <Word>
                    <Emphasis />
                    being physically in the building
                </Word>, and it only bites for a specific person — a draft-eligible man (18–30, conscription-liable, hasn't
                served). For him, walking into a voenkomat for any reason is the exposure. Russian legal-advice sites
                describe the maneuver plainly: if a conscript is invited by phone to "clarify his data," there's a real
                chance he'll be handed a call-up summons on the spot — a deliberate move that spares the voenkomat from
                having to track him down to serve it. So for a призывник, the quiet function of the friendly online "apply"
                button is partly to get his body through the door, where voluntary inquiry and conscription processing
                happen in the same rooms. For a man past conscription age, or who already served, or a reservist not
                currently being mobilized, that conversion risk doesn't apply and the voluntary application is what it says.
            </Paragraph>
            <Paragraph>
                So Ana's "Putin would put penalties" is correct about the regime and slightly off about <Word>
                    <Emphasis />
                    where
                </Word>. The system keeps the voluntary front door legally clean on purpose — penalizing volunteering would
                be self-defeating when the whole point is to widen the funnel — and concentrates the coercion at the
                involuntary channel (the summons) and at the moment of physical presence (conversion + the documented soft
                pressure, the men "lured into signing" with promises of serving as cooks or drivers). A penalty on the
                application would be crude; routing draft-eligible men into a building where they can be flipped is more
                efficient. That's not benevolence, it's design — which is the thing she's actually sensing.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What if you scheduled something and don't show?
                </Word> Depends entirely on whether what you "scheduled" is a повестка or not, and the line is bright:
            </Paragraph>
            <Paragraph>
                A self-made appointment at a selection point (a booking number, a запись) is not a summons. No legal duty
                attaches; not showing is nothing. A phone call from the voenkomat is also not a legal summons — formally,
                they are not allowed to call you in for call-up events by phone. The only instrument that creates a legal
                obligation to appear is a повестка. The duty to appear arises from the moment a summons is received — on
                paper or electronically — and even if you never got it in hand, once it's posted in the
                military-registration registry the obligation is already in force. So: scheduled a voluntary appointment or
                got a phone call and didn't show → no penalty. A повестка in the registry → the whole Stage-2 machinery
                applies. The trap is never the appointment; it's whether a summons exists.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What is the online step even for, then?
                </Word> Four things, and none of them is "to bind you":
            </Paragraph>
            <Paragraph>
                It's a funnel and a lead-capture tool — lower friction, collect your contact details, route you to a
                selection point faster. The Gosuslugi application is presented as the modern alternative to walking into the
                voenkomat — it speeds up processing, though final paperwork may still require appearing in person at the
                selection point. The Moscow portal's flow is literally "submit an application and come to the selection
                point," with a hotline to book. It enables the accelerated one-to-two-day signing for people who do show. It
                generates follow-up contact — they call and invite you (informational calls, no legal force). And it
                normalizes enlistment by making it feel like ordering any other government service.
            </Paragraph>
            <Paragraph>
                The deeper answer to Ana, though, is the part that should make her <Word>
                    <Emphasis />
                    more
                </Word> suspicious, not less: the reason the online step feels sinister is that it lives on the same portal
                — Gosuslugi — that also serves you a draft summons, a debt-collection flag, and now a travel restriction.
                The state has deliberately put the voluntary "join up" button, the involuntary "report or else" summons, and
                the coercive debt/registration machinery into one interface. The application is clean in isolation; the
                coercion is in the surrounding architecture it's embedded in. So her refusal to accept "it's harmless" at
                face value is the right epistemic stance — the harmlessness is local and engineered, and it's surrounded on
                all sides by the parts that aren't.
            </Paragraph>
            <Paragraph>
                If it would help to put this in front of Ana directly, I can render the three answers in Russian — and the
                one source worth her actually reading is the conversion-at-the-voenkomat point, since that's the mechanism
                her suspicion correctly predicted.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:09:46.019689Z"
        >
            <Origin>019e92c0-ffc6-7f1f-a589-8a36a1e3bdd6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Okay, but you can submit the application, get routed, not show up at all, and nothing happens? They don't
                make you say show up in person to void your application, at which point you are eligible for conscription?
                Ana sent me some evidence of people being sent to war from Moscow in very poor health condition so I
                question whether you can see the extent of what is actually true. Remember, Russia is media controlled
                heavily, so it's hard for you to find what's true and real. Please report sources so we understand where
                your guess comes from
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:11:48.620136Z"
        >
            <Origin>019e92c0-ffc6-743b-927b-31dda192edd0</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                This is the right challenge, and I want to separate two things I may have blurred: what the <Word>
                    <Emphasis />
                    law and lawyers say
                </Word> (which I can source) versus what <Word>
                    <Emphasis />
                    actually happens to people
                </Word> (which, as you say, the censorship makes genuinely hard to see). Let me verify the narrow mechanism
                and then be straight about the limits of my visibility.
            </Paragraph>
            <Action>
                Searched the web for “подал заявление на контракт не явился в военкомат обязан ли отозвать последствия 2026”
            </Action>
            <Action>
                Searched the web for “Moscow conscripts sent to war serious illness disabled 2026 Mediazona Verstka
                reporting”
            </Action>
            <Paragraph>
                You're right to push, and you've caught me doing something this project specifically warns against: I stated
                the <Word>
                    <Emphasis />
                    legal framework
                </Word> as though it were <Word>
                    <Emphasis />
                    reality
                </Word>. Those are not the same thing in Russia, and conflating them is exactly the error the whole
                "different priors" premise exists to prevent. Let me correct it and be explicit about what I can and can't
                actually see.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The narrow mechanism, as far as the law and lawyers describe it.
                </Word> On the specific act — submit a voluntary contract application, get routed, never show up — the
                Russian legal-aid consensus from last round was that you are <Word>
                    <Emphasis />
                    not
                </Word> required to appear in order to void it. The advice was literally "do nothing"; withdrawal in person
                is optional, not mandatory. The contract is the only legal trigger, and an unsigned application creates no
                duty to appear. By contrast, once you've actually <Word>
                    <Emphasis />
                    signed
                </Word>, the picture flips hard: lawyers say you generally cannot "just withdraw" without consequences — the
                person must urgently go in person, file a written statement, and get a lawyer, the faster the better. So the
                asymmetry I described holds <Word>
                    <Emphasis />
                    at the level of legal text
                </Word>: ghosting an unsigned application appears genuinely consequence-free; signing is the cage.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    But here is the correction you're owed.
                </Word> "The law says no penalty" is precisely the claim this project knows not to trust at face value,
                because the same system that says that also does this: in Moscow, conscripts trying to avoid service have
                been locked inside assembly points and bused to military units at night; one man with grounds for medical
                exemption was detained twice by security forces, taken to Moscow, dressed in uniform, made to sign
                documents, and sent to a unit — while those who refused to put on the uniform were released. So for a <Word>
                    <Emphasis />
                    draft-eligible
                </Word> man (the призывник, 18–30, hasn't served), the honest statement is: ghosting the <Word>
                    <Emphasis />
                    contract application
                </Word> is one thing, but he is exposed through the entirely separate <Word>
                    <Emphasis />
                    conscription
                </Word> machinery regardless of whether he ever touched the contract portal — and that machinery is
                documented to be physical, coercive, and indifferent to the paper rules. The "nothing happens" I gave you is
                true only for the narrow voluntary act, and I should not have let it imply a draft-eligible man is safe. He
                isn't, just not via that door.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On Ana's evidence — she is not exaggerating, and I can now show you the mechanism, with sources.
                </Word> This is the part where her ground-level information is probably <Word>
                    <Emphasis />
                    better
                </Word> than my search results, and I want to say that plainly. What she's seeing has a documented legal
                cause: amendments to the government's Regulation on Military Medical Expertise, adopted in August 2025 and
                effective September, downgraded a range of psychiatric diagnoses from full unfitness to limited fitness —
                schizophrenia, schizoaffective and other psychotic disorders, severe personality disorders no longer
                automatically exclude a person, and chronic alcoholism and alcohol-induced psychoses were moved from "unfit"
                to "fit with minor restrictions." And specifically in Moscow, which is what she's describing: according to
                Verstka, Moscow's recruitment is down about 25%, quality is deteriorating, rejections have dropped
                threefold, and sources say only people registered with psychiatric or drug-treatment clinics, those with
                HIV, or those accused of serious crimes are still being screened out. The downstream reality: Verstka,
                citing medical records and interviews with soldiers and relatives, documented servicemen taken from
                psychiatric hospitals by military police, re-examined, and sent to assault units — including a soldier with
                dissociative identity disorder and multiple suicide attempts. And from outside Russia: The Telegraph, given
                research by sources inside the military, detailed cases of intellectually disabled men sent to the front,
                including one classified "Category A" — fit — by a prison medical commission despite a lifelong intellectual
                disability, issued an ID listing him as a "driver" though he couldn't drive, and killed at the front.
                Notably, even a pro-war source admits it: the Z-blogger Anastasia Kashevarova described newly contracted
                soldiers showing signs of chronic alcohol-related brain damage. When the regime's <Word>
                    <Emphasis />
                    own
                </Word> side is acknowledging it, that's a strong signal it's real and not just adversarial framing.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Now the epistemics you asked me to be honest about — where my picture comes from and why it's limited.
                </Word> Look at the bylines above: Verstka, Mediazona, Astra, The Telegraph citing Ukrainian military
                sources. Every one of those is either an exile outlet the Kremlin has branded a "foreign agent" or
                "undesirable," or a foreign/adversarial source. That is not incidental — it's the entire reason I can see
                <Word>
                    <Emphasis />
                    anything
                </Word> on this. Russian state media does not report ill men sent to die; it reports the opposite, so its
                output is worthless to me as evidence except as a measure of what's being denied. Which means:
            </Paragraph>
            <Paragraph>
                My visibility is structurally a <Word>
                    <Emphasis />
                    floor, not a ceiling
                </Word>. Every case I can cite is one where a relative was desperate and brave enough to hand documents to a
                banned outlet. The cases that don't surface — because the family is afraid, or doesn't know an outlet, or
                the outlet got raided — are invisible to me by construction. Novaya Gazeta's Moscow office was raided for
                thirteen hours in April 2026 and an investigative journalist detained. So the pipeline that feeds me is
                actively being throttled. The true extent is necessarily larger than what I can document, and I cannot put a
                number on it. Absence of evidence here is not evidence of absence — it's evidence of censorship working.
            </Paragraph>
            <Paragraph>
                My sources also have their own slant, and I should own that too: exile and Ukrainian outlets have an
                incentive to portray Russia as desperate and brutal. So I'm triangulating between a state that denies
                everything and adversaries who emphasize the worst. Where I'm most confident is the <Word>
                    <Emphasis />
                    legal mechanism
                </Word> — the August 2025 medical-fitness downgrade is a documented amendment, not an anecdote, and it's the
                thing that makes Ana's observation not just true but <Word>
                    <Emphasis />
                    predictable
                </Word>. Where I'm fuzziest is the <Word>
                    <Emphasis />
                    scale
                </Word> of how often it's applied, because that's exactly what the censorship hides.
            </Paragraph>
            <Paragraph>
                So the honest bottom line: on the narrow legal mechanism, trust the framework but not as a guarantee about
                any real person. On the ill-and-disabled-sent-to-war question, <Word>
                    <Bold />
                    trust Ana over me where she has direct evidence
                </Word> — her proximity is a better instrument than my filtered, throttled, adversarially-sourced search,
                and what I found corroborates her rather than the reverse. My role here is to confirm the legal scaffolding
                underneath what she's seeing and to be clear that I'm seeing the floor, not the whole building.
            </Paragraph>
            <Paragraph>
                If you want, I can pull the actual August 2025 amendment to the Regulation on Military Medical Expertise
                (Постановление о военно-врачебной экспертизе) — that's the load-bearing primary document under the whole
                "psychiatric diagnoses no longer exempt" claim, and having its real text would let you and Ana judge the
                scope yourselves rather than through Verstka's summary or mine.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:14:30.762209Z"
        >
            <Origin>019e92c5-58e0-7248-b4f2-d90809b8c5aa</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                "This is the right challenge, and I want to separate two things I may have blurred: what the law and lawyers
                say (which I can source) versus what actually happens to people" - yes this is a very good observation. It
                doesn't necessarily mean you have access to what happens in practice, but at least you know to check if
                anecodal evidence from relatively trustworthy sources is consistent with the legal narrative of what is
                supposed to happen. I am just trying to imagine a case - A young man signs up, maybe learns more and gets
                scared, and so he just decides to ignore what he did and never responds to the government. Does the Russian
                goverment just shrug and stop harrassing him? Or is the application a cause for a necessary step to show up
                somewhere in person, whether you want to withdraw or not. YOu say the law says no penalty. You say lawyers
                might say not to show up. But then you say he is exposed to the conscription engine, and that pathway has
                some real scary anecdotes. Am I reading you right?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:16:23.350846Z"
        >
            <Origin>019e92c5-58e0-7ee5-a037-722f5a18275f</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're reading me <Word>
                    <Emphasis />
                    almost
                </Word> right, and the place where you're slightly off is the part worth getting exactly straight — because
                it changes the answer. Let me check one more thing first: whether there's any documented case of a voluntary
                applicant actually being pursued, so I'm not just reasoning from the statute.
            </Paragraph>
            <Action>
                Searched the web for “подал заявку контракт сво потом игнорировал звонят преследуют приходят повестка
                доброволец передумал”
            </Action>
            <Paragraph>
                Yes — you're reading me right, with one correction that actually matters, and your refinement of the
                epistemic point is exactly the right frame: knowing the legal narrative doesn't give me practice, but it
                gives me a <Word>
                    <Emphasis />
                    consistency check
                </Word> to run anecdotes against. So let me run your specific case through it, because the sources let me be
                unusually precise about it.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Your case: young man applies online, gets scared, ignores everything.
                </Word> Here's what the mechanism actually is, step by step.
            </Paragraph>
            <Paragraph>
                The application is, legally, just a candidacy submission. A Russian lawyer answering this exact scenario — a
                frightened young man who filled out the Gosuslugi volunteer contract and wants to know if a повестка is
                coming — told him plainly that he had merely submitted an application to be <Word>
                    <Emphasis />
                    considered
                </Word> as a candidate for contract service. Not a contract, not an obligation. So no, the application is
                not a binding act.
            </Paragraph>
            <Paragraph>
                Applying does generate a summons-shaped thing, and this is where your "necessary step to show up" worry has
                teeth — but it resolves in your favor. When you apply through Gosuslugi, a notification of the date to
                appear at the voenkomat arrives within about two days. So he <Word>
                    <Emphasis />
                    will
                </Word> get a "come in on this date" message. The critical point: that is an appointment notice for the
                voluntary process, <Word>
                    <Bold />
                    not
                </Word> a conscription повестка, and it does not carry the binding force of one. The thing that creates a
                legal duty to appear is a proper призывная повестка in the registry — not an invitation generated by your
                own application.
            </Paragraph>
            <Paragraph>
                He is not required to appear in person to withdraw. An anti-mobilization legal-instruction project spells
                out the safe procedure: you can still change your mind without consequences — write a statement withdrawing
                the contract application, explain you've reconsidered, and send it both through Gosuslugi and on paper,
                ideally with delivery confirmation. That's a <Word>
                    <Emphasis />
                    remote
                </Word> withdrawal. So the answer to "does the application force him to show up somewhere, want to or not?"
                is no — he can either formally withdraw from his couch, or, per the other lawyers, do nothing at all.
            </Paragraph>
            <Paragraph>
                So on the narrow question: <Word>
                    <Bold />
                    for the application itself, yes, the government effectively shrugs.
                </Word> Annoying calls, maybe; legal consequence, no. And ignoring calls is also free, because a phone call
                has no legal force.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Now the correction to your reading — and it's the important half.
                </Word> You framed it as "he's exposed to the conscription engine &#91;via the application&#93;." The
                precise version is: the application is <Word>
                    <Bold />
                    not the bridge
                </Word> to that engine. His conscription exposure exists <Word>
                    <Emphasis />
                    independently
                </Word> and is determined by his registration status, not by whether he clicked apply. Which splits your
                case in two:
            </Paragraph>
            <Paragraph>
                If he's <Word>
                    <Emphasis />
                    not
                </Word> draft-eligible — over 30, or already served and not currently being mobilized — ignoring the
                application is genuinely the end of it. The conscription engine isn't pointed at him, and the application
                didn't point it at him. Government shrugs.
            </Paragraph>
            <Paragraph>
                If he <Word>
                    <Emphasis />
                    is
                </Word> draft-eligible (18–30, hasn't served), the danger was always there and the application didn't
                legally create it — but two practical channels connect his voluntary flirtation to the scary engine:
            </Paragraph>
            <Paragraph>
                The escalation-via-pestering channel. If he ignores the voenkomat's calls, they may then bring him an
                "official" повестка. Once <Word>
                    <Emphasis />
                    that
                </Word> lands in the registry, he's in the binding conscription track — and a quota-pressured voenkomat now
                has his fresh contact data and evidence he was willing. The application didn't legally summon him, but it
                plausibly raised his salience. I'd flag that last clause as inference, not documented fact: I can't source
                "applying gets you targeted," and given the censorship I wouldn't see it if it were happening. It's a
                reasonable read of a bureaucracy under quota pressure, nothing more.
            </Paragraph>
            <Paragraph>
                The illegal-status channel, which is the genuinely alarming tail. The same instruction project exists partly
                because the state sometimes <Word>
                    <Emphasis />
                    asserts
                </Word> serviceman status on people who never validly signed. Its advice in that situation: file a complaint
                with the military prosecutor about unlawful assignment of serviceman status, and refuse to take a weapon,
                undergo training, or accept pay — to demonstrate the contract is illegitimate. The fact that someone had to
                write instructions for "what to do when they treat you as enlisted though you didn't enlist" is itself the
                evidence that the clean rule — "no obligation until <Word>
                    <Emphasis />
                    you
                </Word> sign" — can be overridden in practice by a state that simply acts as if you signed. That's the
                scenario where your instinct, and Ana's, are most vindicated.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    So, tightening your sentence:
                </Word> law says no penalty <Word>
                    <Emphasis />
                    for the application
                </Word> — true. Lawyers say a draft-eligible man is safer not showing up — true, because in-person presence
                is the conversion point, not because the application compels it. He's exposed to the conscription engine —
                true, but that exposure is <Word>
                    <Emphasis />
                    parallel
                </Word>, not <Word>
                    <Emphasis />
                    caused by
                </Word> the application, and it bites only if he's draft-eligible. The scary anecdotes live in that parallel
                engine (roundups, ill men sent), plus the illegal-status tail. The voluntary door stays clean; the danger is
                the involuntary machinery it sits next to and can spill you into.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On sources and their limits, since you asked me to keep flagging this:
                </Word> the load-bearing claims above come from Russian legal-aid Q&amp;A sites (pravoved, harant, gogov)
                and one anti-mobilization activist legal-instruction project (peaceplea). The first group describes the law
                and standard advice — reliable for "what's supposed to happen," and they have no incentive to understate
                state power, so their "no penalty before signature" is credible. The activist site is oriented toward
                helping people resist, so it will surface the coercive edge cases; I'm using it as evidence that the
                illegal-status practice <Word>
                    <Emphasis />
                    exists and recurs
                </Word> (you don't write a how-to for a non-problem), not as a measure of how common it is. What none of
                these can give me is frequency — how often a voluntary applicant actually gets pursued, or gets hit with
                illegal status. That number is exactly what an opaque, censored system hides, so treat the tail risks as
                confirmed-to-exist and unknown-in-scale. If Ana has heard of a concrete case of someone pursued after merely
                applying, that's worth more than my inability to find one.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:19:11.198767Z"
        >
            <Origin>019e92c9-a01b-7606-9355-1deb39f9d96f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Okay this is good. My last attempt to get clarity:</Paragraph>
            <Paragraph>
                "and that it can be terminated through a report to the appropriate authority." - you start talking about
                ways appearing in any system as draft eligible and potentially interested can be problematic. But I want to
                flag this. You said this only needs to be done to be extra careful. But if not done, you are then
                permenantly in the system as someone who has applied for service and hasn't chanegd their stance. That must
                have consequences on how you are treated - the phone calls and alerts etc
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:20:42.372158Z"
        >
            <Origin>019e92c9-a01b-759f-b63a-aff9f5a514b0</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                This is a real distinction and you've caught a place where "extra caution" undersold it. Let me check
                whether an un-withdrawn application actually persists as a live flag or quietly lapses, because that's the
                crux of your point.
            </Paragraph>
            <Action>
                Searched the web for “заявка на контракт сво не отозвал срок действия остается в базе военкомат продолжают
                звонить кандидат”
            </Action>
            <Paragraph>
                You've caught me being too soft, and you're right — let me correct it cleanly, because "extra caution" was
                the wrong characterization and your reasoning is sound.
            </Paragraph>
            <Paragraph>
                The accurate version: an un-withdrawn application is <Word>
                    <Bold />
                    not
                </Word> a neutral non-event that the system forgets. It's a logged, standing expression of willingness
                sitting in the recruitment database with your data attached. I have no source showing it auto-expires, and I
                shouldn't have implied withdrawing is merely belt-and-suspenders. The honest structure is that you have two
                genuinely different states — "applied, never retracted" versus "applied, formally retracted with proof" —
                and they are not treated the same.
            </Paragraph>
            <Paragraph>Here's the distinction, marked by what I can actually source versus what I'm inferring.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The record persists, and it's the basis for contact.
                </Word> The application is what puts you in the funnel: submitting through Gosuslugi generates a notice to
                appear at the voenkomat within about two days, and the whole apparatus is built to follow up on candidates —
                calls, invitations, alerts. An open "willing candidate" record is precisely the rationale for that outreach.
                So leaving it standing does have a consequence on how you're treated: you stay a live lead, and the
                pestering has a justification. That's not "nothing" — you were right.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What withdrawal actually does is close the flag and create counter-evidence — not just calm your nerves.
                </Word> The reason the activist legal guidance treats formal withdrawal as worth the trouble is documentary,
                not emotional. A person becomes a contract serviceman only when the unit commander signs the contract;
                before that he is not military — and if a selection point claims it has signing authority, that's false,
                because only the unit commander holds it, so a contract signed by the wrong person can be challenged. The
                point of putting your retraction in writing (through Gosuslugi and on paper, with delivery proof) is to
                manufacture a record that your stance changed — so that the standing "he volunteered" fact can't later be
                pointed to, including in the illegal-status-assertion scenario we discussed. So withdrawal converts you from
                "willingness on file, unretracted" to "willingness on file, formally revoked, with evidence." That
                difference is real and it favors withdrawing.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Where I have to stop being confident:
                </Word> I could not find a source on how <Word>
                    <Emphasis />
                    long
                </Word> an un-withdrawn candidacy stays live, whether it lapses on its own, or how aggressively an open
                application is pursued over weeks and months. I'd treat "permanently in the system" as probably-true on
                structural logic (no evidence of expiry, and the data is retained) but unconfirmed as to intensity. The
                frequency and force of the follow-up is exactly the operational detail that isn't well documented — partly
                mundane, partly censored — so I can tell you the flag exists and rationalizes contact, but not how hard they
                actually chase it.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Tying it to the draft-eligible man specifically:
                </Word> for him, the standing un-retracted willingness is the worst version of the open flag, because it's
                the thing that can be weaponized. The legal-penalty answer is still "none from the application." But the
                <Word>
                    <Emphasis />
                    treatment
                </Word> answer is what you said: he remains a flagged willing candidate, generating contact, with an
                unretracted hook on file — and for someone the conscription engine is already pointed at, leaving that hook
                standing is strictly worse than spending the twenty minutes to revoke it on paper. So your instinct
                overrides my earlier framing: withdrawal isn't caution, it's the act that closes a door you'd otherwise
                leave open behind you.
            </Paragraph>
            <Paragraph>
                The cleanest thing I could do next, if it's useful, is reconstruct the exact withdrawal procedure as a short
                checklist — what document, sent through which two channels, with what proof of delivery — drawn from the
                activist legal guidance, so it's concrete rather than "write a statement." That's the practical artifact
                under all of this.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:22:59.619178Z"
        >
            <Origin>019e92cd-1cf0-7785-a5dc-f7dda4979862</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Yeah curious what the withdrawal procedure is and if it requires in person appearance</Paragraph>
        </Message>
        <Message
            at="2026-06-04T13:24:35.806844Z"
        >
            <Origin>019e92cd-1cf1-774b-867b-bb4ebb80d8e2</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Here's the practical artifact. First the short answer to your specific question: <Word>
                    <Bold />
                    no, it does not require showing up in person
                </Word> — the procedure is deliberately built to be done remotely, which is the whole point for a
                draft-eligible man. Let me verify the steps against a second source before I lay it out as a checklist.
            </Paragraph>
            <Action>
                Searched the web for “как отозвать заявление на контракт военная служба заявление об отзыве военкомат
                заказное письмо опись доверенность”
            </Action>
            <Paragraph>
                Confirmed against several Russian legal-aid sources, and the direct answer holds: <Word>
                    <Bold />
                    withdrawal does not require appearing in person
                </Word> — there are remote channels built for exactly this. But the second source surfaced a wrinkle that
                actually reinforces your last point, so I'll give you the checklist and then the honest divergence.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What you're filing.
                </Word> A written withdrawal statement (заявление об отзыве) addressed to the military commissar (военный
                комиссар), citing the original application's number, stating you've reconsidered and do not wish to conclude
                a contract. That's the instrument; the rest is just how you deliver it and prove you did.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The channels — pick one, ideally do two for redundancy:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Emphasis />
                        Gosuslugi, electronically.
                    </Word> Open "My Applications" (Мои заявления), select the one, and hit cancel/withdraw
                    (Отменить/Отозвать). Caveat: this button isn't always present — one applicant reported he couldn't
                    cancel his there — so don't rely on it alone.
                </Line>
                <Line>
                    <Word>
                        <Emphasis />
                        Registered/valuable mail — the strongest remote option.
                    </Word> Send the withdrawal by valuable letter (ценное письмо) with an inventory of contents (опись
                    вложения); one copy of the statement is sufficient by this route. Add a delivery confirmation
                    (уведомление о вручении). This creates a dated, independent paper trail without you setting foot
                    anywhere — which is the whole point for a draft-eligible man.
                </Line>
                <Line>
                    <Word>
                        <Emphasis />
                        Via a representative with notarized power of attorney.
                    </Word> A representative acting under a notarized power of attorney can file it at the voenkomat's
                    office (канцелярия) in two copies — they keep one, the other is returned to you stamped with an incoming
                    number. Setting up that power of attorney for a trusted person in advance is specifically recommended so
                    you can deal with the voenkomat through a representative rather than in person.
                </Line>
                <Line>
                    <Word>
                        <Emphasis />
                        (In person, at the voenkomat office or an MFC.)
                    </Word> You can also submit it in person or through a representative at an MFC with your passport, and
                    the operator forwards it. This works but it's the exposure you're trying to avoid, so it's the fallback,
                    not the recommendation.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Best practice across all of them:
                </Word> file before the appearance date in your notification; keep your stamped copy or your mail receipt
                and inventory as proof; and send through two channels (Gosuslugi plus valuable mail) so you have redundancy
                if one is "lost." There are no fines, because the law doesn't oblige you to sign before the contract is
                actually concluded.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Now the divergence that backs up what you said last message.
                </Word> The lawyers do not fully agree, and I'd rather show you the split than hand you the comfortable
                version. The majority view is the one I gave earlier: an unsigned candidacy isn't binding and at that stage
                you can simply not appear in response to the invitation, with no liability established for it. But at least
                one practitioner takes the harder line you intuited: a signed <Word>
                    <Emphasis />
                    application
                </Word> for voluntary contract service produces legally significant consequences, simply not appearing does
                not withdraw the application and could be characterized as evasion, so you must file a written withdrawal
                addressed to the commissar before the appearance date. That same lawyer also affirms the underlying reality
                — your signature on the volunteer application is an expression of intent, not the final legal fact of
                concluding a contract.
            </Paragraph>
            <Paragraph>
                So your correction lands: ghosting is the optimistic reading, and there's a real, defensible lawyerly
                position that an un-withdrawn application <Word>
                    <Emphasis />
                    stands
                </Word> and shouldn't be left to silence — which is precisely why affirmatively withdrawing is the safe
                move, not mere caution. The two states genuinely differ, and one credible reading even frames the
                un-withdrawn one as carrying evasion exposure.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    One meta-observation worth keeping.
                </Word> Notice that I assembled this off-ramp from civilian legal-aid Q&amp;A and an anti-mobilization
                activist guide — not from a clean official "how to withdraw your application" page, because there
                essentially isn't a prominent one. The state built a two-day, one-click, multi-channel <Word>
                    <Emphasis />
                    on-ramp
                </Word> and left the <Word>
                    <Emphasis />
                    off-ramp
                </Word> to be reconstructed by lawyers and activists. That asymmetry — frictionless to enter,
                you-figure-it-out to leave — is the same architecture we've been tracing all along, just at the level of
                which procedures the system bothers to make easy.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T06:43:07.648255Z"
        >
            <Origin>019e9685-75c0-718b-80d4-b2a69daeb939</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Клод, ты можешь на русском языке дать мне саммари (подробное, детальное) того, что ты ответил Дагу на все
                его вопросы по этой теме? я хочу прочитать весь чат, но это слишком долго. Помоги мне понять, оч ем вы
                говрили с фактами (мне хотелось бы узнать реальность РФ по призыву на военную службу), но при этом не чиатьь
                весь чат
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T06:46:23.108244Z"
        >
            <Origin>019e9685-75c0-776a-8856-469bcf6043a3</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Конечно, Ана. Ниже подробное саммари всего, что мы разбирали с Дагом, по фактам. Сразу главная мысль,
                которая проходит через весь разговор: нужно различать две вещи. Первое, что говорит закон и что советуют
                юристы. Второе, что происходит с людьми на самом деле. В России это не одно и то же, и в конце я честно
                напишу, что из этого я реально могу видеть, а что скрыто цензурой.
            </Paragraph>
            <Heading>1. Вероятна ли новая мобилизация</Heading>
            <Paragraph>
                Открытой массовой мобилизации, как в сентябре 2022 года, Кремль старается избегать. Причина политическая:
                тогда были очереди на границах, протесты, массовый отъезд мужчин. Поэтому вопрос стоит не «будет ли вторая
                такая мобилизация», а «сколько идёт скрытой мобилизации и через какие каналы».
            </Paragraph>
            <Paragraph>
                Скрытая мобилизация уже идёт и усиливается. В декабре 2025 года был подписан указ о призыве резервистов на
                «сборы» 2026 года. Аналитики (ISW) называют это новым этапом скрытой мобилизации, причём две части указа
                засекречены, чтобы спрятать численность. С начала 2026 года военкоматы чаще рассылают повестки резервистам,
                часто под видом «уточнения данных».
            </Paragraph>
            <Paragraph>
                Сценарии на 2026 год обсуждаются такие. Минимальный: продолжение скрытой мобилизации около 200 тысяч.
                Возобновлённая «частичная»: примерно до 400 тысяч дополнительно. Полная: теоретически миллионы. Важная
                деталь фона: с 2026 года призыв стал круглогодичным, военкоматы и медкомиссии работают непрерывно, а не
                двумя сезонами.
            </Paragraph>
            <Heading>2. Добровольцы или принуждение, и можно ли это измерить</Heading>
            <Paragraph>
                Твоя интуиция и подозрительность здесь полностью оправданы. Точное число «добровольно» против «по
                принуждению» получить нельзя, и сама невозможность это число получить и есть ответ.
            </Paragraph>
            <Paragraph>
                Известна общая цифра: за 2025 год около 417 тысяч контрактников по официальным заявлениям, и около 407 тысяч
                по независимой оценке iStories на основе бюджетных расходов. Но почти все они оформлены как «добровольные»
                контракты. Отдельной графы «по принуждению» в статистике не существует, потому что принуждение спрятано
                внутри формы добровольного контракта.
            </Paragraph>
            <Paragraph>
                Чистый процент посчитать нельзя, но можно оценить объём принуждения по самой машине, которую государство
                строит, чтобы производить «добровольцев». Признаки такие:
            </Paragraph>
            <Paragraph>
                Огромные выплаты как сигнал. Десятки регионов летом 2025 года давали разовые бонусы выше 2 миллионов рублей,
                в Москве и Туле около 2,6 миллиона. Когда за место приходится платить кратно годовому доходу региона,
                покупают согласие, а не энтузиазм.
            </Paragraph>
            <Paragraph>
                Прямые программы принуждения, которые можно сосчитать. В феврале 2026 года региональным и муниципальным
                органам поручили составлять списки «добровольцев» прежде всего из должников по ЖКХ. Если должник женщина, в
                список добавляют мужчин-родственников, чтобы давить на них прощением долга. Министерству образования
                отдельно поручили готовить к подписанию контрактов не менее 2 процентов студентов.
            </Paragraph>
            <Paragraph>
                Корпоративные квоты. Компании с числом сотрудников больше 150 втягивают в составление списков кандидатов. В
                Рязанской области губернаторское распоряжение требовало выдвинуть от 2 до 5 работников в зависимости от
                размера фирмы.
            </Paragraph>
            <Paragraph>
                Подневольные категории. Набор расширили на осуждённых и на подследственных в СИЗО, а на срочников (которых
                по закону нельзя отправлять на Украину) командиры давят, чтобы те подписали контракт.
            </Paragraph>
            <Paragraph>
                Вывод по методу: не стоит искать «процент принуждённых». Лучше читать саму инфраструктуру принуждения как
                меру того, насколько не хватает настоящих добровольцев. Списки должников и корпоративные квоты это прямое
                доказательство, что предельного, последнего рекрута уже не вербуют, а изготавливают.
            </Paragraph>
            <Heading>3. Онлайн-запись: что это такое и зачем</Heading>
            <Paragraph>
                Это была важная тема. Записаться онлайн полностью нельзя, онлайн это только подача заявки и выражение
                интереса (Госуслуги, сайт Минобороны, региональные порталы). Завершить нельзя без личной явки: нужно прийти
                в пункт отбора, пройти медкомиссию и подписать контракт. Рекламируют ускоренный путь за один-два дня.
            </Paragraph>
            <Paragraph>
                Отдельно надо понимать: Госуслуги это ещё и канал доставки электронных повесток. Это другая, принудительная
                система, не то же самое, что «запись добровольцем». Их легко перепутать, потому что они живут на одном
                портале, и в этом часть ощущения, что всё это подозрительно.
            </Paragraph>
            <Paragraph>
                Зачем нужен онлайн-этап. Это воронка и сбор контактов: меньше трения, быстрее обработка, маршрут в пункт
                отбора. Это ускоренное подписание для тех, кто пришёл. Это повод для последующих звонков и приглашений. И
                это нормализация, запись выглядит как заказ обычной госуслуги.
            </Paragraph>
            <Heading>4. Медкомиссия, категории годности и реальность с больными людьми</Heading>
            <Paragraph>
                Это для тебя ключевой раздел, потому что то, что ты прислала Дагу про больных людей из Москвы,
                подтверждается. Ты не преувеличиваешь.
            </Paragraph>
            <Paragraph>
                Формально система годности нормальная, как в любой армии. Пять категорий: А означает годен, Б годен с
                незначительными ограничениями, В ограниченно годен (запас), Г временно не годен, Д не годен. Категории
                присваивают по «Расписанию болезней».
            </Paragraph>
            <Paragraph>
                Но стандарты сужают под давлением войны. Минобороны предлагает переквалифицировать гипертонию первой стадии,
                астму, ожирение, некоторые случаи сифилиса в сторону «годен», прямо ссылаясь на «опыт СВО». Самое важное: в
                августе 2025 года приняли поправки в Положение о военно-врачебной экспертизе (вступили в силу в сентябре).
                Шизофрения, шизоаффективные и другие психотические расстройства, тяжёлые расстройства личности больше не
                дают автоматического освобождения, а хронический алкоголизм и алкогольные психозы перевели из «не годен» в
                «годен с ограничениями».
            </Paragraph>
            <Paragraph>
                По Москве конкретно. По данным «Вёрстки», набор упал примерно на 25 процентов, качество ухудшается, отказы
                сократились втрое, и отсеивают только тех, кто состоит на учёте в психоневрологических или наркологических
                диспансерах, людей с ВИЧ и обвиняемых в тяжких преступлениях.
            </Paragraph>
            <Paragraph>
                Что происходит дальше. «Вёрстка» по медицинским документам и интервью задокументировала, как военнослужащих
                забирают из психиатрических больниц военной полицией, переосвидетельствуют и отправляют в штурмовые
                подразделения, включая человека с диссоциативным расстройством идентичности и попытками суицида. The
                Telegraph описал случаи отправки на фронт людей с умственной отсталостью, в том числе человека, которому
                тюремная медкомиссия поставила категорию А, записала в военном билете «водителем», хотя он не умел водить, и
                который погиб. Даже Z-блогер признала, что у новых контрактников видны признаки алкогольного поражения
                мозга. Когда это признаёт сторона самого режима, это сильный сигнал, что это правда.
            </Paragraph>
            <Paragraph>
                Есть ещё практика «реабилитационных» или «сводных» полков, где раненых переосвидетельствуют как годных и
                возвращают на фронт.
            </Paragraph>
            <Heading>5. Запрет на выезд: узкий и широкий</Heading>
            <Paragraph>
                Узкий запрет. В момент, когда электронная повестка попадает в реестр, автоматически вводится запрет на выезд
                за границу. Примерно через 20 дней включается каскад ограничений: нельзя водить машину, регистрировать ИП и
                самозанятость, брать кредиты, позже сделки с недвижимостью.
            </Paragraph>
            <Paragraph>
                Широкий запрет. Это то, о чём изначально спрашивал Даг. По постановлению правительства от сентября 2025 года
                все военнообязанные мужчины от 18 до 65 лет, стоящие на воинском учёте, теперь должны получать разрешение
                военкомата на выезд за границу, и в нём могут отказать без объяснения причин. Это качественный скачок: от
                «тебя блокируют, когда повестка тебя назвала» к «всё военнообязанное мужское население по умолчанию не может
                выехать без разрешения».
            </Paragraph>
            <Paragraph>
                Честная оговорка по источникам. Самую широкую формулировку («все резервисты нуждаются в разрешении») я нашёл
                в правозащитном анализе со ссылкой на постановление и на «Новую газету Европа», а не в заголовке самой
                «Медузы». То, что подтверждает «Медуза» на английском, более осторожно: правоприменение неровное, сообщений
                о тех, кого реально остановили на границе, меньше, чем рассказов о тех, кто уехал, несмотря на уведомление о
                запрете. То есть закон на бумаге жёсткий, а исполнение пока неровное и ужесточающееся.
            </Paragraph>
            <Heading>6. Конвейер от А до Я: что грозит на каждом этапе</Heading>
            <Paragraph>
                Главный факт: наказание за выход почти нулевое у добровольной входной двери и доходит до пятнадцати лет в
                конце, и параллельно перекрывают выезд из страны. Эта асимметрия и есть весь замысел.
            </Paragraph>
            <Paragraph>Этап 0. Воинский учёт. Базовый статус. Именно на нём держится широкий запрет на выезд.</Paragraph>
            <Paragraph>
                Этап 1. Добровольная онлайн-заявка. До подписания контракта она ни к чему не обязывает. Штрафов нет, никто
                не может заставить, можно либо ничего не делать, либо отозвать. Здесь наказаний нет, и это сделано
                намеренно, чтобы воронка оставалась широкой.
            </Paragraph>
            <Paragraph>
                Этап 2. Повестка в реестре. Это уже другой правовой мир. Граница закрывается автоматически. За неявку
                административный штраф от 10 до 30 тысяч рублей (статья 21.5 КоАП) плюс каскад ограничений. Уголовная
                ответственность (статья 328) только за доказанное умышленное уклонение, до 2 лет, и это касается срочного
                призыва (18-30 лет), а не мобилизации.
            </Paragraph>
            <Paragraph>
                Этап 3. Медкомиссия (ВВК). Фильтр годности, который сейчас пропускает тех, кого раньше освобождал.
            </Paragraph>
            <Paragraph>
                Этап 4. Подписание контракта. Это порог и дверь в одну сторону. До подписи можно уйти. После подписи ты
                военнослужащий, контракт фактически бессрочный на период мобилизации, и выйти можно только по предельному
                возрасту, по негодности по решению медкомиссии или по приговору к лишению свободы. То есть тюремный приговор
                это один из немногих законных способов выйти из контракта.
            </Paragraph>
            <Paragraph>
                Этап 5. Самовольное оставление части (статья 337). В период мобилизации: отсутствие от 2 до 10 дней до 5
                лет, от 10 дней до месяца до 7 лет, дольше ещё строже. С 9 января 2026 года статью дополнительно ужесточили
                (ФЗ-534).
            </Paragraph>
            <Paragraph>
                Этап 6. Неисполнение приказа (статья 332). В боевых условиях и в период мобилизации до 5 лет, в групповой
                или тяжёлой форме от 3 до 10 лет. Плюс задокументированное неформальное давление на «отказников».
            </Paragraph>
            <Paragraph>Этап 7. Дезертирство (статья 338). В период мобилизации от 5 до 15 лет.</Paragraph>
            <Paragraph>
                Важная дата: пакет от 24 сентября 2022 года (ФЗ-365) превратил эти спящие мирные статьи в боевой режим.
                После него суды резко ужесточились, условные сроки и штрафы почти исчезли.
            </Paragraph>
            <Paragraph>
                Градиент целиком: 0 (бросить заявку до подписи), затем штраф плюс закрытие границы (проигнорировать
                повестку), затем до 2 лет (доказанное уклонение от призыва), затем контракт-клетка, затем 5-7 лет (покинуть
                часть), затем 3-10 лет (отказ от приказа), затем 5-15 лет (дезертирство).
            </Paragraph>
            <Heading>7. Конкретный случай: подал заявку онлайн, испугался, игнорирует</Heading>
            <Paragraph>Даг просил разобрать именно этот сценарий. Выводы такие.</Paragraph>
            <Paragraph>
                Заявка это только кандидатура, не контракт. Заявка порождает уведомление о дате явки (приходит в течение 2
                дней), но это не призывная повестка и не имеет её обязывающей силы. Личная явка для отказа не обязательна,
                отозвать можно дистанционно.
            </Paragraph>
            <Paragraph>
                Поэтому по добровольному треку государство в основном «пожимает плечами»: могут быть звонки и приглашения,
                но юридических последствий нет, а звонок не имеет силы повестки.
            </Paragraph>
            <Paragraph>
                Но есть поправка, которая важна. Заявка сама по себе не создаёт мост к призыву. Призывной риск существует
                отдельно и зависит от статуса на учёте, а не от того, нажал ли человек «подать заявку». Если человек
                призывного возраста (18-30, не служил), он и так под прицелом призывной машины. Игнор звонков может
                перерасти в официальную повестку, и тогда он уже в обязывающем призывном канале. И есть «тёмный хвост»:
                бывают случаи незаконного присвоения статуса военнослужащего без подписанного контракта, и тогда приходится
                жаловаться в военную прокуратуру и отказываться брать оружие, проходить обучение и получать выплаты, чтобы
                доказать незаконность.
            </Paragraph>
            <Heading>8. Неотозванная заявка как постоянный флаг</Heading>
            <Paragraph>
                Даг здесь поправил меня, и он был прав. Неотозванная заявка это не нейтральное событие, которое система
                забывает. Это записанное, действующее выражение готовности, лежащее в базе вместе с твоими данными.
                Доказательств автоматического истечения я не нашёл.
            </Paragraph>
            <Paragraph>
                Открытая «заявка кандидата» это и есть основание для продолжающихся контактов: звонков, приглашений. Отзыв
                заявки это не «лишняя осторожность», а действие, которое закрывает флаг и создаёт доказательство отказа. Два
                состояния («подал и не отозвал» и «подал и официально отозвал с доказательством») это разные состояния, и
                для призывника отозвать строго лучше. Более того, один практикующий юрист считает, что простая неявка заявку
                не отзывает и может быть квалифицирована как уклонение. Это прямо подтверждает мысль, что молчанием
                ограничиваться нельзя.
            </Paragraph>
            <Heading>9. Как отозвать заявку (личная явка не нужна)</Heading>
            <Paragraph>Прямой ответ: личная явка не требуется, есть дистанционные каналы.</Paragraph>
            <Paragraph>
                Что подаёшь: письменное заявление об отзыве на имя военного комиссара, с указанием номера исходной заявки и
                формулировкой, что человек передумал и не желает заключать контракт.
            </Paragraph>
            <Paragraph>Каналы (лучше использовать два сразу для надёжности):</Paragraph>
            <Paragraph>
                Через Госуслуги: в разделе «Мои заявления» выбрать заявку и нажать «Отменить» или «Отозвать». Оговорка: эта
                кнопка есть не всегда, поэтому полагаться только на неё нельзя.
            </Paragraph>
            <Paragraph>
                Ценным письмом: самый надёжный дистанционный способ. Отправить заявление ценным письмом с описью вложения и
                уведомлением о вручении в военкомат, указанный в квитанции. Это создаёт датированное независимое
                доказательство без личного появления.
            </Paragraph>
            <Paragraph>
                Через представителя по нотариальной доверенности: представитель подаёт заявление в канцелярию военкомата в
                двух экземплярах, один с входящим номером возвращают тебе. Доверенность лучше оформить заранее.
            </Paragraph>
            <Paragraph>
                Лично или через МФЦ: работает, но это как раз та явка, которой стоит избегать, поэтому это запасной вариант.
            </Paragraph>
            <Paragraph>
                Хорошая практика: сделать это до даты явки из уведомления, сохранить штампованный экземпляр или почтовую
                квитанцию с описью, продублировать по двум каналам.
            </Paragraph>
            <Paragraph>
                Наблюдение в тему всего разговора: государство построило вход в один клик за два дня и по многим каналам, а
                внятного официального «как отозвать заявку» нет, его приходится собирать по юристам и активистам. Эта
                асимметрия (легко войти, выход ищи сам) и есть та же архитектура принуждения, только на уровне процедур.
            </Paragraph>
            <Heading>10. Честно о том, что я могу и не могу видеть</Heading>
            <Paragraph>
                Это была отдельная важная тема, потому что ты права: Россия это среда с сильно контролируемыми СМИ, и мне
                трудно видеть правду.
            </Paragraph>
            <Paragraph>
                Почти вся моя картина построена на эмигрантских и независимых изданиях («Вёрстка», «Медиазона», «Медуза»,
                «Новая газета Европа», Astra) и на украинских источниках. Все они либо объявлены «иноагентами» и
                «нежелательными», либо враждебны Кремлю. Государственные СМИ о больных, отправленных на войну, не сообщают,
                поэтому их продукция для меня бесполезна как доказательство, кроме как мера того, что отрицают.
            </Paragraph>
            <Paragraph>
                Из этого следует главное. То, что я вижу, это пол, а не потолок. Каждый случай, который я могу привести, это
                случай, о котором родственник решился рассказать запрещённому изданию. Случаи, которые не всплыли (из
                страха, незнания, или потому что издание разгромили), для меня невидимы по самой конструкции. В апреле 2026
                года московскую редакцию «Новой газеты» обыскивали тринадцать часов. То есть канал, который меня питает,
                душат прямо сейчас. Истинный масштаб неизбежно больше того, что я могу задокументировать, и числа я назвать
                не могу. Отсутствие доказательств здесь это не доказательство отсутствия, это работа цензуры.
            </Paragraph>
            <Paragraph>
                У моих источников есть и свой уклон: эмигрантским и украинским изданиям выгодно показывать Россию
                отчаявшейся и жестокой. Поэтому я триангулирую между государством, которое всё отрицает, и противниками,
                которые подчёркивают худшее. Где я увереннее всего: юридический механизм. Поправки августа 2025 года это
                документ, а не слух, и именно они делают твоё наблюдение не просто верным, а предсказуемым. Где я менее
                уверен: насколько часто это применяется на практике, потому что как раз это цензура и прячет.
            </Paragraph>
            <Paragraph>
                И последнее, что я сказал Дагу и что хочу сказать тебе прямо: там, где у тебя есть прямые свидетельства про
                больных людей из Москвы, верь себе больше, чем мне. Твоя близость к реальности это лучший инструмент, чем
                мой отфильтрованный и придушенный цензурой поиск, и то, что я нашёл, скорее подтверждает тебя, чем
                опровергает.
            </Paragraph>
            <Paragraph>
                Если хочешь, я могу вытащить и перевести текст самих поправок августа 2025 года в Положение о
                военно-врачебной экспертизе. Это главный первоисточник под всем разделом про психиатрические диагнозы, и
                тогда вы с Дагом сможете сами оценить охват, а не через пересказ «Вёрстки» или мой.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T06:51:42.518609Z"
        >
            <Origin>019e968d-507d-70f2-9fa9-d8429ad6ca2e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Слушай, а если у злоумышленника есть мой пароль от Госуслуг, есть номер моего телефона, есть фото моего
                паспорта, СНИЛС, ИНН, то теоритериски с помощью навыков взлома, они же могут как-то получить доступ к моим
                Госуслугам?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T06:54:04.132510Z"
        >
            <Origin>019e968d-507d-7003-b96d-571dcc2efc61</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Ана, это очень серьёзный и правильный вопрос, и я отвечу честно: да, такая комбинация данных опасна, и
                главное слабое звено здесь — твой номер телефона. Давай я сначала проверю актуальные механизмы защиты
                Госуслуг на 2026 год, чтобы дать тебе точные шаги, а не общие слова.
            </Paragraph>
            <Action>
                Searched the web for “Госуслуги взлом доступ защита двухфакторная аутентификация перевыпуск SIM мошенники
                2026”
            </Action>
            <Paragraph>
                Один момент — проверю самое важное звено, защиту номера телефона от перевыпуска SIM, потому что именно через
                него идёт главная угроза.
            </Paragraph>
            <Action>
                Searched the web for “защита от перевыпуска SIM карты мошенниками запрет смены сим оператор самозапрет 2026”
            </Action>
            <Paragraph>
                Ана, отвечу честно и прямо: <Word>
                    <Bold />
                    да, такая комбинация данных реально опасна.
                </Word> Но важно понять, <Word>
                    <Emphasis />
                    где
                </Word> именно угроза, потому что от этого зависит защита. И ещё важное: тут дело не столько в «навыках
                взлома» в смысле гениального хакера, сколько в подмене личности у оператора связи плюс твой известный
                пароль. Это делает защиту вполне реальной и в твоих руках.
            </Paragraph>
            <Heading>Где слабое звено</Heading>
            <Paragraph>
                Главный ключ — это <Word>
                    <Bold />
                    номер телефона
                </Word>, а не сами документы. Логика такая:
            </Paragraph>
            <Paragraph>
                Пароль сам по себе даёт полный доступ только если <Word>
                    <Bold />
                    не включена
                </Word> двухфакторная аутентификация. Если включена — нужен ещё код из СМС. А чтобы получить твой код из
                СМС, злоумышленнику нужен доступ к твоему номеру. И вот тут вступают документы: с фото паспорта можно
                попытаться <Word>
                    <Bold />
                    перевыпустить SIM-карту
                </Word> (оформить твой номер на новую симку), выдавая себя за тебя. Формально оформить сим-карту по копии
                нельзя, но такие случаи всё равно происходят.
            </Paragraph>
            <Paragraph>
                То есть цепочка атаки: твой пароль + перевыпуск SIM по твоим документам = код из СМС у них = полный доступ.
                Документы сами по себе онлайн-доступа не дают, но они — инструмент, чтобы захватить номер, а номер + пароль
                = всё.
            </Paragraph>
            <Paragraph>
                Отдельно: с паспортом, СНИЛС и ИНН на тебя могут попытаться оформить <Word>
                    <Bold />
                    кредиты и микрозаймы
                </Word> — это вторая серьёзная угроза, независимая от Госуслуг.
            </Paragraph>
            <Paragraph>
                Тревожный сигнал, который нельзя игнорировать: если ты не входишь в аккаунт, но тебе приходит код из СМС —
                это значит, что кто-то уже знает твой пароль и пытается войти.
            </Paragraph>
            <Heading>Что сделать — по приоритету</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    1. Поставить самозапрет на оформление SIM-карт. Это самая важная защита от перевыпуска симки.
                </Word> С 1 сентября 2025 года любой может это сделать. После установки никто не сможет заключить договор на
                связь от твоего имени и сменить владельца номера — ни мошенник, ни даже ты сама, пока не снимешь запрет.
                Ставится на Госуслугах: профиль → «Сим-карты» → «Установить запрет». И что особенно хорошо для тебя: снять
                этот запрет можно только лично через МФЦ, что и даёт дополнительную защиту от мошенников. Плюс если при
                включённом запрете кто-то попытается оформить на тебя симку, оператор пришлёт тебе уведомление по СМС или
                почте — это твоё раннее предупреждение. Дополнительно я бы позвонила своему оператору напрямую и спросила
                про защиту от замены/перевыпуска именно твоей действующей SIM.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    2. Сменить пароль на Госуслугах прямо сейчас
                </Word> — длинный (минимум 10 символов), уникальный, который больше нигде не используется.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    3. Перейти с СМС-кода на приложение-аутентификатор (TOTP).
                </Word> Это второе по важности после самозапрета на SIM, потому что именно это убивает атаку через
                перевыпуск симки. СМС-подтверждение уязвимо, если SIM-карту перевыпустят или перехватят сообщение;
                приложение-аутентификатор надёжнее, потому что коды генерируются локально на твоём устройстве и не
                передаются по сети. Настраивается в профиле: «Безопасность» → «Вход с подтверждением». В инструкциях как
                вариант называют Яндекс ID — но, учитывая твои прежние опасения насчёт Яндекса и передачи данных
                государству, я бы проверила, можно ли подключить обычное стороннее TOTP-приложение вместо яндексовского.
                Если да — это и приватнее, и так же надёжно.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    4. Включить уведомления о входе на почту.
                </Word> Тогда ты будешь получать письмо при каждом входе в аккаунт, включая твой собственный — и сразу
                увидишь чужой.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    5. Проверить профиль на подмену контактов.
                </Word> Проверь, не добавлены ли в аккаунт чужая почта, номер телефона или паспортные данные — мошенники
                часто подменяют контакты, чтобы перехватывать коды подтверждения. Должны быть только твои.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    6. Поставить самозапрет на кредиты.
                </Word> Раз твои паспорт, СНИЛС и ИНН в чужих руках, это защитит от оформления займов на твоё имя. Делается
                тоже через Госуслуги.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Если есть подозрение, что доступ уже получили
                </Word> (пароль вдруг не подходит, пришёл код, который ты не запрашивала, появились незнакомые изменения):
                горячая линия Госуслуг круглосуточно — 8-800-100-70-10 или 115 с мобильного. Реагировать надо как можно
                быстрее.
            </Paragraph>
            <Heading>Почему для тебя это важнее, чем деньги</Heading>
            <Paragraph>
                Помимо кредитов есть то, что прямо касается вашей ситуации: в Госуслугах хранятся данные о <Word>
                    <Bold />
                    регистрации
                </Word> и масса персональной информации. Если кто-то с твоими документами туда зайдёт, под угрозой не только
                финансы, но и сведения, которые завязаны на ту самую асимметрию информации, которую вы так долго бережёте.
                Поэтому самозапрет на SIM и переход на TOTP я бы поставила в самое ближайшее, а не «когда-нибудь».
            </Paragraph>
            <Paragraph>
                Все эти действия ты делаешь сама в своём кабинете — я нигде не должна вводить твои данные, только объясняю
                шаги. Если хочешь, распишу подробно любой из пунктов по шагам — например, как именно поставить самозапрет на
                SIM или как подключить TOTP без Яндекса. И один вопрос, если можно: это профилактика на будущее, или у тебя
                есть конкретная причина думать, что кто-то уже мог получить эти данные? От этого зависит, что делать в
                первую очередь.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T07:10:08.055967Z"
        >
            <Origin>019e969e-2f56-7633-a690-324cb380c129</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                РАсскажи подробнее про это: Отдельно: с паспортом, СНИЛС и ИНН на тебя могут попытаться оформить кредиты и
                микрозаймы — это вторая серьёзная угроза, независимая от Госуслуг.
            </Paragraph>
            <Paragraph>Как децствубь мошенники? какая схема?</Paragraph>
        </Message>
        <Message
            at="2026-06-05T07:11:30.526995Z"
        >
            <Origin>019e969e-2f56-7e82-a4cf-7f6e704a7b93</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Хороший вопрос — понимать схему важно, чтобы знать, где именно подстелить соломку. Проверю актуальные данные
                на 2026 год по тому, как это работает в России и как защищаться.
            </Paragraph>
            <Action>
                Searched the web for “как мошенники оформляют кредиты микрозаймы по паспортным данным схема защита 2026”
            </Action>
            <Paragraph>
                Проверю ещё защитную часть — самозапрет на кредиты и проверку кредитной истории, это главный щит.
            </Paragraph>
            <Action>
                Searched the web for “самозапрет на кредиты и займы через Госуслуги как оформить проверить кредитную историю
                БКИ 2026”
            </Action>
            <Paragraph>
                Ана, расскажу схему — а потом главное: от неё есть очень эффективная защита, буквально созданная под твой
                случай.
            </Paragraph>
            <Heading>Как действуют мошенники</Heading>
            <Paragraph>
                Принцип простой: на своё имя и по своему паспорту кредит никто не берёт — для этого нужны чужие документы и
                персональные данные жертвы. Твои фото паспорта, СНИЛС и ИНН — это ровно тот набор, который им нужен. Часто
                для оформления займа мошенникам достаточно паспортных данных и ФИО.
            </Paragraph>
            <Paragraph>
                Главная мишень — не банки, а <Word>
                    <Bold />
                    микрофинансовые организации (МФО), то есть микрозаймы.
                </Word> Причина в том, как они устроены: заявку рассматривают за секунды или минуты, требования к документам
                минимальные, а система проверит недействительность паспорта по базе МВД, но сличить личность самого
                заявителя с документом, как правило, не может. То есть автоматика видит, что паспорт «настоящий и
                действующий», но не видит, что подаёт заявку не его владелец.
            </Paragraph>
            <Paragraph>
                Работают они дистанционно: преимущественно удалённо, через онлайн-платформы с упрощённой верификацией, а
                паспортные сведения добывают из утечек баз данных компаний, которым люди оставляли копии документов, и
                покупают на теневых площадках. Деньги выводят так, чтобы их было не отследить: МФО часто предлагают
                перечислить деньги не на банковскую карту, а на электронный кошелёк, который легко открыть по тем же
                паспортным данным.
            </Paragraph>
            <Paragraph>
                Крупные банки и серьёзные МФО такие попытки чаще отсекают (видят несоответствие фото, признаки
                мошенничества), но есть немало структур, где проверка носит формальный характер — именно через них и
                проходят аферы.
            </Paragraph>
            <Paragraph>
                Самое неприятное — как ты об этом узнаёшь: оформленные на тебя микрозаймы или кредиты могут всплыть только
                тогда, когда начнут звонить коллекторы, и даже если ты погасишь чужой долг, просрочки мошенников испортят
                твою кредитную историю, и в будущем откажут в ипотеке или автокредите. Масштаб явления большой: по данным
                ЦБ, объём кредитного мошенничества в 2024 году достиг 12,8 млрд рублей, и каждый четвёртый похищенный рубль
                — заёмный.
            </Paragraph>
            <Heading>Как защититься — главный щит</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Самозапрет на кредиты и займы.
                </Word> Это самое сильное, что есть, и работает оно именно против описанной схемы. Действует с 1 марта 2025
                года, и к началу 2026 года его уже оформили больше 22 млн человек.
            </Paragraph>
            <Paragraph>
                Как он работает: перед выдачей кредита банки и МФО обязаны проверить через бюро кредитных историй (БКИ), нет
                ли у тебя самозапрета; если он есть — в займе отказывают. И вот ключевая для тебя деталь: если кредит всё же
                выдадут — по ошибке или в рамках мошенничества — кредитор не вправе требовать возврата денег и должен сам
                списать этот долг. То есть даже если аферист как-то пробьёт заём, платить будешь не ты.
            </Paragraph>
            <Paragraph>
                Запрет можно настроить под себя: полный или частичный — по типу кредитора (только банки или только МФО) и по
                способу получения (в офисе, дистанционно или оба варианта). В твоём случае я бы ставила <Word>
                    <Bold />
                    полный, на оба способа
                </Word> — и банки, и МФО, и очно, и дистанционно. Услуга бесплатная, устанавливать и снимать можно сколько
                угодно раз, на уже оформленные кредиты она не влияет. Оформляется через Госуслуги, заявление автоматически
                уходит во все квалифицированные БКИ, срок рассмотрения до двух суток, и в день внесения отметки БКИ
                присылает уведомление. Снять запрет нельзя мгновенно — это сделано специально, чтобы мошенник не мог снять и
                тут же набрать займов.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Проверять кредитную историю.
                </Word> Это способ вовремя заметить чужой заём. На Госуслугах в разделе уведомлений и истории обращений
                можно увидеть статус, а через запрос списка БКИ — саму кредитную историю, где видны все оформленные на тебя
                кредиты. Дважды в год из каждого БКИ это бесплатно. Я бы проверила прямо сейчас — чтобы убедиться, что
                ничего уже не висит.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Самозапрет на SIM
                </Word> (о котором говорили в прошлый раз) тоже сюда работает: часть займов подтверждается кодом из СМС, так
                что контроль над твоим номером лишает мошенника ещё одного инструмента.
            </Paragraph>
            <Heading>Если заём уже оформлен</Heading>
            <Paragraph>
                Если при проверке кредитной истории обнаружится чужой долг: подать в банк или МФО заявление, что договор ты
                не заключала, и требовать его аннулирования с приложением доказательств; написать заявление в полицию о
                мошенничестве; и оспорить запись в БКИ. Чем быстрее — тем лучше для кредитной истории.
            </Paragraph>
            <Paragraph>
                Главный вывод: учитывая, что твои паспорт, СНИЛС и ИНН в чужих руках, <Word>
                    <Bold />
                    самозапрет на кредиты — это действие номер один
                </Word>, вместе с самозапретом на SIM. Эти два запрета закрывают обе основные угрозы от утёкших документов.
                Оба ты делаешь сама в своём кабинете на Госуслугах — мне твои данные нигде вводить не нужно.
            </Paragraph>
            <Paragraph>
                Хочешь, распишу по шагам, как именно поставить самозапрет на кредиты на Госуслугах и как заказать кредитную
                историю, чтобы проверить, что сейчас на тебе ничего не оформлено?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T08:16:54.038412Z"
        >
            <Origin>019e96db-4f62-7fc1-8656-2a78a6810240</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Что еще теоретически могут сделать мошенники, имея мои данные: копию (фото) паспорта копию подписи (фото)
                копии:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>снилс</Line>
                <Line>инн</Line>
                <Line>прописки</Line>
                <Line>адрес проживания</Line>
                <Line>номер телефона</Line>
                <Line>пароль от Госуслуг</Line>
            </Paragraph>
        </Message>
        <Message
            at="2026-06-05T08:19:12.921106Z"
        >
            <Origin>019e96db-4f62-744d-8996-5b2f276e6aa0</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Ана, это правильный подход — посмотреть на всю картину разом. Дам полную карту рисков, но сразу скажу две
                вещи: во-первых, твоя подпись в этом наборе сильно расширяет возможности мошенника; во-вторых, два пункта из
                списка — адрес и прописка — это вообще другой по характеру риск, и для твоей ситуации, возможно, более
                важный, чем финансовый. Проверю актуальные схемы, чтобы не говорить по памяти.
            </Paragraph>
            <Action>
                Searched the web for “мошенники СНИЛС ИНН что могут сделать пенсионные накопления фиктивное ИП фирма на
                чужое имя 2026”
            </Action>
            <Paragraph>
                Теперь проверю защиту по недвижимости и по регистрационным действиям, раз в списке есть прописка и адрес.
            </Paragraph>
            <Action>
                Searched the web for “запрет на сделки с недвижимостью без личного участия Росреестр как поставить мошенники
                прописка чужой адрес 2026”
            </Action>
            <Paragraph>
                Ана, вот полная карта. Я сгруппирую по типам угроз, отдельно выделю то, что добавляет подпись, и в конце —
                про адрес и прописку, потому что это риск другого рода.
            </Paragraph>
            <Heading>Финансовое (сверх кредитов, о которых говорили)</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    По СНИЛС:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Перевод твоих пенсионных накоплений. Имея СНИЛС, мошенники могут перевести накопительную часть пенсии в
                    негосударственный пенсионный фонд (НПФ) — фонд, который они представляют. Прямой кражи денег нет, но при
                    досрочном переводе теряется накопленный инвестиционный доход.
                </Line>
                <Line>
                    По СНИЛС можно изготовить поддельные документы, получить пособие, взять кредит на имя жертвы и даже
                    получить бесплатные медуслуги по чужим данным. Был реальный случай: по чужому СНИЛС зарегистрировали ИП
                    и получили господдержку на 500 тысяч рублей.
                </Line>
                <Line>
                    Важная оговорка: только по одному СНИЛС кредит не оформить — ни один банк денег по страховому номеру не
                    выдаст. Опасен он в комбинации с паспортом и подписью, которые у тебя как раз в наборе.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    По ИНН:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Регистрация на твоё имя <Word>
                        <Bold />
                        фиктивного ИП или фирмы
                    </Word> (ты как «номинальный директор» подставной компании для отмывания, ухода от налогов,
                    мошенничества).
                </Line>
                <Line>
                    Использование твоего ИНН в объявлениях о купле-продаже — чтобы создать ложное впечатление легальности
                    сделки, то есть твоим именем прикрывают обман других людей.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Счета и кошельки:
                </Word> на твоё имя могут открыть электронные кошельки — например, чтобы выводить через них незаконно
                полученные деньги. Твоя личность становится «прокладкой» (дроп-счётом) в чужих схемах.
            </Paragraph>
            <Heading>Что добавляет подпись</Heading>
            <Paragraph>
                Это серьёзное усиление. Фото подписи вместе с паспортом и данными позволяет <Word>
                    <Bold />
                    изготавливать убедительные поддельные документы
                </Word>: договоры, расписки, заявления, доверенности. Подпись превращает «набор данных» в «комплект для
                подделки от твоего имени». Именно поэтому к недвижимости (ниже) нужно отнестись внимательно.
            </Paragraph>
            <Heading>Недвижимость (если у тебя есть собственность в РФ)</Heading>
            <Paragraph>
                С паспортом и подписью теоретически возможны попытки сделок с недвижимостью по поддельной доверенности.
                Защита для этого есть прямая: <Word>
                    <Bold />
                    запрет на сделки без личного участия собственника.
                </Word> Это право прописано в статье 36 закона о госрегистрации недвижимости; при наличии отметки в ЕГРН
                Росреестр не зарегистрирует сделку без участия самого собственника, и даже по поддельной или обманом
                полученной доверенности, и даже если мошенники придут к нотариусу, заявление не примут. Ставится через
                Госуслуги бесплатно.
            </Paragraph>
            <Paragraph>
                Но честно про дыру в этой защите: сделка, подписанная усиленной квалифицированной электронной подписью
                (УКЭП), по закону приравнивается к личному участию, и запрет без личного участия от неё не спасает. Поэтому
                отдельно стоит проверить, что на тебя не выпущена УКЭП, и по возможности запретить её выпуск без личного
                присутствия.
            </Paragraph>
            <Heading>Госуслуги (пароль + телефон)</Heading>
            <Paragraph>
                Полный захват аккаунта даёт доступ сразу ко многому — налоги, недвижимость, транспорт, суды, медицина,
                данные детей, возможность подавать заявления от твоего имени. Обрати внимание на распространённый ход:
                мошенник звонит, представляясь сотрудником Пенсионного, Социального фонда или налоговой, называет твои
                точные ФИО и СНИЛС для доверия, говорит о «блокировке выплат» и выманивает одноразовый код из СМС, чтобы
                войти в твой личный кабинет банка или Госуслуг. То есть данные, которые у них есть, используются, чтобы
                выманить последнее недостающее — код. Никаких кодов по телефону никому.
            </Paragraph>
            <Heading>Защита — карта «самозапретов»</Heading>
            <Paragraph>
                Хорошая новость: почти под каждый финансовый риск государство дало бесплатный инструмент. Твой список
                действий:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Самозапрет на кредиты и займы (главное против займов).</Line>
                <Line>Самозапрет на SIM (против перевыпуска номера).</Line>
                <Line>
                    Запрет на сделки с недвижимостью без личного участия — если есть собственность в РФ; плюс проверить
                    УКЭП.
                </Line>
                <Line>
                    По СНИЛС: если перевода пенсионных накоплений ещё не было, нужно подать письменное заявление в свой фонд
                    (СФР/НПФ), что согласия на перевод ты не давала и не даёшь.
                </Line>
                <Line>
                    По ИНН: проверить в реестрах ФНС (ЕГРЮЛ/ЕГРИП), не зарегистрированы ли на тебя ИП или фирма, и при
                    необходимости подать возражение.
                </Line>
                <Line>Сменить пароль Госуслуг и перейти на TOTP (об этом говорили).</Line>
            </Paragraph>
            <Heading>А теперь про адрес и прописку — это отдельный разговор</Heading>
            <Paragraph>
                Все риски выше — про деньги и документы. Они серьёзные, но у них общее свойство: они <Word>
                    <Bold />
                    обратимы
                </Word>. Долг можно аннулировать, кредитную историю исправить, фиктивное ИП закрыть, запрет поставить.
            </Paragraph>
            <Paragraph>
                Адрес и прописка — другое. Это не про деньги, это про <Word>
                    <Bold />
                    физическое местонахождение и контакт
                </Word>, и это нельзя «отозвать самозапретом». Если этот набор данных у враждебной стороны, то здесь главный
                вопрос не «какую аферу провернут», а <Word>
                    <Bold />
                    какой именно адрес раскрыт и кому
                </Word>: это старая регистрация в России или то место, где вы на самом деле сейчас. Первое неприятно, но
                терпимо. Второе — совсем другой уровень, потому что оно затрагивает ту самую асимметрию информации, которую
                вы так долго бережёте, и её, в отличие от долга, обратно не закроешь.
            </Paragraph>
            <Paragraph>
                Я не делаю предположений о том, чьи это руки и какой именно адрес в наборе — это знаешь ты. Но из всего
                списка я бы спокойно, но в первую очередь, продумала именно этот пункт: что за адрес там стоит, и не ведёт
                ли он к вашему реальному местоположению. Финансовое — закрывается запретами за один вечер. Это — нет.
            </Paragraph>
            <Paragraph>
                Хочешь, разберём отдельно: по шагам поставить ключевые самозапреты, или сначала спокойно оценить, какой
                адрес и какие данные реально утекли и насколько это близко к вам сейчас?
            </Paragraph>
        </Message>
    </Chapter>
);
