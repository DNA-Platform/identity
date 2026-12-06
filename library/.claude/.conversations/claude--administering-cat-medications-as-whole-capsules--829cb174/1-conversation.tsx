import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-06-12T13:02:33.805184Z"
        >
            <Origin>019ebbed-9fef-728f-adad-14a3eb75ce5e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Penelope, my cat, has been prescribed 100 mg ronidazole an 40 mg of something with the brand name ursomac in
                georgia. She gets one for 14 days and one for 6. Do these need to be administered as an entire capsule, or
                can they be mixed into food? She’s very hard to give a medication to and they do have someone who could help
                administer if necessary
            </Paragraph>
            <Paragraph>
                I understand the risks of the ronidazole and that’s not what we’re discussing here. This is a conversation
                about administration.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-12T13:03:28.505596Z"
        >
            <Origin>019ebbed-9fef-7880-9f35-41ebd9e53e9f</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Ursomac Georgia medication ursodeoxycholic acid”</Action>
            <Paragraph>Give both as intact capsules — don't open them into food.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Ronidazole
                </Word> is intensely bitter, and the capsule exists precisely to mask that. Open it into a bowl and Penelope
                will almost certainly taste it, hypersalivate, and refuse the food — and you lose dose accuracy on a drug
                where the dose genuinely matters. Keep it whole. (Handle the intact capsule and wash up after — that's a
                mechanical handling note, not the risk conversation.)
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Ursomac
                </Word> is ursodeoxycholic acid (ursodiol) — a bile acid used for liver/biliary support. Also notably
                bitter, same problem if opened. Give it whole as well.
            </Paragraph>
            <Paragraph>For a cat who's hard to pill:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Hide the <Word>
                        <Bold />
                        intact
                    </Word> capsule in a pill pocket or wrapped in a lickable treat (Churu-style) she'll swallow without
                    chewing.
                </Line>
                <Line>
                    Or direct-pill with a pill gun, then <Word>
                        <Bold />
                        chase with a little water or a lickable treat
                    </Word> — capsules can lodge in a cat's esophagus, so always follow with liquid/food to push it down.
                </Line>
                <Line>
                    If she fights it, having your helper do a scruff/burrito hold while one person pills is cleaner and more
                    reliable than trying to disguise it in a bowl — and it guarantees she actually got the full dose.
                </Line>
            </Paragraph>
            <Paragraph>
                Two things worth confirming with the pharmacy: whether either was compounded into a <Word>
                    <Emphasis />
                    flavored
                </Word> formulation meant to be opened (standard versions of both are bitter and meant to stay enclosed, so
                the default assumption is keep-whole), and which course is which — a 14-day course fits the ronidazole and 6
                days fits the Ursomac, but it's worth verifying against the label so the short course doesn't accidentally
                run long.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-12T13:04:27.058704Z"
        >
            <Origin>019ebbef-5af8-7d8c-8397-e09002b5d9b5</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I just told you that we had to hire someone to do this. Don’t give me advice. I gave you the frame for how
                difficult she is. I need to pay someone. I can do that, but is there no amount of cat treat that these
                things can be mixed into that she will definitely eat? It’s that bad that it poisons any form of food? If
                so, that’s fine then I just need to know it so please look for a case studies on this and what other people
                say.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-12T13:05:10.493612Z"
        >
            <Origin>019ebbef-5af8-7af5-86de-d6fed47585b1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “ronidazole cat bitter mixed in food refuses won't eat experience”</Action>
            <Paragraph>Yes — for the ronidazole specifically, the evidence says it's that bad.</Paragraph>
            <Paragraph>
                It's a nitroimidazole, and that whole class is notoriously bitter. The clinical reference literature notes
                ronidazole is best compounded into capsules precisely because of its bitter taste — the capsule exists to
                keep the powder off the tongue, not for convenience.
            </Paragraph>
            <Paragraph>
                The failure mode people report isn't just refusal in the moment. A widely-read cat-medication writer
                specifically advises against putting meds in food, because if the cat catches the bitter taste, it can turn
                a former favorite food into something she'll avoid permanently. So mixing it in risks burning a food she
                currently eats — you can lose ground rather than gain it.
            </Paragraph>
            <Paragraph>
                For the sibling drug metronidazole (same drug class, same bitterness), owner reports are consistent: cats
                detect it in wet food and refuse, and people end up syringing a liquid suspension or pilling instead. In the
                threads I pulled, no reliably-eaten treat emerges — the people who "solved" it solved it by going around the
                food, not through it.
            </Paragraph>
            <Paragraph>
                Strong fishy or malt pastes (Churu, malt paste) do mask bitter meds for <Word>
                    <Emphasis />
                    some
                </Word> cats, but it's hit-or-miss even with cats that aren't picky — one of the malt-paste reviews is
                literally a non-fussy cat refusing it. That's not the "definitely" you're asking for. For a cat as difficult
                as Penelope, a paste isn't something you can count on.
            </Paragraph>
            <Paragraph>
                So the honest answer: there's no treat you can rely on to carry the opened ronidazole. That's the real
                reason this comes down to delivering the intact capsule and paying someone to do it — it's the drug, not the
                vet being rigid.
            </Paragraph>
            <Paragraph>The Ursomac (ursodiol) is also bitter, but it's the ronidazole driving this conclusion.</Paragraph>
            <Paragraph>
                If you want, I can dig into the dedicated <Word>
                    <Emphasis />
                    Tritrichomonas foetus
                </Word> owner forums, where people running this exact ronidazole course compare what worked — that's where
                the most specific real-world reports would be.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-12T13:12:37.320249Z"
        >
            <Origin>019ebbf6-d538-710a-991f-71dbe347f2b9</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Okay but our doctor prescribed 100mg and told us we would have to get 150 mg capsules which we did. So I’m
                not seeing a closed pill option unless I measure out the pill and return it to the capsule. I can put 40mg
                of the other thing if I have to I do have a scale and can measure out dosages
            </Paragraph>
            <Paragraph>
                But I do wonder if the vet seemed to think I would be able to give it to her. Is it worth a shot to see if I
                can?
            </Paragraph>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-06-12T13:13:54.151324Z"
        >
            <Origin>019ebbf6-d538-7b3d-ae97-5a41324b7c25</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Your instinct is right, and it's simpler than buying empty capsules: open the 150 mg capsule, tip the powder
                onto your scale, remove ~50 mg so 100 mg remains, and funnel it back into the same shell and close it. That
                gives you exactly what you wanted — a closed capsule at the correct dose, with the bitter powder sealed away
                from her tongue. (An empty size-4 capsule works too, but reusing the original shell saves you sourcing
                anything.)
            </Paragraph>
            <Paragraph>
                One caveat that decides whether this works: the scale has to resolve to roughly 10 mg or finer. A
                jeweler's/milligram scale (0.01 g, ideally 0.001 g) is fine; a normal kitchen scale that moves in 1 g steps
                can't hit 100 mg meaningfully. Worth checking yours before you commit to this method. And wear gloves while
                the powder's open — that's just because loose powder is more exposure than an intact pill, not a reopening
                of the risk conversation.
            </Paragraph>
            <Paragraph>
                On whether it's worth a shot: yes, one calm attempt is worth it, and more so now than you might have
                assumed. The thing people picture when they imagine pilling a difficult cat is a big capsule plus a foaming,
                bitter mess. What you'll actually have is a small re-closed capsule with the taste sealed in — so you're not
                fighting the flavor, just the mechanical act of getting it down. The fact that the vet seemed to assume you
                could manage it is mild evidence it's within normal range for this med and this cat.
            </Paragraph>
            <Paragraph>
                The one thing to hold in mind: don't let a try turn into a battle. A single low-key attempt costs you
                nothing because you've already got the person lined up as backup. But if she genuinely fights it hard, stop
                and hand it off rather than escalating — a traumatic struggle can make her worse to handle for the hired
                person too, so there's a real downside to grinding through a bad attempt. Calm try, real backup, no pressure
                to win it. That's a reasonable bet.
            </Paragraph>
        </Message>
    </Chapter>
);
