import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker, Verbatim } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-04-29T22:11:59.867548Z"
        >
            <Origin>019ddb4c-79ae-7f83-9f86-b040a4c8898e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I sent some bitcoin from Coinbase to Atomic Wallet and on Coinbase. The transaction is complete but on
                Atomic Wallet I don’t see it in my account yet and it’s been a while and I’m wondering what’s going on.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:12:23.870513Z"
        >
            <Origin>019ddb4c-79af-7221-b3a6-b84d0eabc9e2</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The most useful first move: grab the TXID from Coinbase (it'll be in the transaction details) and look it up
                on mempool.space or blockstream.info. That tells you definitively whether the BTC actually hit the address
                and how many confirmations it has — independent of what either wallet is showing.
            </Paragraph>
            <Paragraph>A few things that could be going on:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Confirmations
                    </Word> — Coinbase usually marks "complete" only after their required confirms, but Atomic might be
                    waiting on its own threshold. The block explorer will show you exactly where it stands.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Address mismatch
                    </Word> — Verify the destination address on the explorer matches the receive address currently shown in
                    Atomic. If you copied an old/used address, the funds are technically there but in a different derivation
                    path the wallet may not be watching.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Atomic sync issues
                    </Word> — Atomic has a long history of flaky balance display. Try: force close and reopen, or in the BTC
                    asset, look for a "rescan"/refresh option. If you have your seed phrase, you can also import it into
                    Electrum or Sparrow to verify the balance independently — those are far more reliable than Atomic for
                    actually seeing what's on-chain.
                </Line>
            </Paragraph>
            <Paragraph>
                If the explorer shows the TX confirmed at your Atomic receive address but Atomic still shows nothing after a
                refresh, it's almost certainly Atomic's sync, not a lost transaction. Worth noting given Atomic's 2023
                breach and ongoing reliability complaints, I'd treat any meaningful BTC balance there as something to verify
                against an independent wallet using the same seed.
            </Paragraph>
            <Paragraph>What does the TX look like on the explorer?</Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:20:10.984896Z"
        >
            <Origin>019ddb53-fab3-73f2-ac7a-da02321f77b8</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Does Atomic Wallet have delayed or degraded performance in New York and does having a VPN help because I had
                browser on and it’s still not working?
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:20:53.233344Z"
        >
            <Origin>019ddb53-fab3-7f84-aba2-9a7d1c51182d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Atomic Wallet not showing balance New York region issues”</Action>
            <Action>Searched the web for “Atomic Wallet New York BitLicense restrictions US users”</Action>
            <Paragraph>
                Short answer: there's no NY-specific Atomic Wallet block. New York's BitLicense applies to custodial
                services (exchanges, money transmitters), and Atomic Wallet is a non-custodial wallet that connects directly
                to blockchain nodes — they don't hold your funds, so BitLicense doesn't apply to them. So there's no special
                degraded-in-NY mode.
            </Paragraph>
            <Paragraph>
                What VPN actually helps with — and the thing that <Word>
                    <Emphasis />
                    does
                </Word> sometimes affect US users — is Atomic's backend block explorer access. Balances and transaction
                history are governed by block explorers, and if some are blocked in your country or your IP was banned by
                CloudFlare, balances will reflect incorrectly, often showing "—". In these cases they suggest using a VPN.
                CloudFlare bans are random and can hit any IP. So a VPN can help, but only for that specific failure mode
                (the "—" symbol or stale data), not for "transaction confirmed on-chain but not appearing."
            </Paragraph>
            <Paragraph>
                The critical thing about your setup: <Word>
                    <Bold />
                    a VPN running only in your browser does nothing for the Atomic Wallet desktop/mobile app.
                </Word> Atomic is a standalone application, not a web wallet — it makes its own network connections outside
                your browser. Browser extensions like the built-in VPN in Opera, or extensions like Hola, only proxy browser
                traffic. To affect Atomic, you need a system-level VPN (NordVPN, Mullvad, ProtonVPN, etc.) running as an
                app, which routes all your device's traffic.
            </Paragraph>
            <Paragraph>
                That said — before you go down the VPN path, do the block-explorer check first. Drop the receiving address
                into mempool.space. If the BTC is there with confirmations, the wallet is fine and it's just a display sync
                issue. If the wallet still won't show it after a restart, importing the seed into Electrum or Sparrow will
                give you a definitive answer faster than troubleshooting Atomic's connectivity.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:22:05.464980Z"
        >
            <Origin>019ddb55-bc18-7856-b3eb-87e4369557b4</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I’m using the mobile app and I don’t think browser app applies only to the browser on the phone, but maybe
                I’m wrong
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:22:15.274099Z"
        >
            <Origin>019ddb55-bc18-7a7a-9445-03fbfcf8db2c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right that I was sloppy — let me correct that. On mobile, the situation is different from desktop and
                depends on which VPN app you're using:
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    System-wide VPNs (most paid VPN apps like NordVPN, ExpressVPN, Mullvad, ProtonVPN, etc.)
                </Word> — these install as a VPN profile in iOS/Android settings and route <Word>
                    <Emphasis />
                    all
                </Word> traffic from the device, including the Atomic Wallet app. These do affect Atomic.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Browser-only VPNs
                </Word> — some browsers (Opera, Brave to a degree, certain Firefox extensions) have a built-in VPN feature
                that <Word>
                    <Emphasis />
                    only
                </Word> proxies the browser's own traffic. These do nothing for other apps. This is the case I was
                describing, and it does apply on mobile too — if you're using Opera's free VPN or a browser extension, it
                stays inside that browser.
            </Paragraph>
            <Paragraph>
                So the question is: what specifically did you turn on? If it's a standalone VPN app that shows the little
                "VPN" indicator in your phone's status bar (top of screen near the signal/wifi icons), then yes, it's
                covering Atomic. If it's a feature inside a browser app, it isn't.
            </Paragraph>
            <Paragraph>
                You can verify by going to whatismyipaddress.com inside Atomic Wallet's browser? — no, Atomic doesn't have
                one. Easier check: open any other app (or Safari/Chrome) and visit whatismyipaddress.com. If it shows a
                VPN-country IP rather than your real one, your VPN is system-wide and Atomic is using it too.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:23:17.983115Z"
        >
            <Origin>019ddb56-d680-74d6-aee6-c42739634483</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Does swap functionality not work on atomic wallet in NY?</Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:23:47.311651Z"
        >
            <Origin>019ddb56-d680-703c-a16f-e7ce0c74883a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Atomic Wallet swap not available New York restricted state”</Action>
            <Action>Searched the web for “ChangeNOW Changelly New York residents restricted swap”</Action>
            <Paragraph>
                Honest answer: I can't find definitive confirmation either way for NY specifically. Here's what's actually
                going on under the hood:
            </Paragraph>
            <Paragraph>
                Atomic Wallet doesn't run swaps itself — they're integrated through third-party providers like ChangeNOW and
                (historically) Changelly. Changelly explicitly may restrict or deny services to US residents at its
                discretion, and ChangeNOW is available in most US states but access may be restricted depending on the state
                due to US legislation, requiring KYC. Neither publishes a clean "blocked in NY" list that I could find.
            </Paragraph>
            <Paragraph>So the practical reality:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    For pure crypto-to-crypto swaps (BTC → ETH, etc.), most users in NY report these working through Atomic,
                    since the providers route around custodial restrictions and Atomic itself is non-custodial.
                </Line>
                <Line>
                    For buy/sell with fiat, NY restrictions are much more common — the fiat on/off-ramp partners (Mercuryo,
                    MoonPay, Simplex, etc.) often exclude NY. Changelly's crypto-selling partner Mercuryo serves the US
                    except New York and Hawaii.
                </Line>
                <Line>
                    If you hit "Pair is temporarily unavailable" or similar errors, that's usually a coin-pair or liquidity
                    issue, not state-based.
                </Line>
                <Line>
                    If you hit a hard "service not available in your region" message, that's the third-party swap partner
                    blocking the IP.
                </Line>
            </Paragraph>
            <Paragraph>
                A VPN routed system-wide could potentially get past an IP block from a swap provider, but you'd be
                deliberately circumventing their geographic terms of service — which can get the swap reversed, the funds
                returned to sender minus fees, or in worst cases held pending KYC. Not something I'd recommend for any
                meaningful amount.
            </Paragraph>
            <Paragraph>
                If you tell me the specific error message you're getting on the swap, I can give you a more targeted answer
                about whether it's a geo-block or something else.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:25:25.904542Z"
        >
            <Origin>019ddb58-caf9-73a5-b1ba-a1afcfed37b3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Well, I sent my BTC to atomic and it’s just kind of gone and that certainly is concerning</Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:25:39.017454Z"
        >
            <Origin>019ddb58-caf9-7a19-bd69-f438f07382b6</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Totally understandable to be concerned, but at this point we don't actually know it's gone — we just know
                Atomic isn't displaying it. Those are very different problems and one of them is easy to rule out in about
                60 seconds.
            </Paragraph>
            <Paragraph>Here's what I'd do right now, in order:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    1. Get the TXID from Coinbase.
                </Word> In Coinbase, go to the transaction details for the BTC send. There will be a transaction hash (long
                string of letters/numbers) or a "View on blockchain" link.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    2. Look it up on mempool.space.
                </Word> Paste the TXID into the search bar. This will show you:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Whether the transaction confirmed (and how many confirmations)</Line>
                <Line>The exact destination address it was sent to</Line>
                <Line>The amount</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    3. Compare the destination address to your Atomic BTC receive address.
                </Word> In Atomic, tap Receive on the BTC wallet and copy that address. Compare it character-by-character to
                the destination on the explorer. If they match, the BTC is at your address — your private keys (the seed
                phrase) control it, regardless of what Atomic's interface shows.
            </Paragraph>
            <Paragraph>
                If the address matches and the transaction is confirmed, your funds are not gone. They're on the blockchain
                at an address you own. The Atomic display is the broken thing, not the custody.
            </Paragraph>
            <Paragraph>
                If that's the case, the fastest way to confirm you have access — and frankly to get out of Atomic if you
                want to — is to import your 12-word seed phrase into Electrum (desktop) or BlueWallet/Sparrow (mobile).
                Those wallets will show the correct balance because they query reliable nodes, not Atomic's flaky backend.
                <Word>
                    <Bold />
                    Important: only do this on a device you trust, and make sure you're downloading the real app from the official source. Never type your seed into a website or share it with anyone, including any "support" person.
                </Word>
            </Paragraph>
            <Paragraph>
                Want to walk through it? If you can tell me what mempool.space shows for the TXID, I can tell you exactly
                where you stand.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:26:35.959431Z"
        >
            <Origin>019ddb59-d329-7c76-ab60-7117ea6e2639</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>This is what I see on meme pool space</Paragraph>
            <Attachment>Uploaded “IMG_3159.png”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-04-29T22:26:47.484456Z"
        >
            <Origin>019ddb59-d32a-7ea5-b1d3-91168b1e0bb1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Good — that's the answer to "is it gone." It's not. The transaction is confirmed on the Bitcoin blockchain
                at block 947202 with 2 confirmations. The BTC is at whatever address it was sent to, sitting there,
                on-chain.
            </Paragraph>
            <Paragraph>
                Now we need to confirm the destination address matches your Atomic receive address. Tap <Word>
                    <Bold />
                    "See more details"
                </Word> at the bottom of that mempool screen — it'll show the inputs and outputs of the transaction. The
                output address (the recipient) should match the BTC address Atomic gave you when you tapped "Receive" in the
                BTC wallet.
            </Paragraph>
            <Paragraph>
                If they match: your funds are at an address your seed phrase controls. Atomic's display is the only thing
                broken. The fix is either getting Atomic to sync (force quit, reopen, system VPN, app update, reinstall in
                that order) or — and this is what I'd actually recommend — importing your 12-word seed into a more reliable
                wallet like BlueWallet, Electrum, or Sparrow to verify the balance independently. Once you see it there,
                you'll know with certainty the funds are accessible, and you can decide whether to keep using Atomic at all.
            </Paragraph>
            <Paragraph>
                If they don't match: that's a different conversation, and we'd need to figure out where the address you used
                actually came from.
            </Paragraph>
            <Paragraph>Can you tap through and check the output address?</Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:28:16.331381Z"
        >
            <Origin>019ddb5b-64bf-7925-a799-8c16eeb5d3d6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Do you see the address that it was sent to? I mean, I could see that in Coinbase.</Paragraph>
            <Attachment>Uploaded “IMG_3160.png”, whose content the export does not carry</Attachment>
            <Attachment>Uploaded “IMG_3161.png”, whose content the export does not carry</Attachment>
            <Attachment>Uploaded “IMG_3162.png”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-04-29T22:28:38.392625Z"
        >
            <Origin>019ddb5b-64bf-75f1-badb-94a7a4741ecd</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — destination is <Word>
                    <Bold />
                     0 
                </Word> and the amount is 0.01281359 BTC. Transaction confirmed, batch payment from Coinbase (normal — they
                bundle user withdrawals together).
            </Paragraph>
            <Paragraph>Couple of things:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    1. The address starts with "1"
                </Word> — that's a legacy Bitcoin address format (P2PKH). Atomic does use these for BTC by default, so
                that's consistent. But you need to verify it matches your specific Atomic receive address. Open Atomic, BTC
                wallet, tap Receive, and compare character by character. The first and last few characters are usually
                enough to be sure: <Word>
                    <Verbatim />
                    1Pz5...QzPkh
                </Word>.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    2. Faster sanity check
                </Word> — paste that address into mempool.space search (not the TXID, the address itself: <Word>
                    <Verbatim />
                    1Pz5GDuW1UNJhBx346Kh9utkmb988QzPkh
                </Word>). It'll show the current balance at that address and every transaction it's been involved in. If the
                balance shows 0.01281359 BTC unspent, the funds are sitting there waiting. If it shows zero, that would mean
                the funds have already moved out — which would be a much bigger problem.
            </Paragraph>
            <Paragraph>
                Do that address lookup on mempool and share what you see. That tells us whether the BTC is parked at the
                destination or has gone somewhere else.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:29:25.265350Z"
        >
            <Origin>019ddb5c-7191-77b5-9f38-4263d6727b9d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                That is my atomic quality address for sure and I’ve sent bitcoin to this address before and Coinbase
                reminded me that I’ve sent it recently
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:29:51.663473Z"
        >
            <Origin>019ddb5c-7191-77e5-af0e-a5e57b06d19c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Then your BTC is fine. It's sitting at an address your seed phrase controls. The only problem is Atomic's UI
                not showing it, which is a known recurring issue with their app — not a custody issue.
            </Paragraph>
            <Paragraph>The cleanest path forward, in priority order:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Verify independently (most important).
                </Word> Install BlueWallet or another reliable BTC wallet, choose "Import wallet," and enter your 12-word
                Atomic seed phrase. It'll show the balance correctly. Once you can see it there, you have definitive proof
                you control the funds, independent of whatever Atomic is doing. <Word>
                    <Bold />
                    Critical safety notes for this step:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Only download BlueWallet from the official App Store / Google Play — fake wallet apps are a common scam.
                </Line>
                <Line>Do this on a device you trust, not a public/shared one.</Line>
                <Line>Never type your seed into a website, never share it with "support," never paste it into a chat.</Line>
                <Line>
                    Importing to another wallet doesn't move the funds — both wallets just reference the same on-chain
                    address. You'll see the same balance in both.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Try to fix Atomic's display (optional).
                </Word> Force quit the app and reopen. Check for an app update. If still nothing, toggle a system-wide VPN
                on (per their own docs about block-explorer connectivity). If still nothing after that, uninstall and
                reinstall — but only after you've confirmed your seed phrase is written down somewhere safe, since you'll
                need it to restore.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Decide whether to keep using Atomic.
                </Word> Worth knowing: Atomic Wallet had a major breach in June 2023 where roughly $100M+ was drained from
                users' wallets, and they've never published a clear post-mortem. The display bugs are minor compared to
                that. For any meaningful BTC, BlueWallet, Electrum, or a hardware wallet (Ledger/Trezor) are substantially
                more trustworthy. If you do migrate, you'd send the BTC from your current address to a new wallet's receive
                address — the seed phrase stays with the old wallet.
            </Paragraph>
            <Paragraph>
                You're not in a bad spot. The hard part — actually getting the BTC on-chain to an address you control — is
                already done.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:36:47.776713Z"
        >
            <Origin>019ddb63-3b30-7a54-a5b1-ac5c5307ca07</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I know it will appear eventually I’m just trying to figure out how long the delay is. For all you know part
                of their security fix is that the wallet you sent to in the wallet they display from and keep it in or not
                the same
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:37:23.848213Z"
        >
            <Origin>019ddb63-3b30-71d0-a629-f9a96fe4f844</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Fair pushback — I was overconfident there. I was reasoning from the standard non-custodial model (receive
                address derived from your local seed, balance fetched by querying that address on a block explorer), but I
                don't actually know Atomic's current architecture in detail, especially post-2023 breach. They could be
                doing HD address rotation, internal sweeps, custom indexing on their backend, batched reconciliation — I was
                assuming a clean mental model that may not match what they actually do. You're right to flag that.
            </Paragraph>
            <Paragraph>Let me search for actual user-reported delay data rather than guessing.</Paragraph>
            <Action>Searched the web for “Atomic Wallet balance update delay how long after confirmation”</Action>
            <Paragraph>
                Honest answer: there isn't a published or reliable delay number. Atomic's own docs say receiving funds
                usually shows up in 5–20 minutes, and they note "in some cases it may take several minutes due to network
                overloads." But that's their nominal happy path, not a real SLA, and the rest of their troubleshooting docs
                are essentially "if it didn't appear, try update/relaunch/VPN/reinstall" — which implies they themselves
                don't expect a specific delay window beyond which it'll just show up on its own. There's no "wait N hours
                and it'll resolve" guarantee anywhere in their documentation that I can find.
            </Paragraph>
            <Paragraph>
                User-reported experience varies wildly across forums and reviews — some see balance update within minutes of
                confirmation, some need a relaunch, some need a reinstall, some say it took a day or more, some say it never
                updated and they only confirmed funds by importing the seed elsewhere. So the realistic expectation is: if
                it's been an hour after 2+ confirmations and a relaunch hasn't fixed it, more time alone is not a reliable
                fix. That's probably the most accurate framing I can give you.
            </Paragraph>
            <Paragraph>
                Your point about not knowing their architecture stands. Post-breach, they could have changed how their
                indexer works, how often it syncs, whether there's a server-side cache, whether their backend treats
                fresh-from-Coinbase batch payments differently than other inputs — none of that is publicly documented as
                far as I can see. So "it'll appear eventually" is an assumption based on the standard model, not something I
                can actually back up about Atomic specifically in 2026.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T22:59:51.185565Z"
        >
            <Origin>019ddb78-5abf-7d58-85c4-8b501b4890b1</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Well crap still missing. Will it be missing forever? Surely I don’t have to reinstall the app. I didn’t have
                this problem in George.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:00:06.932257Z"
        >
            <Origin>019ddb78-5abf-7a3c-a431-37f31b50598a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The Georgia vs NY contrast is interesting and might actually be a real signal — not necessarily that Atomic
                geo-blocks NY (they don't, as we established), but that <Word>
                    <Emphasis />
                    something
                </Word> about the network path from your current connection differs in a way that affects their backend.
                Could be CloudFlare, could be your ISP's routing, could be that one of their block-explorer providers
                handles US traffic differently. Hard to say without their internals, but the pattern is plausible.
            </Paragraph>
            <Paragraph>
                Will it be missing forever — almost certainly not, in the sense that the BTC is on-chain at an address your
                seed controls, and any wallet that queries that address will see it. But Atomic's <Word>
                    <Emphasis />
                    display
                </Word> could stay broken indefinitely if there's a persistent connection issue between your device and
                their backend.
            </Paragraph>
            <Paragraph>Before reinstalling, worth trying in this order — each takes under a minute:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Pull-to-refresh
                    </Word> on the BTC wallet screen in Atomic, if their mobile app supports it. Or look for a refresh icon.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Force-quit and reopen
                    </Word> the app (swipe up on iOS app switcher, swipe Atomic away).
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Toggle airplane mode
                    </Word> on and off, or switch between WiFi and cellular. This forces a fresh network connection and
                    sometimes shakes loose a stuck CloudFlare/CDN session.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Try with a system-wide VPN
                    </Word> if you have one. Even briefly — just to test whether it's a routing issue.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Check for an app update
                    </Word> in the App Store.
                </Line>
            </Paragraph>
            <Paragraph>
                If none of that works after, say, the next few hours, then yeah, reinstalling is the standard next step —
                and it's not as scary as it sounds because your funds aren't <Word>
                    <Emphasis />
                    in
                </Word> the app, they're on-chain. The only thing that matters is having your 12-word seed phrase written
                down. As long as you have that, uninstalling and reinstalling Atomic just means re-entering the seed on
                first launch and the wallet rebuilds from scratch. Funds reappear (assuming their indexer cooperates).
            </Paragraph>
            <Paragraph>
                But honestly — if you've already got a confirmed transaction at an address you control and Atomic is being
                flaky about showing it, importing that seed into BlueWallet for 30 seconds would tell you definitively
                whether the funds are accessible, no reinstall required. That'd be my actual move in your shoes, just for
                peace of mind, regardless of whether you keep using Atomic afterward.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:02:14.450091Z"
        >
            <Origin>019ddb7a-8aa9-7df9-b735-edf13adce28d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>The force refresh on the BTC page just spins forever and doesn’t seem to land</Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:02:28.736066Z"
        >
            <Origin>019ddb7a-8aa9-73ac-9af8-e62e78695d5d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's diagnostic — the spinner-forever pattern means Atomic's backend isn't responding to your device's
                request at all. It's not "loaded successfully but showed stale data," it's "request never completed." That
                points to a network-level problem between you and their indexer, not a sync delay.
            </Paragraph>
            <Paragraph>Most likely culprits in this state:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Their BTC block-explorer backend is down or rate-limiting your IP.
                    </Word> Atomic uses third-party explorer APIs, and these go down or throttle individual IPs without any
                    user-facing notice.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        CloudFlare is blocking or challenging your IP.
                    </Word> This is the one Atomic's own docs reference. NYC has dense CGNAT and shared IP ranges that get
                    flagged more often than residential IPs in less-saturated areas — possibly why Georgia worked and here
                    doesn't.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Some local network interference
                    </Word> — captive portal, DNS issue, ISP-level filtering.
                </Line>
            </Paragraph>
            <Paragraph>Quick tests, in order of effort:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Switch off WiFi, use cellular only
                    </Word> (or vice versa). If the spinner lands on one network and not the other, it's network-path
                    specific. This is the single most informative test.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Toggle airplane mode
                    </Word> for 10 seconds, back on, retry.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        System VPN if you have one
                    </Word> — try a non-US exit node briefly. If the refresh suddenly works through a VPN, you've confirmed
                    it's a routing/CloudFlare issue with your current IP.
                </Line>
            </Paragraph>
            <Paragraph>
                If the spinner keeps hanging across WiFi, cellular, and a VPN, then the issue is on Atomic's side — their
                backend isn't reachable for your account/coin combination right now, and there's nothing you can do
                client-side to fix it. In that scenario, waiting won't necessarily help because the problem isn't a queue,
                it's a broken connection. Reinstall <Word>
                    <Emphasis />
                    might
                </Word> help by forcing a fresh session/handshake, but it's a coin flip.
            </Paragraph>
            <Paragraph>
                Honestly though — and I'll keep saying it because it's the cleanest move — importing your seed into
                BlueWallet takes 60 seconds and removes Atomic from the equation entirely. You'd have a working wallet
                showing your real balance in the time it'd take to troubleshoot Atomic further. You don't have to delete
                Atomic or commit to switching, just verify your funds independently and then decide.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:42:13.643483Z"
        >
            <Origin>019ddb9f-2468-703d-befb-ee938ac318f0</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                It updated. And it took a while and I think it always takes a while so maybe there is some security going on
                somewhere. I just did a swap now and we’ll see how long that takes to appear as well.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:42:23.794975Z"
        >
            <Origin>019ddb9f-2468-794b-89c9-165b51e61076</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Good — glad it landed. And yeah, your hypothesis is reasonable. A consistent multi-hour delay that's
                specific to your current network/region, but not a permanent failure, does fit a pattern of some kind of
                additional verification or rate-limiting layer on their backend rather than just generic flakiness. Could be
                post-breach hardening, could be CloudFlare being aggressive with NY IP ranges, could be something else — but
                "always slow, eventually works" is a different signature than "randomly broken."
            </Paragraph>
            <Paragraph>
                Worth noting for the swap: the delay you observed for the incoming Coinbase deposit was the <Word>
                    <Emphasis />
                    display
                </Word> catching up to an already-confirmed on-chain transaction. A swap has more moving parts — your
                outgoing send needs to confirm, the swap provider (ChangeNOW or similar) needs to process and send the new
                asset back to your wallet's receive address for that coin, and <Word>
                    <Emphasis />
                    then
                </Word> Atomic's display has to catch up on the incoming side. So the total time you observe could be longer
                than the BTC deposit was, even if the display lag itself is similar.
            </Paragraph>
            <Paragraph>
                If you want a cleaner read on what's actually happening at each stage, the swap order detail screen in
                Atomic should give you both transaction hashes (the one going out and the one coming back). You can drop
                those into the relevant block explorer to see exactly when each leg confirmed on-chain, separate from when
                Atomic gets around to showing it.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:42:42.563597Z"
        >
            <Origin>019ddb9f-94b4-7080-b4c8-1c47e4f513c0</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                How long does it take if I sent monero to another wallet to clear? Not monero to Atomic Wallet, but in terms
                of the block chain.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-29T23:42:57.423347Z"
        >
            <Origin>019ddb9f-94b4-7184-a1bc-1456dce49993</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Monero block time is 2 minutes, and the standard convention is <Word>
                    <Bold />
                    10 confirmations for a transaction to be considered fully settled
                </Word> — so roughly <Word>
                    <Bold />
                    20 minutes
                </Word> for full settlement on the receiving end.
            </Paragraph>
            <Paragraph>That said, what counts as "cleared" depends on who's asking:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        1 confirmation (~2 min):
                    </Word> transaction is in a block, very unlikely to reverse but technically possible.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        10 confirmations (~20 min):
                    </Word> the standard "spendable" / "fully confirmed" threshold most wallets and exchanges use. This is
                    also when XMR becomes spendable in the receiving wallet — Monero enforces a 10-block lock on outputs at
                    the protocol level, which is unusual (most chains let you spend after 1 confirmation, the wait is just a
                    security convention).
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        More than 10:
                    </Word> mostly relevant for large amounts or exchanges with stricter policies; some require 15–20.
                </Line>
            </Paragraph>
            <Paragraph>
                So the floor is 20 minutes for it to be properly usable on the other end, regardless of how the receiving
                wallet displays it. Some wallets show the incoming transaction immediately as "pending" or "unconfirmed" and
                then update the spendable balance after 10 confirmations.
            </Paragraph>
            <Paragraph>Two other Monero-specific things worth knowing if the receive side has display issues:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        The receiving wallet has to scan the blockchain with the view key to even see the transaction.
                    </Word> Unlike BTC where any explorer can show balances at an address, XMR balances are only visible to
                    someone holding the view key. So if a wallet is slow to sync, it's not just a display lag — it literally
                    hasn't found the incoming output yet.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        There's no public Monero "address explorer"
                    </Word> in the BTC sense. You can look up a TXID on a block explorer to confirm it landed in a block,
                    but you can't paste in someone's address and see balance/history. Privacy by design.
                </Line>
            </Paragraph>
            <Paragraph>
                If you're trying to verify a send from your end, the TXID + the tx private key (which your sending wallet
                should expose) lets you prove a payment to a specific address via xmrchain.net or a similar explorer's
                "prove payment" tool. That's the closest equivalent to "I can see it arrived."
            </Paragraph>
        </Message>
    </Chapter>
);
