import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-07-01T13:16:47.935384Z"
        >
            <Origin>019f1dd3-ba0c-7f77-9d5f-88af0a0fcb3d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Penelope my bengal was infected in Turkey. It’s been a very long process, but it seems like it might be
                co-infection giardia / trichomona
            </Paragraph>
            <Paragraph>
                Not certain and I am going to the vet. Pcr was negative but ronidazole helped. Can you do some research and
                assess the probability of an incomplete treatment? She’s sensitive so we were only giving her 66 mg for the
                first six days and then 100 mg for the other eight. But the pills were 150 mg so we were obviously giving a
                lower dose. The doctor mentioned something about the first treatment, not always working completely. I just
                want to be prepared for the meeting with the vet.
            </Paragraph>
            <Paragraph>
                The alternative is that maybe it was something else and the ronidazole helped, but didn’t clear it
                completely? So those are the kind of options to look between right now.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-01T13:18:42.144155Z"
        >
            <Origin>019f1dd3-ba11-79b6-b400-f18db769b0d9</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “ronidazole Tritrichomonas foetus cats dosing treatment failure relapse”</Action>
            <Action>
                Searched the web for “Tritrichomonas foetus fecal PCR false negative recent treatment ronidazole
                intermittent shedding sensitivity”
            </Action>
            <Action>Searched the web for “ronidazole efficacy against Giardia cats nitroimidazole treatment”</Action>
            <Paragraph>
                Short version: if this was Tritrichomonas foetus, the odds that your course was pharmacologically incomplete
                are high — high enough that "the drug didn't work" and "the drug was never given at a working dose" can't
                yet be told apart. That distinction is the single most useful thing to walk into the vet with.
            </Paragraph>
            <Paragraph>Here's the reasoning, and the gaps to close.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The dosing math is the crux.
                </Word> The established protocol is 30 mg/kg once daily for 14 days — that's the effective dose and also the
                upper limit cats safely tolerate; some strains need 50 mg/kg. Ronidazole at 30 mg/kg SID for 14 days is the
                treatment of choice, and this is the upper limit safely tolerated by cats. Underdosing or an inappropriate
                duration is explicitly listed as a cause of apparent treatment failure, alongside reinfection and
                resistance.
            </Paragraph>
            <Paragraph>
                For a typical Bengal (4–5 kg), 30 mg/kg means roughly 120–150 mg/day. Your first six days at 66 mg were
                about 13–16 mg/kg. The later eight days at 100 mg were about 20–25 mg/kg — better, still under target. Only
                if she weighs ~3.3 kg or less did the 100 mg portion actually hit 30 mg/kg.
            </Paragraph>
            <Paragraph>
                Why that first stretch matters: in experimental infection, 10 mg/kg produced initial improvement and then
                relapse in every cat, 2–20 weeks out, while 30–50 mg/kg cleared all of them for months. At 10 mg/kg,
                ronidazole caused initial improvement but infection relapsed in all 5 cats 2 to 20 weeks after treatment; at
                30 or 50 mg/kg, 10/10 cats were negative for follow-up durations of 21 to 30 weeks. Your first six days sat
                squarely in the "improves but relapses" zone. So "ronidazole helped but didn't clear it" is exactly the
                expected outcome of the dose she got, not a puzzle.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Even at full dose it fails a meaningful fraction of the time.
                </Word> In a retrospective study of 104 cats, 64% had a good response while about 36% had an inadequate
                response or relapse shortly after treatment. A large study put the all-cause failure rate around 21%. So the
                baseline relapse rate is already high; underdosing stacks on top of it.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The negative PCR is weaker evidence than it looks — but not for the reason you might assume.
                </Word> Sensitivity is imperfect: false negatives come from formed, dried, or old stool, litter
                contamination, low organism load, PCR inhibitors, and intermittent shedding. Guidelines recommend pooling
                samples across several days, and colonic-flush samples are more sensitive than voided ones. Notably, one
                large study found <Word>
                    <Emphasis />
                    no
                </Word> association between ronidazole administration and PCR results — the lack of association of
                ronidazole with PCR test results was an important finding. So don't lean on "the drug was masking it." A
                negative here is better explained by shedding/sample quality/timing, or by genuine reduction, or by it never
                having been T. foetus.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On your two hypotheses — they don't discriminate the way you'd hope.
                </Word> Ronidazole has activity against Giardia in cats too, not just T. foetus. Ronidazole has been shown
                efficient against giardiasis in dogs and in cats. So "ronidazole helped" is consistent with T. foetus,
                giardia, or both. The response doesn't tell you which.
            </Paragraph>
            <Paragraph>So the realistic decision tree for the vet:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        T. foetus, underdosed → improved not cleared.
                    </Word> Best fit for the whole picture. Next step: a properly dosed 30 mg/kg × 14-day course, ideally
                    after confirming.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Giardia (alone or co-infection), partially hit by ronidazole.
                    </Word> Plausible, and it needs different follow-through — fenbendazole ± metronidazole, plus a
                    Giardia-specific antigen test and environmental decontamination.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Resistant strain.
                    </Word> Possible but premature. Resistance is a diagnosis <Word>
                        <Emphasis />
                        after
                    </Word> an adequate course fails — and hers wasn't adequate. Don't let anyone jump here yet.
                </Line>
            </Paragraph>
            <Paragraph>What to bring / pin down:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Her exact current weight.
                    </Word> Tell me and I'll give you the precise mg/kg she actually got versus the 30 mg/kg target — that
                    turns this from a range into a number.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Confirm before concluding.
                    </Word> Ask for a pooled multi-day fecal qPCR, ideally a colonic-flush sample, and specifically a qPCR
                    with an internal amplification control (it flags inhibitors that cause false negatives). Add a separate
                    Giardia antigen test, since ronidazole muddies that read.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        When was the PCR taken, on what stool?
                    </Word> A negative on a formed stool during/just after treatment is weak. Standard is retesting ~2 weeks
                    after the last dose.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Full-dose plan and the "sensitive" question.
                    </Word> Find out what her sensitivity was actually based on — did she show neuro signs (lethargy,
                    ataxia, tremors, inappetence), or was the reduced dose precautionary? Those signs are reversible on
                    stopping. If it was just caution, under-dosing again would repeat the trap.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Reinfection.
                    </Word> Other cats in the house? Environment, litter, quarantine — reinfection is a named failure cause.
                </Line>
            </Paragraph>
            <Paragraph>Give me her weight and I'll tighten point 1.</Paragraph>
            <Paragraph>
                This touches on medical decision-making for a living animal under real stakes — everything above is to
                prepare you to reason <Word>
                    <Emphasis />
                    with
                </Word> the vet, not to replace the exam and their diagnostics.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-01T13:24:23.539542Z"
        >
            <Origin>019f1dda-ade1-7dc5-87e5-2ad4d0d19fcd</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Listen, I know we’re doing this for a long time and believe it or not. I’m the one who made the call from
                research to do the ronidazole even with the negative PCR because of the false negative rate and I’m a
                scientist. We’ve been going through nine months of this so try not to look down on me here. I don’t need
                more or less less than you hope framing. I need facts delivered with high-quality research. I said that
                understands that it could be an incomplete treatment and it is incomplete treatment in the context of a
                negative PCR which is dangerous because it puts doubt in everyone’s head, but we need to move forward with
                us if it helps and it definitely helped.
            </Paragraph>
            <Paragraph>
                The doctor will probably suggest continue treatment, but there’s another cat here that has no symptoms at
                all, but he’s a partner here and I may need to have them both treated. So I need to just understand the
                statistics of the first treatment, not working. I need to know that just in case the vet guides in a
                different direction even though she already said this, because the reality is that she was gonna go on
                another direction and I asked her to try this to rule it out and she agreed. But we may need to try it again
                and it’s building on my thesis. That she had uncontrollable diarrhea at the start of the treatment and now
                her diarrhea is still loose, but she hasn’t soiled any of the sheets because it’s so uncontrollable since
                the middle of the treatment, which was two weeks ago, maybe longer. So I think that’s a positive outcome but
                also look at what a positive but incomplete outcome. I look like.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-01T13:26:06.005554Z"
        >
            <Origin>019f1dda-ade2-7776-abf5-6b7bd312ecc3</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Tritrichomonas foetus asymptomatic carrier cats treat all in-contact multi-cat
                household reinfection prevalence”
            </Action>
            <Paragraph>
                Understood — dropping the framing. Peer to peer, here are the numbers and where your observation sits in
                them.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    First-course failure statistics, at the correct dose (30 mg/kg SID × 14d):
                </Word>
            </Paragraph>
            <Paragraph>
                Even properly dosed, the first course does not fully work in a substantial minority. The retrospective data
                most people cite: of 45 cats completing ronidazole, 29 (64%) showed a good clinical response and 16 (36%)
                had partial or no improvement, or relapsed shortly after stopping. The largest cohort (1717 cats) reported a
                cleaner all-cause figure: a 21% all-potential-causes failure rate in cats with preconfirmed infection. So
                your baseline "first course doesn't fully clear it" rate, <Word>
                    <Emphasis />
                    at target dose
                </Word>, is roughly 20–36%.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    But hers wasn't at target dose, and that changes the prior sharply.
                </Word> The controlled dose-response is the datum that matters for your case: at 10 mg/kg, ronidazole caused
                initial improvement but infection relapsed in all 5 cats 2 to 20 weeks after treatment; at 30 or 50 mg/kg,
                10/10 cats stayed negative for 21 to 30 weeks. Her first six days (~13–16 mg/kg if she's 4–5 kg) sit in the
                low arm of that curve — the arm where clinical improvement followed by incomplete clearance was the <Word>
                    <Emphasis />
                    rule
                </Word>, 5/5, not the exception. So the probability her first course was parasitologically incomplete isn't
                in the 20–36% band; it's high, because she got a dose the literature associates with exactly the
                partial-then-persistent pattern you're describing.
            </Paragraph>
            <Paragraph>
                Two things the negative PCR does <Word>
                    <Bold />
                    not
                </Word> do here: it doesn't lower that probability (individual-animal sensitivity is imperfect — the bovine
                regulatory single-PCR analog runs ~70–80%, and feline false negatives come from
                formed/dried/litter-contaminated stool, low load, inhibitors, intermittent shedding), and it isn't explained
                by "ronidazole suppressed the test" — the large cohort found no association between ronidazole
                administration and PCR results. Your original call to treat through a negative PCR on false-negative grounds
                was sound, and the partial response is corroborating evidence, not something the negative test overrides.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Your thesis — does "loose but continent" fit a partial response?
                </Word> Yes, and here's the mechanism so you can defend it precisely. T. foetus produces
                neutrophilic/lymphoplasmacytic colitis of the distal ileum and colon; the clinical signature is large-bowel
                — frequent small-volume stools, urgency, incontinence, mucus. Reducing organism burden reduces the colitis,
                and <Word>
                    <Emphasis />
                    urgency/continence recover before stool consistency does
                </Word>, because mucosal healing lags the drop in inflammatory drive. So "was uncontrollable, now loose but
                she's not soiling, holding since mid-treatment" is a coherent partial-response curve: burden down,
                continence restored, consistency still catching up.
            </Paragraph>
            <Paragraph>
                The honest caveat, which you'll want anyway because the vet may raise it: "still loose" alone can't
                distinguish (a) residual T. foetus, from (b) post-colitis mucosal recovery lag <Word>
                    <Emphasis />
                    after
                </Word> clearance, from (c) a second process — dysbiosis, diet, or giardia (ronidazole hits giardia too, so
                the response isn't pathogen-specific). The continence gain is a real graded outcome and it's positive.
                Consistency is the ambiguous variable. The only thing that resolves the ambiguity is a correctly timed qPCR
                — pooled multi-day or colonic-flush, ~2 weeks after a <Word>
                    <Emphasis />
                    full-dose
                </Word> course. Positive → residual infection; negative with persistent loose stool → look at colitis/other
                causes.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The second cat.
                </Word> This is the strongest structural argument for retreating both, and it's independent of her PCR.
                Transmission is fecal-oral via shared litter, bowls, and grooming, and asymptomatic carriers can shed the
                organism and contribute to reinfection; cats sharing an environment with an infected cat should also be
                treated to ensure full eradication. The general rule is <Word>
                    <Emphasis />
                    not
                </Word> to treat an isolated asymptomatic cat (narrow margin, resistance selection) — but that rule inverts
                when there's a symptomatic in-contact cat, because an untreated carrier re-seeds the treated one. That's
                your exact situation. An untreated partner is a plausible route to "relapse" that's actually reinfection,
                and reinfection is a named cause of apparent failure. So the reinfection-control logic is: treat both
                concurrently in the same window, full dose, plus environmental decontamination (daily litter-tray
                bleaching/drying; the organism survives in moist stool for days). Ideally PCR the partner too, but by your
                own false-negative reasoning, a negative on the asymptomatic cat doesn't rule him out, and concurrent
                empiric treatment is defensible.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If the vet pivots away from T. foetus on the strength of the negative PCR
                </Word>, the clean scientific rebuttal is a stack, not one point: (1) the PCR's individual-animal
                false-negative rate is non-trivial and isn't lowered by the drug; (2) a documented clinical response to a
                pathogen-directed nitroimidazole is positive evidence that shouldn't be discarded on one insensitive
                negative; (3) the dose delivered was subtherapeutic, so <Word>
                    <Emphasis />
                    incomplete resolution is the predicted outcome and argues for completing an adequate course, not against the diagnosis
                </Word>; and critically (4) "resistant strain" is not yet on the table — resistance is diagnosed after an
                <Word>
                    <Emphasis />
                    adequate
                </Word> protocol fails, and hers wasn't adequate. The defensible next step is a full 30 mg/kg × 14d course
                in both cats + decontamination + a correctly timed confirmatory qPCR, rather than reopening the
                differential.
            </Paragraph>
            <Paragraph>
                Tell me her weight and the partner's and I'll give you both target doses in whole/half-pill terms off the
                150 mg tablets, plus the neuro-monitoring thresholds so the "she's sensitive" concern is handled at a real
                dose instead of by under-dosing again.
            </Paragraph>
        </Message>
    </Chapter>
);
