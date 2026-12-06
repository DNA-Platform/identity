import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-04-21T13:43:24.578791Z"
        >
            <Origin>019db048-cf2f-7fb5-b31d-bc3e22449e9b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Is there a street fighter movie coming out with an impressive cast?</Paragraph>
            <Attachment>Uploaded “IMG_3116.png”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-04-21T13:43:40.821266Z"
        >
            <Origin>019db048-cf2f-7062-8c1b-496fa62ed5cb</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Street Fighter live action movie 2026 cast”</Action>
            <Paragraph>
                Yes — a live-action Street Fighter reboot is coming to theaters on October 16, 2026, distributed by
                Paramount Pictures. But the image in that reel is AI-generated fan casting, not the actual cast. John Cena
                is not in the movie.
            </Paragraph>
            <Paragraph>
                The real ensemble is pretty stacked though: Andrew Koji as Ryu, Noah Centineo as Ken Masters, and Callina
                Liang as Chun-Li, with Jason Momoa, Roman Reigns, David Dastmalchian, Cody Rhodes, Andrew Schulz, Vidyut
                Jammwal, Eric André, and 50 Cent rounding it out. David Dastmalchian is playing M. Bison (the role Cena is
                "cast" as in the fan image), 50 Cent is Balrog, Cody Rhodes is Guile, and Vidyut Jammwal is Dhalsim.
            </Paragraph>
            <Paragraph>
                Kitao Sakurai is directing, and the story is set in 1993, with Chun-Li recruiting estranged rivals Ryu and
                Ken for the next World Warrior Tournament.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:44:38.592411Z"
        >
            <Origin>019db049-f8a1-7389-b606-e9954bea5a75</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>OK, so the thing I saw was just pretend casting. Just checking.</Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:44:41.002236Z"
        >
            <Origin>019db049-f8a1-7bb7-87de-0b55a56a4369</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yep, just pretend — AI-generated fan casting, which that "AI info" tag at the bottom of the reel was quietly
                confirming. Cena's not in it.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:45:45.756583Z"
        >
            <Origin>019db04a-ffce-76b7-8f21-4fc1addfccc6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Ok. AI info that’s worth knowing. Is it a tell if the faces of the people don’t move very fast because I
                hasn’t quite made it to fully speaking and talking fluently yet?
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:46:15.659211Z"
        >
            <Origin>019db04a-ffce-7338-a708-b92b1b7e343c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “how to spot AI generated video tells 2026”</Action>
            <Paragraph>
                Your instinct used to be a pretty reliable tell — stiff faces, bad lip sync, teeth that smeared when mouths
                moved. But the first AI videos had obvious tells like out-of-sync voices or distorted objects, and there are
                fewer signs like this now because the technology has evolved. Veo 3 in 2025 more or less closed the
                talking-face gap, and stuff generated in 2026 often syncs cleanly at casual-viewing speed.
            </Paragraph>
            <Paragraph>What still tends to trip current models:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Lip sync drift over time.
                    </Word> A clip can start perfect and desync by the end, so watch the whole thing. Mouth movement remains
                    one of the hardest problems — cheeks lift, jaw shifts, chin tightens, and micro-expressions in the eyes
                    subtly react to emphasis, and AI often misses those correlated micro-movements.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Physics and object permanence.
                    </Word> Things passing through each other, objects appearing/disappearing between frames, shadows that
                    don't match the light source, reflections that misbehave, straight edges going wavy when the camera
                    moves.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Hands, teeth, hair edges.
                    </Word> Still the classic weak spots — teeth that blur or change count, hair that shimmers, fingers that
                    morph.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Audio that's too clean.
                    </Word> Unnatural pacing without normal hesitations or breathing, flawless pronunciation lacking the
                    imperfections of natural speech, and missing ambient background noise.
                </Line>
            </Paragraph>
            <Paragraph>
                Honest caveat though: controlled tests show people correctly identify high-quality deepfake videos only
                about 24.5% of the time — worse than chance. So visual tells are a dying game. The more durable signal is
                context: reverse image search, check whether a real news outlet is reporting it, look at the account posting
                it, and notice platform labels (that "AI info" tag on the reel you saw is one).
            </Paragraph>
            <Paragraph>
                One other note — the Street Fighter thing you saw was a still image, not a video, so it wouldn't have had
                motion tells either way. For stills the giveaways are overly smooth skin, weirdly perfect symmetry, and
                background details that don't quite resolve (look at the photographer's cameras at the bottom of that image
                — they're mushy).
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:46:54.574431Z"
        >
            <Origin>019db04c-0c3b-7393-aa5b-da15c524fad6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Are you talking about social media accounts or professional stuff?</Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:47:02.183154Z"
        >
            <Origin>019db04c-0c3b-7ab4-a79e-a37d0b409e49</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Social media accounts mostly. On a random Facebook or Instagram reel, the account itself is a strong signal
                — is it a known outlet, or a page that exists to farm engagement with nostalgia bait and "what if" casting?
                "Nerd Soul" posting AI fan-casts is different from Variety or Deadline reporting actual casting news.
            </Paragraph>
            <Paragraph>
                For professional stuff — news sites, press releases, studio announcements — the signals are different. There
                you're checking whether it's a real outlet you recognize, whether other outlets are reporting the same
                thing, and whether the studio or the actor has said anything on their own verified channels. Casting news
                gets picked up by multiple trades (Variety, Hollywood Reporter, Deadline) within hours, so if only one
                sketchy blog has it, that's a flag.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:48:05.519321Z"
        >
            <Origin>019db04d-2183-797b-95e4-2c1e0b3a814a</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yeah, but I looked at this account and all of the AI videos have stiff faces and no talking is possible that
                it takes a lot longer to generate a video with a reliable soundtrack and voices that are in distinguishable
                from the actual people
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:48:15.135638Z"
        >
            <Origin>019db04d-2183-734f-a3cd-7b24f2cbfaef</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Yeah, you're right on both counts.</Paragraph>
            <Paragraph>
                Talking video with synced audio is genuinely harder and more expensive to generate than silent motion. The
                model has to solve lip shapes, jaw movement, and audio timing all at once, and voice cloning a specific real
                person well enough to fool anyone adds another layer. So a lot of creators default to silent clips with slow
                pans, subtle idle motion, or just Ken Burns–style movement over a still — because that hides the weak spots
                and costs way less in compute and time.
            </Paragraph>
            <Paragraph>
                There's also a quality tier thing. The top-end models (Veo 3, Sora 2, Kling's latest) can do convincing
                talking faces, but they're rate-limited, expensive, or behind waitlists. A page pumping out multiple "what
                if" casting reels a week is almost certainly using cheaper tools, and those still struggle with natural
                speech. So "stiff faces, no dialogue" is a pretty reliable tell that you're looking at low-budget AI slop
                specifically — even if it's not a universal tell for AI video in general.
            </Paragraph>
            <Paragraph>
                The account pattern you noticed is actually the stronger signal. One stiff-faced clip could be a stylistic
                choice; a whole feed of them is a workflow.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:49:29.126192Z"
        >
            <Origin>019db04e-6516-727b-b059-77debbdd7fd7</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, but just note that you’re changing your opinion from your first statement where you said what I said
                wasn’t a tell. It sounds like it is a tell. Confirmed right?
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:49:33.767642Z"
        >
            <Origin>019db04e-6516-78c3-b2e2-17e2f2e6ff54</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Fair catch, and yes — you're right that I softened too much on the first pass.</Paragraph>
            <Paragraph>
                More precise version: stiff faces and no dialogue <Word>
                    <Emphasis />
                    is
                </Word> a reliable tell for a specific (and very common) category — cheap, fast AI video from consumer
                tools. What I was pushing back on was the stronger claim that it's a universal tell for AI video in general,
                because top-tier models can now do convincing talking faces. But for the kind of content that actually
                floods social feeds — engagement-farm reels like the one you saw — your heuristic works well. Confirmed.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:50:09.459878Z"
        >
            <Origin>019db04f-038b-76a5-8916-eddcb65762b1</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Then you’ve never played poker. A tell isn’t neither certain nor exhaustive.</Paragraph>
        </Message>
        <Message
            at="2026-04-21T13:50:12.878419Z"
        >
            <Origin>019db04f-038b-7a30-9684-160655bdc56c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Ha, fair point, and you're right. A tell is probabilistic — it shifts your read, it doesn't settle it. I was
                treating "tell" like "proof," which is the wrong bar. Stiff faces and no dialogue is a tell. Confirmed
                cleanly this time.
            </Paragraph>
        </Message>
    </Chapter>
);
