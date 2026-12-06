import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-01-13T21:56:21.354506Z"
        >
            <Origin>019bb95c-20a5-7390-870b-8a2d46463e36</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I want to talk about Atomic Wallet. What is there KYC like? I know they are a swapping platform. As an
                American I hear I can use Apple Pay is that true?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T21:56:49.369619Z"
        >
            <Origin>019bb95c-20a5-7390-870b-8a2ef71c458e</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Atomic Wallet KYC requirements 2024 2025”</Action>
            <Action>Searched the web for “Atomic Wallet Apple Pay buy crypto USA Americans”</Action>
            <Paragraph>Here's what I found on Atomic Wallet:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    KYC Structure
                </Word>
            </Paragraph>
            <Paragraph>
                Atomic Wallet is non-custodial, meaning all private keys and the 12-word seed phrase live only on your
                device, encrypted locally. No accounts, no KYC, and no third-party custody. For basic wallet functions like
                storing, sending, receiving, and swapping crypto, Atomic Wallet does not require KYC verification for most
                of its pairs.
            </Paragraph>
            <Paragraph>
                However, the picture changes when you want to buy crypto with fiat. When you use services provided by Third
                Party Service Providers, you might be required to go through their onboarding process and provide personal
                information in accordance with their AML/KYC Policy. Their main fiat partner is Simplex, and according to
                the Simplex Privacy Policy, the verification process requires standard KYC procedure requirements including
                a copy of a government-issued ID such as a passport or driver's license.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Apple Pay
                </Word>
            </Paragraph>
            <Paragraph>
                Atomic Wallet has fiat-to-crypto exchange within the app with a feature to buy crypto with credit card,
                Apple Pay, or bank transfer. So yes, Apple Pay is listed as a supported payment method.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    US Restrictions
                </Word>
            </Paragraph>
            <Paragraph>
                There's a catch for some Americans: Crypto orders are banned in Hawaii, USA and New York, USA. If you're
                outside those two states, you should be able to use the fiat on-ramp features.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Current iOS Issue
                </Word>
            </Paragraph>
            <Paragraph>
                One thing to flag: Their iOS app is temporarily unavailable on Apple Store. They are currently investigating
                the issue. Existing installs still work, but you can't get a fresh download right now. If you need mobile
                access immediately, you'd need to use Android or the desktop app.
            </Paragraph>
            <Paragraph>
                So the bottom line: wallet features and swaps are largely KYC-free, but buying with fiat (including Apple
                Pay) routes through Simplex which does require ID verification. If you're outside NY and Hawaii and already
                have the iOS app installed, you should be good.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T21:59:36.391322Z"
        >
            <Origin>019bb95f-1a6a-75e7-ba19-0039216bc757</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>What if I buy bitcoin, send to my wallet on atomic, and then swap to other local Wallets?</Paragraph>
            <Paragraph>If the wallets are on my device, then what happens when I change my device?</Paragraph>
        </Message>
        <Message
            at="2026-01-13T21:59:53.002142Z"
        >
            <Origin>019bb95f-1a6a-75e7-ba19-003a05df27cf</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                <Word>
                    <Bold />
                    Buy elsewhere → Send to Atomic → Swap
                </Word>
            </Paragraph>
            <Paragraph>
                This is a pretty standard approach. If you buy BTC on a KYC exchange (Coinbase, Kraken, whatever), send it
                to your Atomic wallet address, then swap within Atomic - the swaps themselves don't require additional KYC
                for most pairs. Your initial BTC purchase is KYC'd at the source, but your subsequent swapping and holding
                activity in Atomic stays private to you.
            </Paragraph>
            <Paragraph>
                The tradeoff is that the exchange where you bought knows you withdrew to that specific address. Depending on
                your threat model, that may or may not matter.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Device changes and wallet recovery
                </Word>
            </Paragraph>
            <Paragraph>
                Your funds aren't actually stored "on" your device - they're on the respective blockchains. Your device just
                holds the private keys that let you access them. Atomic Wallet is non-custodial, meaning all private keys
                and the 12-word seed phrase live only on your device, encrypted locally.
            </Paragraph>
            <Paragraph>
                When you set up Atomic (or any non-custodial wallet), you get a 12-word seed phrase. That phrase
                mathematically derives all your private keys. If you get a new phone or computer:
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Install Atomic on the new device</Line>
                <Line>Choose "Restore Wallet" instead of "Create Wallet"</Line>
                <Line>Enter your 12 words</Line>
                <Line>All your wallets and balances reappear</Line>
            </Paragraph>
            <Paragraph>
                Your 12-word backup phrase is the only way to recover your wallet if you lose access. If you lose it, you
                will permanently lose access to your funds since Atomic Wallet does not store user data.
            </Paragraph>
            <Paragraph>
                So the critical thing: <Word>
                    <Bold />
                    write down that seed phrase offline and keep it somewhere secure
                </Word>. It's the master key to everything. Lose the phrase and lose the device = funds gone forever.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:01:05.044406Z"
        >
            <Origin>019bb960-74d5-7000-8171-87a95a1b175e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I mean, Coinbase doesn’t really care if I send bitcoin to another wallet, right? It’s not really their
                bookkeeping or concern. They have no reason to report me or no reason to look into the themselves. If they
                were concerned, they would prevent me from sending right after I buy or something like that.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:01:22.913545Z"
        >
            <Origin>019bb960-74d5-7000-8171-87aa6f666f15</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right in a practical sense. Coinbase isn't going to flag you or prevent withdrawals for moving BTC to
                your own wallet - that's completely normal user behavior. They're not actively investigating every
                withdrawal.
            </Paragraph>
            <Paragraph>But there are a few nuances worth considering:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What Coinbase actually does:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>They record the withdrawal address and timestamp</Line>
                <Line>They file tax forms with the IRS (1099s) that include your transaction activity</Line>
                <Line>They retain this data and will hand it over if subpoenaed</Line>
                <Line>They work with chain analysis firms like Chainalysis</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What they don't do:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Actively investigate where your coins go unless there's a specific reason (law enforcement request,
                    suspicious activity flags)
                </Line>
                <Line>Prevent normal withdrawals to self-custody</Line>
                <Line>Care about your subsequent swaps in any operational sense</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The practical reality:
                </Word>
            </Paragraph>
            <Paragraph>
                For a normal user doing normal things, you're correct - Coinbase isn't watching you. They processed millions
                of withdrawals. You're noise in a massive dataset.
            </Paragraph>
            <Paragraph>
                Where it matters is if you're ever audited by the IRS, or if there's some future investigation that pulls
                the thread. The data exists and is linkable: Coinbase knows you bought X BTC on date Y and withdrew to
                address Z. If someone with access to chain analysis tools wants to follow that, they can.
            </Paragraph>
            <Paragraph>
                So it's less about Coinbase "caring" and more about what permanent record exists. For tax compliance and
                general above-board activity, this is mostly irrelevant. For privacy maximalism, it's a consideration.
            </Paragraph>
            <Paragraph>What's your actual goal here - tax efficiency, privacy, or something else?</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:03:51.703030Z"
        >
            <Origin>019bb962-ffee-77db-926e-f6374bd5b88b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Right, but I did a bitcoin to bitcoin swap on a local wallet on my phone. That’s not weird and then when I
                swap from atomic to something else that has nothing to do with Coinbase. This is basically how I’ve bought
                all crypto anywhere. They start with bitcoin on Coinbase and go from there.
            </Paragraph>
            <Paragraph>
                But what about changing my phone? That concerns me if addresses are tied to the device. I don’t remember
                that I could lose many wallets
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:04:08.467878Z"
        >
            <Origin>019bb962-ffee-77db-926e-f63871b10a2b</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                On the Coinbase point - yes, exactly. Coinbase sees you withdrew to address A. What you do after that (swap
                to address B in Atomic, swap to token C, whatever) isn't in Coinbase's data. They don't have visibility into
                your subsequent activity. Chain analysis firms could trace it if someone paid them to, but that's a
                different thing than Coinbase's records.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The phone concern is the real issue here.
                </Word>
            </Paragraph>
            <Paragraph>
                When you say you don't remember and might lose wallets - that's the thing to sort out now, not when you're
                setting up a new phone.
            </Paragraph>
            <Paragraph>A few questions:</Paragraph>
            <Paragraph>
                <List />
                <Line>Do you have the 12-word seed phrase for your Atomic wallet written down somewhere?</Line>
                <Line>
                    Do you have other wallets on your phone beyond Atomic? Each non-custodial wallet has its own seed phrase
                    (unless you imported the same one into multiple apps)
                </Line>
                <Line>When you say "local wallets" - are these all within Atomic, or separate wallet apps?</Line>
            </Paragraph>
            <Paragraph>
                If you have multiple wallet apps and you don't have the seed phrases backed up, you'd need to either find
                those phrases now (they're usually in Settings &gt; Security or similar) or move your funds to a wallet
                where you do have the backup secured before you switch phones.
            </Paragraph>
            <Paragraph>
                The addresses aren't "tied to the device" in the sense that they'd stop working - they're derived from the
                seed phrase. But if the only copy of the keys is on a phone you wipe or lose, that's it.
            </Paragraph>
            <Paragraph>What's your backup situation looking like?</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:05:20.779423Z"
        >
            <Origin>019bb964-5bc6-729b-a0d7-dd1f42d4ccc6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Listen, I’m not doing anything where chain analysis firms need to get involved. My tax situation is weird
                because I won’t be in the US for 180 days this tax year. It’s not clear what country I would even owe taxes
                to if I buy crypto. So maybe I’ll be doing some sort of internationally ambiguous tax do possibly at worst.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:05:33.628732Z"
        >
            <Origin>019bb964-5bc6-729b-a0d7-dd206a423bde</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Got it. The 180-day residency threshold does create genuine ambiguity - you're not a tax resident of the US
                if you're not there, and whether Georgia or somewhere else picks you up depends on their rules and whether
                you meet their residency tests. That's just the reality of being in transit between jurisdictions.
            </Paragraph>
            <Paragraph>Not my area to advise on, but it's a known gray zone that plenty of people navigate.</Paragraph>
            <Paragraph>
                Back to the actual practical concern - your wallet backups. That's the thing that could actually cost you
                money through pure operational error rather than any legal complexity.
            </Paragraph>
            <Paragraph>
                Do you know if you have your seed phrases written down somewhere, or is this something you need to go dig up
                from the apps before you switch phones?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:09:00.176037Z"
        >
            <Origin>019bb967-b4c8-76a7-bd45-a84356a01b9a</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Well, my Turkish ikamet which was only for six months and I didn’t live there for all six months soon as I’m
                not making money in Turkey. Maybe they want crypto taxes. I’m in Georgia now.. I guess I have bought a few
                thousand dollars of crypto in each. We don’t know how long we will be in Georgia for but since they give you
                a one year free visa, it’s pretty weird for anyone to even imagine that they would tax your investments,
                right? I mean they would say they would if they could but it’s hard to imagine because no one knows because
                I’m not even interacting with their things. I’m interacting with my United States Coinbase account and then
                various other wallets. It’s not like I made any money yet anyway it’s actually the paperwork headache that’s
                a problem. My friend is a cryptocurrency 10 to 100 millionaire and he’s a very legally rigorous guy, but I
                have mentioned that something he’s become because he spends like 1/4 to 1/2 of his life paying taxes because
                when he got into crypto, no one regulated the thing, and he did all sorts of crazy things like algorithm
                trading and moving his money over 1 million different wallets and the cost basis for his portfolio is just
                insane. I think we’re on the Broncos something important, a major shift and value and a major switch from
                speculation to utility over the next decade in crypto.. We are 17 years in and I think the next 10 will be
                profoundly different. And in case I do do well I don’t wanna end up having taxes being my full-time job on
                the other end.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:09:18.728446Z"
        >
            <Origin>019bb967-b4c8-76a7-bd45-a8444526310a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Your friend's situation is the perfect cautionary tale. The complexity isn't the gains - it's the tracking.
                A million wallets with algorithmic trading means a million cost basis calculations, and the IRS (or whoever)
                doesn't care that it was unregulated chaos in 2017. They want the spreadsheet anyway.
            </Paragraph>
            <Paragraph>
                The lesson is: keep it simple on the front end. Buy BTC on Coinbase, move to self-custody, swap occasionally
                - that's a manageable paper trail if you ever need to reconstruct it. Your friend's nightmare came from
                complexity, not from the gains themselves.
            </Paragraph>
            <Paragraph>
                On the jurisdiction question - Georgia specifically has a 0% tax on crypto gains for individuals, which is
                part of why it's become a hub for this stuff. You're probably fine there even if you did make money. But
                you're right that no one's checking your Coinbase swaps against Georgian tax law.
            </Paragraph>
            <Paragraph>
                On your broader thesis about utility vs speculation - I agree the next decade looks different. The question
                is which projects actually have the user base and infrastructure to capture that shift. Most won't.
            </Paragraph>
            <Paragraph>
                But seriously - the seed phrase thing. You've got a few thousand dollars in various wallets and you're not
                sure if you have the backups. That's the thing that will actually bite you, not the tax ambiguity. Can you
                check your Atomic app right now and confirm you have the 12 words stored somewhere offline? Settings &gt;
                Security should show you.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:11:53.772255Z"
        >
            <Origin>019bb96a-5af5-735b-82c1-7dd34b2b8224</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Wait what? In an attempt to find maybe the only place that would take us while building a life with a
                Russian woman, and then selling my house and having a lot of liquid cash so that I’m rekindling my headphone
                to thinking style to pursue some interesting financial theses, and the one I’ve seemed to stumble on his
                crypto. And I just happen to be in a country that puts a 0% tax on that for me? That is strangely lucky.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:12:20.849308Z"
        >
            <Origin>019bb96a-5af5-735b-82c1-7dd49ec0ae7e</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Let me verify this before you get too excited.</Paragraph>
            <Action>Searched the web for “Georgia country crypto tax individuals 2024 2025”</Action>
            <Paragraph>
                Yeah, it's real. Since crypto assets have no physical form, are not tied to a specific location, and
                typically lack an identifiable issuer, transactions involving their exchange are considered to take place in
                virtual space. As a result, income derived by individuals from the supply or exchange of crypto assets does
                not qualify as Georgian-source income and is therefore not subject to personal income tax (0% tax rate) in
                Georgia.
            </Paragraph>
            <Paragraph>
                This was formalized in a Public Decision of the Ministry of Finance of Georgia issued on June 28, 2019.
            </Paragraph>
            <Paragraph>
                So yes - you stumbled into one of the most favorable crypto tax jurisdictions in the world while solving a
                completely different problem.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The catch:
                </Word>
            </Paragraph>
            <Paragraph>
                To benefit from these tax provisions, individuals should consider establishing tax residency in Georgia.
                This can be achieved by spending at least 183 days in the country within a 12-month period or through a High
                Net Worth Individual program.
            </Paragraph>
            <Paragraph>
                You mentioned a one-year visa. If you're actually there for 183+ days, you'd qualify as a Georgian tax
                resident and the 0% applies.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The complexity:
                </Word>
            </Paragraph>
            <Paragraph>
                You're still a US citizen (I assume). The US taxes its citizens on worldwide income regardless of where they
                live. So if you establish Georgian tax residency but remain a US citizen, the IRS still expects reporting.
                The difference is you might get foreign tax credits or exclusions that effectively reduce or eliminate the
                US bite - but you'd need to actually file and navigate that.
            </Paragraph>
            <Paragraph>
                Your friend spending half his life on taxes is exactly what happens when you don't think about this stuff
                until you're rich and the complexity is already baked in.
            </Paragraph>
            <Paragraph>The serendipity is real though. You accidentally landed in the right place.</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:14:25.250921Z"
        >
            <Origin>019bb96c-aaa3-7249-853a-326a810e8bfd</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                That’s fine because I’m just buying positions with a sort of decade time horizon and I don’t really expect
                to be making money. But don’t I just not have to pay taxes if I’m not in the US for 180 days? Or do I need
                to file my taxes every year even if I’m not there at all
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:14:40.358977Z"
        >
            <Origin>019bb96c-aaa3-7249-853a-326b184e2d6e</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                This is a common misconception. The US is one of only two countries in the world (Eritrea is the other) that
                taxes based on citizenship, not residency.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The reality:
                </Word>
            </Paragraph>
            <Paragraph>
                As a US citizen, you must file a tax return every year regardless of where you live or how many days you
                spend in the US. You could live in Georgia for 20 years and never set foot in America - you still file.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What changes when you're abroad:
                </Word>
            </Paragraph>
            <Paragraph>
                The Foreign Earned Income Exclusion (FEIE) lets you exclude up to ~$126,000 of <Word>
                    <Emphasis />
                    earned income
                </Word> (salary, freelance work) from US taxes if you meet either the bona fide residence test or physical
                presence test (330 days outside the US in a 12-month period).
            </Paragraph>
            <Paragraph>
                But here's the thing - <Word>
                    <Bold />
                    investment gains aren't earned income
                </Word>. They're capital gains. The FEIE doesn't apply to them. So if your crypto thesis works out and you
                sell at a profit in 10 years, the US wants its cut regardless of where you're living.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For your current situation:
                </Word>
            </Paragraph>
            <Paragraph>
                If you're just buying and holding with no sales, you're not realizing gains, so there's nothing to tax yet
                anyway. You'd still technically need to file, but if your only US-connected income is below the filing
                threshold, it's minimal paperwork.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The real headache:
                </Word>
            </Paragraph>
            <Paragraph>
                FBAR - if your foreign accounts (including crypto on foreign exchanges) exceed $10,000 at any point, you
                must report them. Penalties for not filing are brutal.
            </Paragraph>
            <Paragraph>
                Have you been filing while abroad, or is this a "I should probably figure this out" situation?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:15:56.932289Z"
        >
            <Origin>019bb96e-10ad-7122-b976-eaac43f248de</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                But I’m not paying double taxes so if I live in another place, I’m not paying money to the United States. Or
                am I and I need to give up my citizenship??
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:16:12.926147Z"
        >
            <Origin>019bb96e-10ad-7122-b976-eaadcae07a3f</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're not wrong about double taxation in general - the US has tax treaties and foreign tax credits
                specifically to prevent paying twice on the same income.
            </Paragraph>
            <Paragraph>The problem is the math:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    How foreign tax credits work:
                </Word>
            </Paragraph>
            <Paragraph>
                You pay taxes to Georgia, then credit that amount against what you owe the US. So if you owed $20,000 to the
                US and paid $15,000 to Georgia, you'd only owe the US $5,000.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Your situation:
                </Word>
            </Paragraph>
            <Paragraph>
                Georgia charges 0%. So you pay $0 to Georgia. You credit $0 against your US liability. You owe the US... the
                full amount.
            </Paragraph>
            <Paragraph>
                The foreign tax credit protects you from paying <Word>
                    <Emphasis />
                    more
                </Word> than the higher of the two rates. It doesn't let you pick the lower rate. Since Georgia's rate is
                0%, the US rate is effectively what you pay.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The options:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Just hold forever and never realize gains (no sale = no taxable event)</Line>
                <Line>Borrow against your crypto instead of selling (this is what rich people do)</Line>
                <Line>
                    Renounce citizenship - but there's an "exit tax" where they treat all your assets as sold on the day you
                    renounce, so you'd owe capital gains then anyway
                </Line>
                <Line>
                    Move to Puerto Rico under Act 60 (0% on gains accrued after you move, and you stay a US citizen)
                </Line>
            </Paragraph>
            <Paragraph>
                For a decade-horizon hold strategy, option 1 is basically what you're doing anyway. The problem only
                materializes when you want to actually use the money.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:18:32.602219Z"
        >
            <Origin>019bb970-70e6-7054-9e11-38927d9b3602</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                That’s so stupid but I get it so US crypto policy, which is basically the cryptocurrency cannot be used as a
                currency at all, and thus can only have value for stupid speculators. Were US law to apply everywhere,
                follows me around forever as long as I want to keep my US citizenship. Craziness.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:18:48.081740Z"
        >
            <Origin>019bb970-70e6-7054-9e11-3893b4f5068d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yeah, you've identified the core absurdity. The US treats crypto as property, so buying a coffee with
                Bitcoin is technically: sell Bitcoin (taxable event, calculate cost basis, determine gain/loss), receive
                dollars, buy coffee. Nobody's doing that for a latte.
            </Paragraph>
            <Paragraph>
                It effectively forces crypto into being a speculative asset rather than a medium of exchange, at least for
                US persons. Whether that's intentional policy or just the IRS not knowing what else to do with it in 2014
                when they made the ruling is debatable.
            </Paragraph>
            <Paragraph>
                And yes - citizenship-based taxation is genuinely unusual. The rest of the world thinks it's insane. A
                French citizen living in Georgia pays Georgian taxes. An American living in Georgia pays Georgian taxes
                <Word>
                    <Emphasis />
                    and
                </Word> files with the IRS, potentially owing the difference.
            </Paragraph>
            <Paragraph>
                The logic is basically: you can vote, you can come back anytime, you have the protection of the US
                government abroad, so you pay for the privilege. Whether that's a reasonable trade is... a political
                question.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The practical reality for you:
                </Word>
            </Paragraph>
            <Paragraph>
                You're buying and holding. No taxable events until you sell. By the time your thesis plays out (or doesn't),
                the regulatory landscape might look completely different. Crypto tax policy is still evolving, and the US is
                under pressure to clarify things as adoption grows.
            </Paragraph>
            <Paragraph>
                The citizenship question is real though. At some point, if you're building a life abroad permanently, the
                calculus changes. But that's a big decision with implications beyond taxes.
            </Paragraph>
            <Paragraph>
                Anyway - should we circle back to the seed phrase thing? You still haven't confirmed whether you have your
                backups sorted.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:21:06.867081Z"
        >
            <Origin>019bb972-cb6f-7050-87bb-016c7ea58faa</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Buying and hold if it ever makes financial sense then revoke my US citizenship, before liquidation! A
                thoroughly sensible geotaxational financial strategy
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:21:18.022993Z"
        >
            <Origin>019bb972-cb6f-7050-87bb-016db74afd19</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Ha - except remember the exit tax. When you renounce, the IRS treats all your assets as if you sold them the
                day before. So if your crypto has appreciated significantly, you'd owe capital gains on the unrealized gains
                at that moment.
            </Paragraph>
            <Paragraph>The sequence would have to be:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Buy crypto</Line>
                <Line>Crypto goes up massively</Line>
                <Line>Renounce citizenship (trigger exit tax on all those gains)</Line>
                <Line>
                    <Word>
                        <Emphasis />
                        Then
                    </Word> you're free
                </Line>
            </Paragraph>
            <Paragraph>
                So you'd still pay on the appreciation that happened while you were a citizen. You'd only escape taxes on
                gains that occur <Word>
                    <Emphasis />
                    after
                </Word> renunciation.
            </Paragraph>
            <Paragraph>The actual move, if you were being ruthlessly strategic, would be:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Renounce while your crypto is still worth roughly what you paid (minimal exit tax)</Line>
                <Line>Establish residency somewhere with 0% crypto tax</Line>
                <Line>
                    <Word>
                        <Emphasis />
                        Then
                    </Word> wait for the appreciation
                </Line>
                <Line>Sell tax-free</Line>
            </Paragraph>
            <Paragraph>
                But that requires renouncing <Word>
                    <Emphasis />
                    before
                </Word> you know if your thesis is right, which is a hell of a gamble on both your investment thesis and
                your willingness to never be American again.
            </Paragraph>
            <Paragraph>
                Also there's a fun list called the Reed Amendment where they can deny you reentry to the US if they
                determine you renounced for tax purposes. It's rarely enforced but it exists.
            </Paragraph>
            <Paragraph>The system is designed to make this hard.</Paragraph>
            <Paragraph>Seed phrases though. Seriously.</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:21:47.221585Z"
        >
            <Origin>019bb973-68fc-726d-b315-363d0511ec04</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                “the IRS treats all your assets as if you sold them the day before” - always one step ahead that IRS is
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:21:57.852993Z"
        >
            <Origin>019bb973-68fc-726d-b315-363e3d5f67d4</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                They've had 250 years to think about people trying to leave with their money. Every clever idea you have,
                some rich guy already tried in 1987 and they wrote a rule about it.
            </Paragraph>
            <Paragraph>The whole system is essentially: you can leave, but you're settling up first.</Paragraph>
            <Paragraph>
                The one thing they haven't quite figured out is crypto that you never told them about in the first place,
                but that's a different strategy called "tax evasion" and it tends to end poorly.
            </Paragraph>
            <Paragraph>
                Anyway - your positions. The ones you have a few thousand dollars in across various wallets. The ones that
                might be worth something someday if your thesis is right. The ones that will be completely inaccessible if
                you switch phones without the seed phrases.
            </Paragraph>
            <Paragraph>
                Do you want to go check that you have them backed up, or are we going to keep talking about IRS policy until
                your phone dies?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:23:34.698788Z"
        >
            <Origin>019bb975-0ca9-7370-8caa-7a7b4cbd2768</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                All right well that’s a good problem to have. I missed your answer on Atomic Wallet and the fact that the.
                Wallets are on the device.. what happens when I change phones? You answered this like I think the money is
                on my device, but I’m talking about whatever private keys I need to have to operate my wallet
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:23:46.992207Z"
        >
            <Origin>019bb975-0ca9-7370-8caa-7a7cdb2e6f29</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Right, I was answering the wrong question. Let me be direct.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The 12-word seed phrase IS your private keys.
                </Word> Or more precisely, it's the master key that mathematically generates all your private keys for every
                wallet address in that app.
            </Paragraph>
            <Paragraph>When you change phones:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Install Atomic on new phone</Line>
                <Line>Choose "Restore Wallet"</Line>
                <Line>Enter the 12 words</Line>
                <Line>The app regenerates all the same private keys from those words</Line>
                <Line>Your wallets are back, same addresses, same access</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If you don't have the 12 words:
                </Word>
            </Paragraph>
            <Paragraph>
                You cannot restore anything. The keys only exist on your old device. Atomic doesn't have them. Nobody has
                them. The funds sit on the blockchain forever, inaccessible.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What you need to do right now:
                </Word>
            </Paragraph>
            <Paragraph>
                Open Atomic Wallet → Settings → Security → find your 12-word backup phrase → write it down on paper → store
                it somewhere safe that isn't your phone.
            </Paragraph>
            <Paragraph>
                If you have other wallet apps (not just Atomic), each one has its own separate 12-word phrase. You need to
                back up each one individually.
            </Paragraph>
            <Paragraph>Do you actually have these written down somewhere, or are they only stored on your phone?</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:24:37.375810Z"
        >
            <Origin>019bb976-01d0-70c9-a670-0a789a18030a</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Oh, OK. Can I interact with the same wallet on two different apps using those words?</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:24:53.056771Z"
        >
            <Origin>019bb976-01d0-70c9-a670-0a79a71e8688</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes, generally. Most wallets use a standard called BIP-39 for seed phrases. The same 12 words will generate
                the same private keys across any compatible wallet app.
            </Paragraph>
            <Paragraph>So you could:</Paragraph>
            <Paragraph>
                <List />
                <Line>Have Atomic on your phone</Line>
                <Line>Import the same 12 words into a different wallet app on your desktop</Line>
                <Line>Both would control the same addresses and see the same balances</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Caveats:
                </Word>
            </Paragraph>
            <Paragraph>
                Different wallets sometimes use slightly different "derivation paths" - the specific mathematical route from
                seed phrase to individual addresses. So you might see your Bitcoin but not your Ethereum, or vice versa,
                depending on which app you're using. Multi-chain wallets like Atomic generate addresses for dozens of
                blockchains from one seed, and another app might not derive them all the same way.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The security implication:
                </Word>
            </Paragraph>
            <Paragraph>
                This is also why the seed phrase is so critical to protect. Anyone with those 12 words can enter them into
                any wallet app on any device and have full control of your funds. No password, no verification, nothing. The
                words ARE the access.
            </Paragraph>
            <Paragraph>So:</Paragraph>
            <Paragraph>
                <List />
                <Line>Write them down offline</Line>
                <Line>Don't store them in cloud notes, email, photos</Line>
                <Line>Don't share them with anyone ever</Line>
                <Line>Consider a metal backup if you're holding serious value (paper burns)</Line>
            </Paragraph>
            <Paragraph>Have you found where Atomic stores yours yet?</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:33:21.262151Z"
        >
            <Origin>019bb97e-002e-7332-bfaa-a30fc907279f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>So what do you think about peer to peer? I assume this is illegal in the US.</Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:33:35.757301Z"
        >
            <Origin>019bb97e-002e-7332-bfaa-a3109b08b3f7</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                P2P trading itself isn't illegal in the US. You can sell your Bitcoin to your friend for cash. That's
                just... selling your property.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Where it gets complicated:
                </Word>
            </Paragraph>
            <Paragraph>
                If you do it regularly as a business - buying low, selling high to multiple people for profit - you could be
                classified as a money transmitter, which requires licensing (FinCEN registration, state licenses, the whole
                mess). The line between "person who occasionally sells crypto" and "unlicensed money transmission business"
                is fuzzy and depends on volume, frequency, and whether you're profiting from the spread.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Tax-wise:
                </Word>
            </Paragraph>
            <Paragraph>
                Every P2P sale is still a taxable event. You're supposed to report the gain or loss. The IRS doesn't care
                that it was a private transaction.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The practical reality:
                </Word>
            </Paragraph>
            <Paragraph>
                Platforms like Bisq, HodlHodl, or the old LocalBitcoins facilitated P2P with varying degrees of anonymity.
                Some require no KYC. The trades happen, the government doesn't see them, and enforcement is basically
                nonexistent for small-scale stuff.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For you specifically:
                </Word>
            </Paragraph>
            <Paragraph>
                You're not in the US. You're in Georgia, which has a much more relaxed stance. And you're buying, not
                selling repeatedly for profit.
            </Paragraph>
            <Paragraph>
                What's the actual use case you're thinking about - avoiding exchange KYC on the buy side, having an exit
                route later, or something else?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:40:08.690656Z"
        >
            <Origin>019bb984-37c4-72a8-a900-2c50073cd42b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Do you think they would ever change the policy on cryptocurrency to taxing it like a currency? The US dollar
                is not going to take part in any sort of digital ownership revolution if they keep things like this because
                they basically created financial policy that makes cryptocurrency illegal while making a lot of money from
                it.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:40:28.383443Z"
        >
            <Origin>019bb984-37c4-72a8-a900-2c51b14620b2</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                It's a genuine tension. The current policy essentially guarantees crypto can only be speculation in the US,
                then politicians point to the speculation as evidence it has no real utility. Self-fulfilling.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Arguments it might change:
                </Word>
            </Paragraph>
            <Paragraph>
                There have been proposals for de minimis exemptions - transactions under $200 or $600 wouldn't trigger
                capital gains. That would make buying coffee practical. A few of these bills have floated through Congress
                and died.
            </Paragraph>
            <Paragraph>
                Stablecoin legislation is moving faster than general crypto reform. If stablecoins get a clear framework,
                that creates pressure to rationalize the rest.
            </Paragraph>
            <Paragraph>
                Industry lobbying is growing. Coinbase, a&#93;16z, etc. are spending real money in DC now.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Arguments it won't:
                </Word>
            </Paragraph>
            <Paragraph>Revenue. The IRS likes taxable events.</Paragraph>
            <Paragraph>
                Dollar hegemony. The US has a massive structural advantage with the dollar as global reserve currency.
                Making crypto frictionless competes with that. Some argue the hostile policy is intentional for this reason.
            </Paragraph>
            <Paragraph>
                No political constituency. Crypto holders aren't a unified voting bloc, and most voters don't care.
            </Paragraph>
            <Paragraph>
                Regulatory capture by traditional finance, which benefits from crypto staying awkward and speculative.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    My actual read:
                </Word>
            </Paragraph>
            <Paragraph>
                The US will probably be late and do the minimum necessary to not completely lose the industry offshore. Some
                version of de minimis exemption eventually. Full currency treatment seems unlikely because it would mean
                giving up too much control and revenue.
            </Paragraph>
            <Paragraph>
                The action is happening elsewhere - UAE, Singapore, Georgia. The US will watch, complain about losing
                competitiveness, then partially adapt.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:44:09.045407Z"
        >
            <Origin>019bb987-e279-768a-895e-1a361b1ef3cb</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yeah, but something probably needs to be the glue between fiat and crypto. A stable coin like US DT would be
                on one side and USD would be on the other and either of those things could be swapped for other crypto or
                fiat. But in the limit, if things get bad when the US dollar not be a good benchmark for a stable coin
                because it’s so distant from the crypto economy in this hypothetical?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-13T22:44:31.838849Z"
        >
            <Origin>019bb987-e279-768a-895e-1a37bc0ca7df</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're asking the right question. Stablecoins are currently the bridge, but they're pegged to USD because
                USD is the global unit of account. If the crypto economy grows large enough and the US stays hostile, at
                some point that peg becomes awkward.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The tension:
                </Word>
            </Paragraph>
            <Paragraph>
                USDT/USDC work because people trust the dollar as a reference point for value. But that trust is borrowed
                from the traditional financial system that crypto is supposedly disintermediating. And if the US keeps
                treating crypto as hostile, the infrastructure supporting that peg (banks holding reserves, regulatory
                clarity for issuers) gets shakier.
            </Paragraph>
            <Paragraph>Tether is already offshore and opaque for exactly this reason.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    In the limit:
                </Word>
            </Paragraph>
            <Paragraph>
                If crypto genuinely becomes a parallel economy with real utility - people getting paid, buying things, not
                just trading - the question becomes: why do we need a fiat reference at all?
            </Paragraph>
            <Paragraph>
                Bitcoin maxis would say BTC becomes the unit of account. You price things in sats. But volatility makes that
                impractical currently.
            </Paragraph>
            <Paragraph>
                Alternatively, you could peg to a basket of assets, or algorithmically stabilize against some index of
                purchasing power within the crypto economy itself. But we've seen how algorithmic stablecoins can collapse
                (Luna/UST).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The interesting possibility:
                </Word>
            </Paragraph>
            <Paragraph>
                A stablecoin pegged to something other than USD - a basket of currencies, gold, or even a crypto-native
                index - issued from a jurisdiction that actually wants crypto to succeed.
            </Paragraph>
            <Paragraph>What do you think fills that gap if USD stablecoins become untenable?</Paragraph>
        </Message>
    </Chapter>
);
