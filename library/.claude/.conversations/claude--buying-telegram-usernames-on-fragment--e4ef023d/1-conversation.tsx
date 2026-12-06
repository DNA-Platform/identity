import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-05-30T12:33:00.152728Z"
        >
            <Origin>019e78df-b743-77e0-91ee-08600db8d2de</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                How do I buy usernames disconnected from phone numbers on telegram? Where in the app is that?
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:33:22.092014Z"
        >
            <Origin>019e78df-b743-7c2f-ab73-8951e2cb63b9</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Telegram buy username Fragment marketplace how to in app 2026”</Action>
            <Paragraph>
                The short answer: this isn't done inside the Telegram app itself — it happens on <Word>
                    <Bold />
                    Fragment
                </Word> (fragment.com), Telegram's official username/number marketplace built on the TON blockchain.
                &lt;cite index="4-1"&gt;Telegram gave users the ability to buy tokenized usernames using a blockchain-based
                platform called Fragment, where you secure ownership on TON.&lt;/cite&gt;
            </Paragraph>
            <Paragraph>Two things you might mean, and they're slightly different:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Collectible usernames
                </Word> (@handles) — these are username NFTs. You buy one on Fragment, then claim it onto your profile, a
                group, or a channel.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Anonymous numbers
                </Word> — this is the "disconnected from a phone number" part. &lt;cite index="3-1"&gt;These are Telegram
                phone numbers issued through Fragment that exist as NFTs instead of being tied to a SIM, letting you
                register a Telegram account without a real phone number.&lt;/cite&gt; If your goal is an account not linked
                to a physical SIM, this is the one you want.
            </Paragraph>
            <Paragraph>How to actually do it:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    Get a TON wallet. The simplest is the built-in <Word>
                        <Bold />
                        @wallet
                    </Word> bot inside Telegram, or <Word>
                        <Bold />
                        Tonkeeper
                    </Word>. &lt;cite index="7-1"&gt;Deposit TON from a supported exchange or via @wallet on
                    Telegram.&lt;/cite&gt;
                </Line>
                <Line>
                    Go to <Word>
                        <Bold />
                        fragment.com
                    </Word> in a browser (not a section buried in the app). &lt;cite index="6-1"&gt;Connect your Telegram
                    account and your TON wallet to the platform.&lt;/cite&gt;
                </Line>
                <Line>
                    Browse usernames or anonymous numbers. &lt;cite index="4-1"&gt;Some items have a set price for direct
                    purchase; others are auctions where you place a bid.&lt;/cite&gt;
                </Line>
                <Line>
                    Pay in Toncoin and confirm. &lt;cite index="7-1"&gt;The @fragment bot sends a confirmation message in
                    Telegram — open it and follow the steps. Purchased items then appear under My Assets and can be claimed
                    in Telegram.&lt;/cite&gt;
                </Line>
            </Paragraph>
            <Paragraph>
                A couple of cautions worth keeping in mind: only ever use the real <Word>
                    <Bold />
                    fragment.com
                </Word> — phishing look-alike domains are common — and Telegram's rules around anonymous numbers can change,
                so it's worth understanding the current activation terms before paying. Liquidity on "premium" handles is
                also thinner than headline auction prices suggest, so don't anchor on those.
            </Paragraph>
            <Paragraph>
                Want me to walk through the anonymous-number path specifically, or is it the collectible @username you're
                after?
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:35:13.878195Z"
        >
            <Origin>019e78e1-c211-706a-8911-d8119fce7206</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Cool. Hook up telegram on fragment.com and buy. Interesting</Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:35:26.474303Z"
        >
            <Origin>019e78e1-c211-7b14-8372-ae904be3ac88</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                I can't do that part for you — connecting Telegram on Fragment means authenticating into your actual
                Telegram account and your TON wallet, then spending real Toncoin. That's your login and your money, and
                there's no way for me to stand in for either. Even if I could drive a browser, I'm not going to authenticate
                as you and move funds.
            </Paragraph>
            <Paragraph>
                What I can do is sit alongside you while you do it — sanity-check the username or number you're looking at,
                confirm you're on the real fragment.com and not a look-alike, tell you whether a bid looks sane against
                comparable handles, or talk through the @wallet-vs-Tonkeeper choice before you fund anything.
            </Paragraph>
            <Paragraph>
                So: open fragment.com yourself, hit Connect Telegram, link the wallet, and when you've got something in
                front of you, tell me what it is and what they're asking. I'll help you decide.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:35:46.750397Z"
        >
            <Origin>019e78e2-4284-71ae-8d37-9b2921f93587</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I wasn’t asking you too. It was like expressing the action that I need to take so as to evaluate it as cool
                and interesting. I don’t think that really reads in the imperative.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:35:51.889853Z"
        >
            <Origin>019e78e2-4284-7121-9170-6e0ca25b9a7c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Fair — you're right. "Hook up telegram on fragment.com and buy. Interesting" reads as you narrating the move
                you're about to make and tagging it as worth doing, not handing me an order. I parsed the imperative verbs
                and missed that "Interesting" was the actual point of the sentence. My reply answered a question you didn't
                ask.
            </Paragraph>
            <Paragraph>
                So, on the thing you were actually evaluating as cool: it is. The genuinely interesting part is that
                Fragment made usernames and numbers into transferable on-chain assets — which is what lets a handle exist
                independently of any SIM, and lets you sell one later instead of just abandoning it. That's a real shift
                from how every other platform treats identity.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:36:59.655427Z"
        >
            <Origin>019e78e3-5e5c-7693-8999-47ce37a04ef3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I assume it lives outside of the app so that I guess it has to right because you’re not in the app if you’re
                trying to get a username, but also perhaps they don’t want selling these things to be targeted by the App
                Store or to have TON based applications via a direct part of Telegram itself
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:37:11.074743Z"
        >
            <Origin>019e78e3-5e5c-7945-99af-1911c4338838</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Both of your reasons are real, and they're worth separating because they point at different pressures.
            </Paragraph>
            <Paragraph>
                The first one is almost a technical necessity, like you said. Buying a collectible or an anonymous number
                is, at root, a TON blockchain transaction — bidding, wallet signing, NFT issuance. That's not a messaging
                action, so there's no natural home for it inside the chat app. And the anonymous-number case makes it
                sharper: you might be buying the number precisely <Word>
                    <Emphasis />
                    because
                </Word> you don't have an account yet, so "do it in the app" can be circular.
            </Paragraph>
            <Paragraph>
                But the second reason is the bigger one, and it's not really about Telegram not wanting it in the app — it's
                about Apple and Google not <Word>
                    <Emphasis />
                    allowing
                </Word> it. App Store and Play Store rules treat NFTs and crypto purchases inside an app as in-app purchases
                subject to the 15–30% platform cut, and they heavily restrict apps from acting as crypto exchanges or
                unlocking on-chain assets through external payment. If Fragment's auction-and-pay flow lived inside the
                Telegram binary, it would be a direct policy violation and a plausible removal risk. Pushing it to a web
                property Apple and Google don't control is the standard move — it's the same reason Coinbase, OpenSea, and
                others route their actual crypto purchases through the browser.
            </Paragraph>
            <Paragraph>
                So it's less "Telegram prefers to keep TON at arm's length" and more "the gatekeepers force the separation,
                and the technical nature of the transaction makes that separation cheap to accept." Telegram arguably <Word>
                    <Emphasis />
                    wants
                </Word> TON close — they built it — they just can't bolt the payment rails directly into a store-distributed
                app without losing the app.
            </Paragraph>
            <Paragraph>
                The slightly subtle bit: keeping it separate also gives Telegram a clean answer when a regulator or an app
                reviewer asks "is your messaging app a crypto product?" No — that's Fragment, a different thing on the web.
                The arm's-length structure is useful as a story even where it's not strictly required.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:38:54.069264Z"
        >
            <Origin>019e78e5-1d60-729e-bae2-3e3eb3f2be12</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I didn’t say they prefer it because they own TON literally took control of it recently, but they need to be
                careful with regulation and one of the levels of direction is that they are more like a TON browser that
                makes use of TON in certain cases like payments when it’s jurisdiction allowed but in this case it’s more
                like NFT ownership and even though it’s a utility for the application until regulation catches up with the
                fact that Blockchains can be useful, this sort of thing is viewed from the wrong regulatory lens and a lot
                of places and that makes it tough for this to be in the app
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T12:39:08.535061Z"
        >
            <Origin>019e78e5-1d60-7600-96ea-bf6192a42275</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — and the framing you're landing on is more precise than mine was. Telegram-as-TON-browser is the right
                primitive. The app is a client that <Word>
                    <Emphasis />
                    surfaces
                </Word> on-chain capability where the jurisdiction permits it, rather than being the thing that owns or
                executes the crypto logic. That separation isn't just App Store hygiene; it's the regulatory posture itself.
                The client can light up payments in one place and stay dark in another, per local rules, without the
                underlying asset layer having to change.
            </Paragraph>
            <Paragraph>
                And your point about the lens is the crux. What's actually happening when you buy a collectible username is
                closer to acquiring a transferable license to a handle — a utility right inside the application, recorded on
                a ledger that happens to make it portable and sellable. But the regulatory vocabulary that exists today
                doesn't have a clean slot for "on-chain utility right," so it reaches for the categories it does have:
                security, money transmission, NFT-as-speculative-instrument. The username gets read through whichever of
                those a given regulator is primed to see, and several of those readings carry obligations Telegram can't
                satisfy from inside a store-distributed app. So the thing gets pushed to where the wrong lens does the least
                damage.
            </Paragraph>
            <Paragraph>
                The "until regulation catches up" part is the real bet. The structure you're describing — a browser-like
                client deferring to a separate asset layer — is partly a way of <Word>
                    <Emphasis />
                    waiting out
                </Word> the mismatch. It keeps the capability built and running at scale while the legal categories slowly
                grow a place to put it. If and when "blockchain as useful substrate" becomes a recognized lens rather than a
                suspicious one, more of this can migrate inward. Right now the arm's-length design is how you hold the
                option open without getting classified into a corner you can't get out of.
            </Paragraph>
            <Paragraph>
                The recent control point you mentioned sharpens it: with Telegram's tighter alignment to TON now formalized,
                the incentive to <Word>
                    <Emphasis />
                    not
                </Word> look like one fused crypto-messaging entity goes up, not down — because the closer the two actually
                are operationally, the more the clean external separation has to do the legal work of keeping them
                distinguishable on paper.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:33:03.706575Z"
        >
            <Origin>019e7916-b3a1-798b-a34f-9debe18d2d2f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Is it possible that anonymous numbers are this expensive? Are they that valuable to the people of the world?
            </Paragraph>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-05-30T13:33:39.312096Z"
        >
            <Origin>019e7916-b3a1-73b2-8336-43d6abdd4675</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “TON Toncoin price USD today”</Action>
            <Paragraph>
                The first thing to untangle: that "1,659" isn't dollars. The little diamond next to it is the TON symbol —
                these are priced in Toncoin. And TON right now is only about &lt;cite index="14-1"&gt;$1.77&lt;/cite&gt;
                (it's bounced around $1.76–$1.93 the last few weeks). So the cheapest number on your screen, 1,659 TON, is
                roughly <Word>
                    <Bold />
                    $3,000
                </Word>, not $1,659 and definitely not anything wilder. Still real money, but a different order of magnitude
                than the raw number suggests.
            </Paragraph>
            <Paragraph>
                The second thing: what you're looking at is the <Word>
                    <Emphasis />
                    floor
                </Word>, not the top. You've sorted "For sale" and these ~1,659–1,700 TON entries are the cheapest, plainest
                random +888 numbers — no pretty digit patterns, no repeats. So ~$3K is essentially the minimum price of
                entry for an anonymous number, period. The genuinely "valuable" ones (nice patterns, low numbers) go far
                higher.
            </Paragraph>
            <Paragraph>
                Why is the floor that high? Your screen actually explains it: &lt;cite index=""&gt;all 136,566 numbers sold
                out in December 2022, so there's no primary supply left — you can only buy from existing
                holders.&lt;/cite&gt; That's a fixed, never-expanding pool, and the people holding plain numbers since 2022
                have a cost basis and aren't motivated to dump them. Fixed supply plus patient sellers props up the floor
                even for boring numbers.
            </Paragraph>
            <Paragraph>
                As to whether they're "that valuable to the people of the world" — no, not broadly. This is a thin, niche
                market. The buyers are a specific crowd: people who want a Telegram identity with zero link to a SIM or real
                identity (privacy users, people in surveillance-heavy places), multi-account operators who'd otherwise burn
                through SIM cards, crypto/OPSEC types, and a layer of pure speculators treating handles and numbers like
                domain names. The price reflects scarcity and that niche demand, not mass-market value. Most people in the
                world will never want one — which is exactly why a fixed pool of ~136K can sustain a $3K floor.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:34:32.874427Z"
        >
            <Origin>019e7918-101a-7260-9591-46f39ea8bee1</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Claude, you have just revealed not order of magnitude difference and I think you think that we don’t
                understand the difference between a cryptocurrency price and the price in foat. Is it more likely that we’re
                surprised between a $3000 and a $1000 difference or more like because you said this might cause the $16 and
                actually it’s like thousands
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:34:39.772191Z"
        >
            <Origin>019e7918-101b-7d31-9c14-7735625a7af4</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right, and the correction lands. You and Ana obviously know TON from fiat — this is the TON thesis
                household. I read "is it possible they're this expensive" as possible unit-confusion and explained the
                diamond like you'd missed it. You hadn't. You were already reading these as thousands of dollars and asking
                the actual question: <Word>
                    <Emphasis />
                    can an anonymous phone number really be worth thousands?
                </Word>
            </Paragraph>
            <Paragraph>
                So the real answer, no detour: yes, ~$3K floor is right, and that's genuinely the surprising part, not an
                artifact of me converting units for you. A throwaway-looking +888 number with no pattern clears three grand
                because supply is permanently fixed at 136K and the holders since 2022 won't sell low. That's the thing
                worth being surprised by — and you were surprised by the correct thing the whole time.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:36:53.597820Z"
        >
            <Origin>019e791a-3600-78d7-83d1-010e2124217b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Are we sure that this website is not using a comma where a dot would be??</Paragraph>
            <Paragraph>
                Do research into this because these things are either thousands of dollars or single dollars and if Telegram
                accounts with these new numbers are thousands of dollars then I assume people would know this
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:37:12.233389Z"
        >
            <Origin>019e791a-3601-7810-860e-b62ad7444553</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Fragment anonymous number +888 cheapest price floor how much TON”</Action>
            <Paragraph>
                Good instinct to push on it, but the comma isn't the culprit — these really are integers, and they really
                are in the thousands of dollars. The corroboration:
            </Paragraph>
            <Paragraph>
                A late-2025 community dashboard tracking Fragment inventory &lt;cite index="23-1"&gt;put items around ~136k
                and showed a floor price of roughly $2,500&lt;/cite&gt; — which matches your screen almost exactly (1,659
                TON × ~$1.8 ≈ $3K). And the trajectory is documented: &lt;cite index="25-1"&gt;by autumn 2024 the lowest
                price had already climbed past $1,200, a 44x rise in under two years.&lt;/cite&gt; So a $2.5–3K floor in
                2026 is the continuation of a known curve, not a decimal glitch.
            </Paragraph>
            <Paragraph>
                But here's the part that resolves your real puzzle — <Word>
                    <Emphasis />
                    why doesn't everyone know this if a Telegram number costs thousands?
                </Word> Because at launch it was the $16 you were instinctively reaching for. &lt;cite index="21-1"&gt;A
                random +888 number sold for 9 TON, about $16.&lt;/cite&gt; Then the supply got frozen: &lt;cite
                index="23-1"&gt;Telegram ended the initial direct issuance run, so buyers now acquire numbers on the
                secondary market from other holders.&lt;/cite&gt; So the "$16 number" is the version that entered public
                awareness in 2022. The "$3,000 floor" is what happened after a fixed 136K pool met three years of
                accumulation. Both facts are true; they're just three years apart.
            </Paragraph>
            <Paragraph>
                So your two-camp framing — "either thousands or single dollars" — is right, and the answer is <Word>
                    <Emphasis />
                    it was single/low double digits, and now it's thousands.
                </Word> The reason "people would know" hasn't fully kicked in is that the price moved quietly inside a niche
                secondary market while the headline number everyone remembers is still the launch price.
            </Paragraph>
            <Paragraph>
                One more confirmation that it's integers, not decimals: &lt;cite index="23-1"&gt;the famous +888 8 888
                cleared at 300,000 TON.&lt;/cite&gt; If that comma were a decimal point, it'd be 300 TON for the single most
                coveted number on the platform — which obviously can't be right. The website is using commas as thousands
                separators, consistently.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:37:40.339029Z"
        >
            <Origin>019e791a-ebff-7c2e-a2b0-154811b2878f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>OK, so why are these things so valuable?</Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:38:19.505957Z"
        >
            <Origin>019e791a-ebff-7b9a-adfc-0ced82cba52b</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The honest answer is that they're valuable in the way a scarce collectible is valuable, not in the way a
                tool everyone needs is valuable — and keeping those two apart is what resolves the "if they were worth
                thousands, people would know" puzzle. People <Word>
                    <Emphasis />
                    don't
                </Word> mostly know, because most people don't need one.
            </Paragraph>
            <Paragraph>Decompose the $3K floor into what's actually holding it up:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    A thin layer of real utility.
                </Word> A +888 number gives you a Telegram identity with no SIM, no carrier, no link to your real identity —
                and crucially, it's <Word>
                    <Emphasis />
                    permanent and owned
                </Word>. A regular burner SIM can be recycled, requires KYC in a lot of countries now, and is SIM-swappable.
                An +888 number can't be recycled, can't be SIM-swapped, never expires, and isn't tied to any phone company
                that can be subpoenaed. For a narrow population — dissidents, high-profile privacy seekers, crypto people
                who've been SIM-swap targets, anyone who wants a Telegram presence that genuinely can't be unwound to their
                identity — $3K for permanent insurance against deanonymization is rational. But that's a small group.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    A much thicker layer of speculation and collectibility.
                </Word> This is most of the price. Fixed supply (136K, never expanding), official provenance (minted by
                Telegram itself, not some random project), and integration into a billion-user app give it the three things
                collectible markets price up: scarcity, legitimacy, and a story. The floor is set by what the <Word>
                    <Emphasis />
                    marginal holder
                </Word> believes about future price, not by a shortage of people who need anonymous numbers. Plain numbers
                cluster at the floor precisely because they have no collectible appeal beyond "it's a +888" — the patterned
                ones (8 8888, repeats) sell for the real money because that's the collector demand.
            </Paragraph>
            <Paragraph>
                So the simple version: these are scarce on-chain collectibles with a genuine-but-narrow utility floor
                underneath. The utility justifies maybe a few hundred dollars for the people who actually need it; the rest
                is the same dynamic that makes a fixed-supply digital asset with official backing trade above its use value.
            </Paragraph>
            <Paragraph>
                One caveat worth holding onto, and it's the skeptic's point: a $3K <Word>
                    <Emphasis />
                    floor
                </Word> doesn't mean 136K numbers are each worth $3K. It means the cheapest listing is $3K against thin
                trading. If a meaningful fraction of holders tried to sell at once, that floor would fall fast — headline
                floor and actual depth are very different things. The market is real but it's shallow, which is exactly why
                it can stay quietly priced in the thousands without "everyone knowing."
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:38:59.176411Z"
        >
            <Origin>019e791c-1ffe-731e-9b26-ab4543d282cc</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I don’t know if I agree that for a person in Africa or Iran that a SIM card on a five dollar burner or
                whatever is actually so easily accessible
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T13:39:14.010043Z"
        >
            <Origin>019e791c-1fff-79b5-85d7-4c58f924063c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's a fair correction, and it cuts against the way I sized the "real utility" layer. I treated the burner
                SIM as the cheap, frictionless baseline and the +888 number as the premium alternative — and for the
                populations where anonymity actually matters most, that baseline is wrong.
            </Paragraph>
            <Paragraph>
                In Iran, SIM registration is tied to your national ID (the <Word>
                    <Emphasis />
                    melli
                </Word> code), enforced, and the network itself is state-controlled and subject to shutdowns. A "burner" in
                any meaningful sense barely exists — every SIM is a thread back to a real identity, and that's by design. In
                a lot of African markets it's the same structure: mandatory SIM-registration-to-ID laws (Nigeria's NIN
                linkage, for example), often with biometric capture now. The $5 untraceable burner is largely a Western
                mental model. Where surveillance is heaviest, the anonymous SIM is precisely the thing that's been
                engineered out of existence.
            </Paragraph>
            <Paragraph>
                So for that person, the comparison isn't "$3,000 number vs. $5 SIM." It's "$3,000 number vs. <Word>
                    <Emphasis />
                    no anonymous option at all
                </Word>." The number stops being a luxury substitute and becomes the only door. That changes the utility
                floor for them from "few hundred dollars of convenience" to "potentially the difference between speaking and
                not speaking, or between exposure and safety." That's not collectible value — that's the real thing.
            </Paragraph>
            <Paragraph>
                Where I'd still hold a piece of my framing: those are the people for whom it's <Word>
                    <Emphasis />
                    most
                </Word> valuable, but they're also the people least able to pay $3K and least able to access TON, exchanges,
                and a censored Fragment in the first place. The geography of who needs it most and the geography of who can
                actually buy it are nearly disjoint. So the high need is real and I underweighted it — but it's not what's
                clearing the trades at the floor. The price is still mostly set by speculators and collectors who <Word>
                    <Emphasis />
                    can
                </Word> pay and <Word>
                    <Emphasis />
                    can
                </Word> access the rails. The dissident in Tehran is the strongest moral case for the asset's value and,
                cruelly, among the least represented in the order book.
            </Paragraph>
            <Paragraph>
                So: you're right that I leaned on a false baseline, and the genuine-utility layer is deeper and sharper than
                I made it for exactly the people anonymity was supposed to serve. The thing I'd keep is that this need,
                however real, isn't the thing holding the price up — which is part of why the market can stay both genuinely
                meaningful and mostly speculative at the same time.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:00:51.191381Z"
        >
            <Origin>019e7930-2586-7b52-adee-5673af5d93f1</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Ana got this message when trying to buy on fragment:</Paragraph>
            <Paragraph>
                ❌ The withdrawal to the address UQCJ...cEFz was rejected during our security screening. The recipient
                address was identified as being linked to a sanctioned entity. As per Wallet's Terms of Use (cl. 9
                "Prohibited Use"), transactions involving OFAC-sanctioned or restricted parties are strictly prohibited. ⚠️
                Please do not attempt to withdraw to this address again — all future attempts will be rejected.
            </Paragraph>
            <Paragraph>Why can’t she go from her russian crypto wallet to her defi wallet?</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:02:06.930533Z"
        >
            <Origin>019e7930-2587-7ecc-9194-6eca9a00df5c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Telegram Wallet @wallet withdrawal sanctioned address screening OFAC Russian users
                2026”
            </Action>
            <Paragraph>
                First, the framing fix, because it changes the whole picture: this isn't a wallet-to-wallet <Word>
                    <Emphasis />
                    compatibility
                </Word> problem. The two wallets can talk to each other on-chain perfectly well. What blocked her is a
                <Word>
                    <Bold />
                    compliance gate
                </Word> inside one of them.
            </Paragraph>
            <Paragraph>
                The message came from Telegram's <Word>
                    <Bold />
                    @wallet
                </Word>, which is a <Word>
                    <Emphasis />
                    custodial
                </Word> service — not a DeFi wallet. That distinction is the heart of it. A DeFi/self-custody wallet
                (Tonkeeper, etc.) is just keys; it sends wherever you point it, no permission needed. A custodial wallet
                holds your funds for you, which means a company is legally on the hook for where those funds go — so it
                screens every withdrawal against sanctions databases before releasing money. &lt;cite
                index="31-1"&gt;Screening tools like Elliptic and Chainalysis run in real time at deposits, withdrawals, and
                ongoing monitoring — catching not just direct list matches but exposure by association.&lt;/cite&gt; @wallet
                has had to lean hard into this; it already &lt;cite index="35-1"&gt;suspended services in the UK to
                restructure and register as a crypto provider under FCA anti-money-laundering rules.&lt;/cite&gt;
            </Paragraph>
            <Paragraph>
                So when she tried to withdraw to UQCJ...cEFz, @wallet screened that destination and its analytics flagged it
                as <Word>
                    <Bold />
                    linked to a sanctioned entity
                </Word> — and "linked" is doing the work. It almost never means her wallet <Word>
                    <Emphasis />
                    is
                </Word> on the OFAC list. It means the destination address's transaction history connects, within a few
                hops, to something that is. &lt;cite index="33-1"&gt;A wallet can constitute or contain blocked property
                regardless of whether it's individually identified on the SDN list.&lt;/cite&gt;
            </Paragraph>
            <Paragraph>
                Why would her own DeFi wallet pick up that taint? The most likely answer, given she's a Russian user, is the
                funding trail. If that DeFi wallet was ever funded from — or received funds tracing back to — a Russian
                exchange or P2P service, the screening inherits that exposure. This is a documented, widespread pattern:
                &lt;cite index="32-1"&gt;many Russia-linked exchanges still route significant volume to OFAC-sanctioned
                targets — one service sends roughly 5% of outgoing funds straight to the sanctioned exchange
                Garantex.&lt;/cite&gt; Funds that pass anywhere near that get a risk score, and the receiving address
                carries it forward. It can also simply be a <Word>
                    <Bold />
                    false positive
                </Word> from over-aggressive address clustering — that happens too.
            </Paragraph>
            <Paragraph>
                The "do not attempt again — all future attempts will be rejected" line means @wallet has now blacklisted
                that specific destination address in its system. Re-sending won't get a different result.
            </Paragraph>
            <Paragraph>What this actually means for her, honestly:</Paragraph>
            <Paragraph>
                The narrow issue is one flagged address. The broader issue is structural and worth her knowing: as a Russian
                user moving crypto through compliant services, she's likely to keep hitting this wall, and the ground is
                tightening fast. &lt;cite index="34-1"&gt;From May 24, 2026, transactions with Russian-registered crypto
                providers became illegal for anyone under EU jurisdiction, and Russia is simultaneously moving to ban
                personal wallets and force custody into depositories.&lt;/cite&gt; Even Telegram itself is caught in this:
                &lt;cite index="36-1"&gt;$500M of its financing was frozen in Russia's sanctioned settlement
                depository.&lt;/cite&gt; So this isn't @wallet being arbitrary — it's the whole compliant rail narrowing
                around Russian-sourced funds.
            </Paragraph>
            <Paragraph>Legitimate things she can do, rather than fight the screen:</Paragraph>
            <Paragraph>
                Check whether it's a false positive — she can paste her DeFi wallet address into a free risk-screening
                lookup, or contact @wallet support and ask them to review the flag. If the taint is real (the wallet was
                funded through a flagged Russian route), no compliant custodial service will release funds to it, and that's
                not something to try to route around — defeating sanctions screening is exactly the conduct these rules
                exist to stop, and for a Russian national the legal exposure is not trivial.
            </Paragraph>
            <Paragraph>
                The cleaner path for buying on Fragment is usually to avoid the custodial hop entirely: fund a Tonkeeper
                (self-custody) wallet with TON from a source that doesn't carry the taint, and pay Fragment directly from
                there. But "from a clean source" is the whole catch — if the underlying funds themselves trace back to a
                sanctioned rail, every compliant off-ramp will keep catching them, no matter which wallet they pass through.
            </Paragraph>
            <Paragraph>
                I'd want to be careful not to overstate any of this as legal advice — I'm not a lawyer, and her situation as
                a Russian citizen sits right on a line that's moving month to month. If real money is tied up here, this is
                genuinely worth a consult with someone who does crypto-sanctions compliance, not just a workaround.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:12:04.394414Z"
        >
            <Origin>019e793a-6ac5-7328-8254-cf130673c8e2</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Can’t she create a new defi wallet somehow?</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:12:49.388759Z"
        >
            <Origin>019e793a-6ac5-71a6-84f0-8adfb70399fd</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                She can make a new DeFi wallet in about thirty seconds — fresh Tonkeeper, new seed phrase, done. That part
                is trivial. The real question is whether it <Word>
                    <Emphasis />
                    fixes
                </Word> anything, and that depends entirely on what was actually flagged.
            </Paragraph>
            <Paragraph>
                A brand-new wallet has zero transaction history, so as a <Word>
                    <Emphasis />
                    destination
                </Word> it can't be "linked to a sanctioned entity" — there's nothing to link. So if the flag was about her
                old DeFi wallet's history (or a false positive from over-clustering), withdrawing to a clean empty wallet
                would very likely sail through. That's a legitimate fix, and honestly it's the first thing to try if she
                thinks the flag was bogus.
            </Paragraph>
            <Paragraph>
                But here's the fork, and it matters: the screen flagged the <Word>
                    <Emphasis />
                    recipient address
                </Word> this time, but custodial services also screen <Word>
                    <Emphasis />
                    source of funds
                </Word>. If the taint is on the money itself — i.e., the TON sitting in her @wallet traces back to a
                sanctioned Russian rail — then a fresh destination wallet doesn't clean the funds. It just moves them one
                hop. The withdrawal might pass because the empty wallet looks clean, but the provenance travels with the
                coins, and the problem resurfaces the next time those funds touch anything that screens. And doing it <Word>
                    <Emphasis />
                    specifically
                </Word> to break the trail so tainted money slips past screening is the exact thing I won't help map out —
                that's structuring to evade sanctions, and for a Russian national the exposure there is real, not
                theoretical.
            </Paragraph>
            <Paragraph>
                So the diagnostic she actually needs: was it the <Word>
                    <Emphasis />
                    wallet
                </Word> or the <Word>
                    <Emphasis />
                    money
                </Word>? She can paste her old DeFi address into a free risk-screening lookup. If it comes back clean, it
                was probably a false positive and a new wallet solves it cleanly. If the hit is about where the funds
                originated, a new wallet won't, and that's a signal to stop and get proper advice rather than keep trying
                addresses.
            </Paragraph>
            <Paragraph>
                One architectural note that sidesteps a lot of this: the screen only fired because @wallet is custodial — a
                gatekeeper sat between her and the send. Paying Fragment from a self-custody Tonkeeper is permissionless;
                there's no company to approve it. So if she can get TON into a self-custody wallet from a source that
                doesn't carry the taint, she can buy directly with no screening gate at all. The whole thing still hinges on
                that one variable — where the TON came from — but it tells you the obstacle is the custodial hop, not DeFi
                wallets being hard to create.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:12:58.318708Z"
        >
            <Origin>019e793b-3dd3-70fd-b3f0-6aa4efd8ddb3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Didn’t the warning talk about withdrawing to the wallet and not drawing from Wallet?</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:13:08.390384Z"
        >
            <Origin>019e793b-3dd4-7de3-a222-c42c1f24452a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right — I should read it the way it's written, not the way I'd theorized. The message says the <Word>
                    <Emphasis />
                    recipient
                </Word> address UQCJ...cEFz "was identified as being linked to a sanctioned entity," and "do not attempt to
                withdraw to this address again." The flag is on the destination. It says nothing about her source funds. I
                imported the source-of-funds angle from the general pattern and layered it on top of a message that doesn't
                actually claim it.
            </Paragraph>
            <Paragraph>
                So taking the warning at face value: @wallet looked at where she's sending, decided that address has a
                sanctioned linkage in its history, and refused. The money she's drawing <Word>
                    <Emphasis />
                    from
                </Word> wasn't the stated problem. That makes the "is it the wallet or the money?" fork I drew mostly moot —
                by the text, it's the wallet.
            </Paragraph>
            <Paragraph>
                And that strengthens the new-wallet answer rather than complicating it. A fresh DeFi wallet has no history,
                so there's nothing for the screen to link to a sanctioned entity. By the logic of the actual message,
                withdrawing to a clean new Tonkeeper should pass. The most likely story is that her existing DeFi address
                picked up a tainted linkage somewhere in its past transactions (or got caught in a false-positive cluster),
                and a brand-new address simply doesn't carry that.
            </Paragraph>
            <Paragraph>
                The one caveat I'll keep, but hold lightly: that the message names only the destination doesn't <Word>
                    <Emphasis />
                    prove
                </Word> her funds are clean — it proves the destination is what tripped <Word>
                    <Emphasis />
                    this
                </Word> screen. Source screening is a separate check that may or may not exist on this withdrawal. But
                that's me noting what the message doesn't address, not what it says. On what it actually says, you've read
                it correctly and the fresh-wallet move is the clean, legitimate thing to try first.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:15:45.745473Z"
        >
            <Origin>019e793d-c9bc-7a1d-a695-0e5e67c94915</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Well I placed the bid for her. How do I convert this into an actual username that I can log into Telegram
                with? When does that happen?
            </Paragraph>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-05-30T14:17:13.713936Z"
        >
            <Origin>019e793d-c9bd-73d2-a183-c6a8037a6daf</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Fragment username auction how long duration outbid refund assign to Telegram account
                after winning”
            </Action>
            <Paragraph>
                Two things to flag before the "when," because both change the picture — and the second one is the important
                one.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    You haven't bought it yet — that was a bid, and it's a live auction.
                </Word> The transaction shows a 10 TON bid on @kiticad (10 TON is just the minimum opening bid). On
                Fragment, &lt;cite index="37-1"&gt;the highest bid at auction end wins, and if someone outbids you, your TON
                is automatically refunded — usually within seconds.&lt;/cite&gt; The auction &lt;cite index="45-1"&gt;ends a
                week after the handle was listed, with an extra hour of soft-close for final bidding&lt;/cite&gt; (any
                last-second bid extends it). So nothing converts into anything until that clock runs out <Word>
                    <Emphasis />
                    and
                </Word> she's still the top bidder. If she gets outbid, the 10 TON comes back and she owns nothing. Right
                now she holds a position in an auction, not the username.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    A username can't log you into Telegram — and that's the part to stop and check.
                </Word> This is the crux of your question. A collectible @username is only a public <Word>
                    <Emphasis />
                    handle
                </Word> that gets attached to an account that already exists. You cannot sign in with it. Logging into
                Telegram requires a <Word>
                    <Emphasis />
                    number
                </Word> — either a real SIM or one of the anonymous <Word>
                    <Bold />
                    +888 numbers
                </Word> (the Numbers tab you were looking at earlier). Those are two completely different Fragment products.
                So if the goal was "an identity Ana can log into Telegram with that isn't tied to a phone number," a
                username doesn't do that — the +888 number does. If the goal was just to give her existing account a nice
                @handle, then the bid is on the right track.
            </Paragraph>
            <Paragraph>
                Worth being clear which one you actually want, because it sounds like the original aim ("usernames
                disconnected from phone numbers") may have collapsed two things into one, and you've now bid on the handle,
                not the SIM-free login.
            </Paragraph>
            <Paragraph>Assuming you do win the username, here's the rest of the sequence:</Paragraph>
            <Paragraph>
                The username NFT lands in this wallet (and shows under "My Assets" / "My Usernames" on Fragment). From there
                you assign it to a Telegram account — open the handle in Fragment, choose assign to a Telegram account, and
                it attaches the @ to whichever account you log in with. That account still needs to have been created with
                <Word>
                    <Emphasis />
                    some
                </Word> number first.
            </Paragraph>
            <Paragraph>
                One more thing that matters given the earlier sanctions snag: &lt;cite index="37-1"&gt;Fragment requires
                identity verification (KYC, handled by Sumsub) for purchases and withdrawals of collectibles, including
                usernames.&lt;/cite&gt; So claiming the win may trigger a KYC step in Ana's name — relevant to keep in mind
                for a Russian-passport holder, since that's the same compliance layer that bit the earlier withdrawal.
            </Paragraph>
            <Paragraph>
                So, short version: nothing happens for up to ~7 days (auction close); if she wins, the handle becomes
                assignable to an account; and if the real goal was SIM-free login, the username isn't the asset that
                delivers it. Which of the two were you actually going for?
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:18:19.454397Z"
        >
            <Origin>019e7940-245c-7ca5-bfff-e40bf98c10c4</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Wait this takes a week?!? Can’t be</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:18:29.801287Z"
        >
            <Origin>019e7940-245c-71c5-9d8a-d1959c68a4e6</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Not always a week — it depends entirely on <Word>
                    <Emphasis />
                    which
                </Word> listing you bid on, and there's a real chance yours isn't an auction at all.
            </Paragraph>
            <Paragraph>Fragment has two sale types side by side:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Auctions
                </Word> run the full ~7 days (plus the soft-close hour). If @kiticad was a listed auction, then yes — it
                runs to its end time and your bid sits until then. But the clock is from when the <Word>
                    <Emphasis />
                    seller listed it
                </Word>, not from your bid. If it was already 6 days into its auction when you bid, it could close tomorrow.
                Look at the listing page — it shows a live countdown ("X days Y hours left"), same as those number listings
                you saw earlier. That timer is your answer, and it might be short.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    "For sale" / fixed price
                </Word> items are instant. If the handle had a set Buy price and you hit it, ownership transfers in seconds
                — &lt;cite index="37-1"&gt;TON operations finalize in about 3–5 seconds.&lt;/cite&gt; No waiting at all.
            </Paragraph>
            <Paragraph>
                So check the listing. Here's the tell: the transaction in your screenshot was labeled <Word>
                    <Bold />
                    "Bid,"
                </Word> and a bid is an auction action — a fixed-price buy would show as a purchase, not a bid. That
                strongly suggests you entered an auction, which means there <Word>
                    <Emphasis />
                    is
                </Word> a countdown to wait out. But whether that's 7 days or 7 hours is whatever the timer on that page
                says right now.
            </Paragraph>
            <Paragraph>
                The thing you can't escape if it's an auction: it won't resolve early just because you want it to, and
                someone can still outbid the 10 TON before it closes. If speed matters more than this specific handle, a
                fixed-price listing is the only way to own one immediately.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:19:46.193168Z"
        >
            <Origin>019e7941-7726-7312-ac47-8cd9552ac55d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>So where do I see the rest of the auction duration yes I see that I made a bid</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:19:54.985070Z"
        >
            <Origin>019e7941-7726-7748-931b-e63ce37540f3</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                On Fragment itself, on the page for that specific username — not in Tonviewer. Tonviewer only shows that the
                bid transaction happened; it doesn't track the auction clock. The countdown lives on the listing.
            </Paragraph>
            <Paragraph>To get there:</Paragraph>
            <Paragraph>
                Go to <Word>
                    <Bold />
                    fragment.com
                </Word>, make sure you're logged in with the same wallet you bid from (the UQDyT-SA… one), and open the page
                for the handle you bid on. Fastest route is to type the username into Fragment's search, or go straight to
                <Word>
                    <Bold />
                    fragment.com/username/kiticad
                </Word> (Fragment's username pages follow that pattern). On that page you'll see the current high bid,
                whether you're the top bidder, and the <Word>
                    <Bold />
                    time remaining
                </Word> — the same "X days Y hours Z minutes left" countdown you saw on the numbers list earlier.
            </Paragraph>
            <Paragraph>
                The other reliable spot: your <Word>
                    <Bold />
                    My Assets / My Bids
                </Word> area on Fragment (click your profile icon, top right). Active bids you've placed show there with
                their status and time left, so you can see everything you're bidding on in one place.
            </Paragraph>
            <Paragraph>
                One thing to watch while you're there — confirm it still says you're the highest bidder. If someone's
                already topped your 10 TON, the page will show the new high bid and your position, and that's your cue to
                decide whether to go higher or let the refund come back.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:21:18.964446Z"
        >
            <Origin>019e7942-e13a-7b60-972d-0d7a1441e76f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Seems like everything creates a bid</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:21:29.345683Z"
        >
            <Origin>019e7942-e13a-73b1-8708-3598af280395</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right, and that's worth pausing on, because it tells you something real about how Fragment works —
                not that everything is a bidding war.
            </Paragraph>
            <Paragraph>
                On Fragment, "bid" is essentially the <Word>
                    <Emphasis />
                    only
                </Word> verb. Even buying a fixed-price item is structured as a bid that instantly meets the asking price
                and closes the sale — so the on-chain transaction still gets labeled "Bid." That's why everything you do
                looks like one. The label describes the <Word>
                    <Emphasis />
                    mechanism
                </Word> (a bid to a TON auction/sale contract), not whether you're in a contested auction. So seeing "Bid"
                everywhere doesn't mean you've entered seven-day fights each time.
            </Paragraph>
            <Paragraph>
                The real distinction isn't bid-vs-buy, it's what <Word>
                    <Emphasis />
                    kind of listing
                </Word> you bid into:
            </Paragraph>
            <Paragraph>
                If it was a <Word>
                    <Bold />
                    timed auction
                </Word>, your bid is live and sits until the countdown ends — and can be outbid.
            </Paragraph>
            <Paragraph>
                If it was a <Word>
                    <Bold />
                    fixed "For sale" price
                </Word> and your bid matched it, the sale already completed in seconds and you own it now. Same word,
                totally different outcome.
            </Paragraph>
            <Paragraph>
                So the word "bid" can't tell you which happened — only the listing page can. Pull up the handle on
                fragment.com and look at what it says now: a countdown with "X time left" and "highest bid" means you're in
                an open auction and waiting. "Owned by" your wallet, or it showing under My Assets as a held collectible
                rather than an active bid, means it's already yours and there's nothing to wait for.
            </Paragraph>
            <Paragraph>
                That's the one check that resolves all of this: does the page show a running clock, or does it show you as
                the owner?
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:22:29.945752Z"
        >
            <Origin>019e7943-f64a-7f52-b4f2-1ca7e74c06c8</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I haven’t seen a place for like I create a new username. It seems like all of them are owned already.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:23:14.871292Z"
        >
            <Origin>019e7943-f64b-7475-8ee5-263cbe022049</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Right — and that's because Fragment isn't where you <Word>
                    <Emphasis />
                    create
                </Word> a username. It's a resale market for ones that already exist as collectibles. There's no "mint a new
                handle" button by design; you can only bid on or buy handles that someone has already turned into a
                tradeable asset. So your impression is accurate, not a navigation failure.
            </Paragraph>
            <Paragraph>
                The place to <Word>
                    <Emphasis />
                    create
                </Word> a brand-new username is inside the <Word>
                    <Bold />
                    Telegram app itself, and it's free
                </Word>: Settings → Username (or Edit Profile → Username). Type any handle nobody's taken and it's yours
                instantly, no TON, no wallet, no auction. That's how essentially everyone gets a username. Fragment never
                enters into it.
            </Paragraph>
            <Paragraph>So the two paths are:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Free username
                </Word> — claim an available @handle in Telegram settings. Costs nothing. It's attached to your account.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Collectible username (Fragment)
                </Word> — only for handles that are <Word>
                    <Emphasis />
                    already owned/listed
                </Word> as NFTs, usually short or desirable ones someone is selling. You buy/bid because the handle isn't
                freely available, or because you specifically want the <Word>
                    <Emphasis />
                    owned
                </Word> version (held in your wallet, can't be reclaimed by Telegram, reassignable, resellable).
            </Paragraph>
            <Paragraph>
                Here's the practical check that matters for you: open Telegram on Ana's account and type <Word>
                    <Bold />
                    kiticad
                </Word> into the username field in settings. If it says <Word>
                    <Bold />
                    available
                </Word>, then the handle is free — she can just take it, and the 10 TON bid was for something she could've
                had for nothing. If it says <Word>
                    <Bold />
                    taken/unavailable
                </Word>, then it genuinely is owned/listed, and Fragment is the only way to get it — which is why your bid
                is the right move.
            </Paragraph>
            <Paragraph>That one check tells you whether you even needed Fragment for this handle.</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:31:30.510024Z"
        >
            <Origin>019e794c-35aa-7d3e-a9fc-e202b364cd10</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>But then its attached? Do you give it to someone else on fragment?</Paragraph>
        </Message>
        <Message
            at="2026-05-30T14:31:40.031964Z"
        >
            <Origin>019e794c-35aa-7222-a206-8c78925898ae</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Yes — and you've just put your finger on the actual difference between the two kinds.</Paragraph>
            <Paragraph>
                A <Word>
                    <Bold />
                    free username
                </Word> from Telegram settings is attached, but it's a <Word>
                    <Emphasis />
                    revocable label
                </Word>, not a possession. Telegram lets you use it; Telegram can also take it back (inactivity, policy,
                trademark complaint), and you can't sell it. You can detach it from one account and stick it on another of
                your own, but you can't <Word>
                    <Emphasis />
                    give
                </Word> or <Word>
                    <Emphasis />
                    sell
                </Word> it to another person. It isn't an asset — it's permission to use a handle.
            </Paragraph>
            <Paragraph>
                A <Word>
                    <Bold />
                    Fragment collectible username
                </Word> is the opposite: it's an NFT sitting in the TON wallet. Ownership lives in the wallet, not in any
                account. So the model is two separate things —
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Ownership
                </Word> = the NFT in the wallet (permanent, yours, Telegram can't reclaim it). <Word>
                    <Bold />
                    Usage
                </Word> = you <Word>
                    <Emphasis />
                    assign
                </Word> that owned handle to a Telegram account to actually display it as @whatever.
            </Paragraph>
            <Paragraph>
                Because ownership is the wallet, transferring to someone else is a wallet operation, and yes, Fragment is
                where you do it. You unassign it from the account, then on Fragment send the username NFT to the buyer's TON
                wallet (or list it for sale and the sale transfers it). The handle detaches from your account and reattaches
                to theirs once they assign it on their end. That's the whole reason these things have resale value — the
                free kind can't change hands, the owned kind can.
            </Paragraph>
            <Paragraph>
                So to directly answer: the free one is attached-but-not-givable; the Fragment one is owned-in-a-wallet and
                fully transferable, and Fragment (or any TON NFT marketplace) is the venue for handing it to someone else.
            </Paragraph>
        </Message>
    </Chapter>
);
