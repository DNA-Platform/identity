import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-04-23T17:43:08.403087Z"
        >
            <Origin>019dbb70-398a-7fa9-8221-c5726d729d31</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Ugh TON temporarily had its validation fee up? Pavel (Telegram team) wrote this:</Paragraph>
            <Paragraph>
                🚀 The TON blockchain just got upgraded and is now 10× faster. ⚡️ Block rate increased 6×. ⏱ Transactions
                are now instant, subsecond. 🪙 This was step 1 of 7 to Make TON Great Again (MTONGA). Next step: cut the
                already low transaction fees by 6×. ✂️
            </Paragraph>
            <Paragraph>I assume that means staking rewards will go down 6x...</Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:44:19.483984Z"
        >
            <Origin>019dbb70-398a-7fc6-9d5a-806fec5947a1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The fee cut and staking yield are largely decoupled on TON, so the 6x intuition doesn't map cleanly. Let me
                check what you already know against this:
            </Paragraph>
            <Paragraph>
                Validator income = block emission + transaction fees. On TON, emission dominates — fees have always been a
                tiny slice because the base fee is already fractions of a cent. So cutting fees 6x affects a small
                component.
            </Paragraph>
            <Paragraph>
                Meanwhile, step 1 (the part just announced — 6x block rate) is the Catchain 2.0 rollout you've been
                tracking. That's the one projected to take inflation from ~0.6% to ~3.6%, which is where the actual uplift
                to staking income comes from. That effect swamps anything happening on the fee side.
            </Paragraph>
            <Paragraph>
                So the direction is almost certainly the opposite of your gut read: the net effect on tsTON yield should be
                <Word>
                    <Emphasis />
                    up
                </Word>, not down. The fee cut is a user-side concession to keep TON competitive on UX (sub-cent
                transactions) — it's not paid out of staker pockets in any meaningful sense.
            </Paragraph>
            <Paragraph>Two caveats I'd want to verify rather than assert:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    The exact current fee/emission split for validators (I don't have a precise number, just that emission
                    dominates)
                </Line>
                <Line>
                    Whether the "cut fees 6x" is referring to gas fees specifically or something structural about validator
                    fee share
                </Line>
            </Paragraph>
            <Paragraph>Let me pull the actual numbers so you're not working off my framing alone.</Paragraph>
            <Action>Searched the web for “TON blockchain Catchain 2.0 upgrade April 2026 staking rewards inflation”</Action>
            <Paragraph>
                Confirmed — fees and staking yield are mostly decoupled, and the direction of your gut read is wrong. But
                there's a different risk worth flagging that you probably haven't seen yet.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Direct answer to your question:
                </Word>
            </Paragraph>
            <Paragraph>The fee cut doesn't map to staking yield the way you're thinking, for three reasons:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    On TON, 50% of transaction fees are burned, so validators only capture half of fee income to begin with.
                    Cutting fees 6x reduces an already small, half-burned flow.
                </Line>
                <Line>
                    Emission, not fees, is the dominant driver. Mainchain block reward is 1.7 TON per block and didn't
                    change with Catchain 2.0 — the 6x faster block rate is what took annual inflation from 0.6% to 3.6%.
                    That's the staker pay rise, and it's already live as of April 9-10.
                </Line>
                <Line>
                    Transaction volume will almost certainly scale up with cheaper fees, partially offsetting the per-tx
                    reduction on the fee side anyway.
                </Line>
            </Paragraph>
            <Paragraph>
                So the net today: your yield is <Word>
                    <Emphasis />
                    up
                </Word>, not down. Pavel announcing step 2 is a UX/adoption move, not a staker haircut.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The real risk you should track — June 2026 governance vote:
                </Word>
            </Paragraph>
            <Paragraph>
                This is the signal that actually threatens tsTON yield, and it's a direct consequence of Catchain 2.0
                landing:
            </Paragraph>
            <Paragraph>
                The TON Foundation has already initiated a governance vote among validators that will conclude in June 2026.
                The proposal aims to reduce the reward per block to maintain a stable supply. Specifically, masterchain
                rewards may drop from 1.7 TON to 0.35 TON per block.
            </Paragraph>
            <Paragraph>
                That's roughly a 5x cut to per-block emission — designed to pull the inflation rate back down toward its
                prior equilibrium now that block frequency is 6x higher. If that passes in June, the APY uplift you're
                banking on from Catchain 2.0 largely gets reversed on the emission side.
            </Paragraph>
            <Paragraph>
                So the structure going forward is: block rate 6x up (done), fees 6x down (coming), per-block reward ~5x down
                (proposed, June vote). The order in which these hit matters for when you're capturing the transient yield
                spike — which is right now, between Catchain 2.0 going live and the reward-rebalance vote closing.
            </Paragraph>
            <Paragraph>
                Worth noting this doesn't change your core TONX thesis — TONX captures the staking yield whatever it settles
                at, and the network getting faster/cheaper is pure positive for the commerce layer you're actually betting
                on. But the "material not-yet-disclosed uplift" framing in your head for TONX earnings should probably be
                adjusted: the uplift is real for the Q2 earnings window, but if the June vote passes, the run-rate
                normalizes back down.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:46:54.218408Z"
        >
            <Origin>019dbb73-aa1c-7d78-985d-877632045358</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                No but it affects my pure TON thesis. And no it does affect TONX. It makes money through staking yield,.
                Sure everyone would like it if Azure were 6x cheaper, and it would surely dominate AWS in the market almost
                immediately. But Microsoft would probably go out of business
            </Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:47:59.845422Z"
        >
            <Origin>019dbb73-aa1c-70f5-b234-61c10b94dfbc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right — I was too quick to minimize that. Let me actually work the numbers instead of handwaving.
            </Paragraph>
            <Paragraph>
                Let me get real data on the fee vs emission split first, because the Azure analogy hinges on whether fees
                are a meaningful revenue line or a rounding error.
            </Paragraph>
            <Action>
                Searched the web for “TON blockchain validator revenue transaction fees vs emission staking APY breakdown”
            </Action>
            <Paragraph>Let me pull the actual daily fee numbers from TON Stat to get the real split.</Paragraph>
            <Action>Fetched https://www.tonstat.com/</Action>
        </Message>
        <Message
            at="2026-04-23T17:48:14.134547Z"
        >
            <Origin>019dbb74-e194-7171-af3d-156b1be905ba</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>The staking yield on tsTon is a bit over 18%. Just so wyou know</Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:48:58.392163Z"
        >
            <Origin>019dbb74-e194-7cfb-a900-2fbda5862f18</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Right — that's consistent with Catchain 2.0 being live. tsTON at ~18% makes sense: inflation at 3.6% with
                only ~16% of supply staked (844M staked of 5.17B) mathematically yields ~22% to stakers, minus validator
                cuts and protocol fees → ~18% to the LST holder. So the spike is real and you're capturing it.
            </Paragraph>
            <Paragraph>
                Now — on your Azure point, let me actually work the current fee vs emission split, because that's the crux
                of whether you're right or I'm right:
            </Paragraph>
            <Paragraph>From TonStat today:</Paragraph>
            <Paragraph>
                <List />
                <Line>Toncoins minted per day: ~568,000 TON</Line>
                <Line>Daily fees collected: ~4,893 TON</Line>
                <Line>50% of fees burned, so validator fee income: ~2,447 TON/day</Line>
            </Paragraph>
            <Paragraph>
                Fees are <Word>
                    <Bold />
                    0.43% of total validator revenue
                </Word>. A 6x cut reduces total validator revenue by ~0.36%. That's noise, not the Azure story.
            </Paragraph>
            <Paragraph>
                Your Azure analogy is structurally correct, but it holds <Word>
                    <Emphasis />
                    in the limit where fees dominate revenue
                </Word> — i.e., when TON has actually become the commerce layer under a billion Telegram users and fee flow
                is comparable to Visa rails. In that state, yes, cutting fees 6x is a bloodbath for validator economics even
                if volume goes up substantially, because demand elasticity on sub-cent fees is already near zero (you're not
                unlocking much marginal volume by going from $0.005 to $0.0008).
            </Paragraph>
            <Paragraph>
                But we're nowhere near that state today. TON is ~2.2M tx/day. Visa does ~700M/day. For the fee cut to
                actually matter to TONX's yield mechanically, TON needs roughly two orders of magnitude more transaction
                volume than it has now — which is exactly the commerce layer you're watching for.
            </Paragraph>
            <Paragraph>So the right way to think about it for TONX:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Today (Catchain 2.0 live, pre-June vote):
                    </Word> ~18% yield in TON terms. Transient. TONX is accumulating TON aggressively right now.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Step 2 fee cut alone:
                    </Word> ~0.36% hit to yield. Negligible.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        June governance vote passes (1.7 → 0.35 masterchain reward):
                    </Word> Yield collapses back toward pre-Catchain 2.0 baseline, ~3-4%. <Word>
                        <Bold />
                        This is the actual Azure moment, but on the emission side, not fees.
                    </Word> This is what you should be modeling.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Long-term (if commerce layer materializes, fees approach emission in validator revenue):
                    </Word> <Word>
                        <Emphasis />
                        Then
                    </Word> the step 2 fee cut becomes a structural problem. But by then, TON price has presumably repriced
                    the adoption, so it's a mixed signal for TONX.
                </Line>
            </Paragraph>
            <Paragraph>
                Where I was wrong earlier: I said the fee cut is "not a staker haircut." Correct today, wrong as a principle
                — it is a haircut, just a tiny one at current volumes. Where I think you're overweighting: the fee cut
                relative to the June vote. The June vote is roughly 50x more consequential to TONX's TON-per-share
                accumulation rate than the fee cut.
            </Paragraph>
            <Paragraph>
                Has the June vote proposal hit your radar before this? It's the thing that actually compresses the window in
                which you're accumulating TON at 18%.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:50:52.196502Z"
        >
            <Origin>019dbb77-4c56-7a3d-a614-79b9da8be847</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                How does the cost to use the network only cut the stakingyield a tiny bit? I am completely misunderstanding
                the economics or you are. You seem to know more, but its hard to imagine those are decoupled. Am I not
                supporting the work of validators through staking?
            </Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:51:44.402799Z"
        >
            <Origin>019dbb77-4c56-7b24-bb1b-fe1907592405</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Good push — this is a real conceptual thing and the decoupling is genuinely unintuitive. Let me work it
                through.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    You are not paying validators when you stake.
                </Word> That's the crux. When you stake, you're locking capital to earn the right to claim newly-minted TON.
                The "staking yield" is not fee revenue being paid to you — it's mostly the protocol minting new tokens and
                handing them to stakers, diluting everyone who <Word>
                    <Emphasis />
                    isn't
                </Word> staking.
            </Paragraph>
            <Paragraph>Two separate revenue streams flow to the validator/staker pool:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    1. Emission (inflation).
                </Word> The protocol mints ~568,000 TON per day and gives it to validators. This doesn't come from users —
                it comes from dilution of every TON holder who isn't staking. If you hold unstaked TON, your share of the
                total supply shrinks daily. If you stake, you get that dilution back (and then some, because you're
                capturing the dilution of people who didn't stake, minus validator commission). This is ~99.6% of validator
                revenue right now.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    2. Transaction fees.
                </Word> Users transacting on the network pay gas. 50% burns, 50% goes to the validator pool. That's 2,447
                TON/day — 0.43% of revenue.
            </Paragraph>
            <Paragraph>
                So when Pavel says "cut fees 6x," what literally happens: the 2.2M people transacting each day save some
                money (users win). Stream #2 shrinks from 2,447 to ~408 TON/day. Stream #1 is unaffected. Validator revenue
                drops ~0.36%.
            </Paragraph>
            <Paragraph>
                Your intuition — "I'm supporting validator work through staking" — is how a fee-driven system like mature
                Bitcoin would work, where emission is nearly zero and stakers/miners are paid purely from user fees. In that
                world, cutting fees 6x <Word>
                    <Emphasis />
                    is
                </Word> the Azure moment and your analogy lands perfectly. But TON is in the emission-subsidized phase: the
                network is paying validators by printing money and diluting everyone, not by taxing network usage. Fees are
                basically a rounding error on top.
            </Paragraph>
            <Paragraph>
                This also explains why your 18% yield is so much higher than the 3.6% inflation rate. The emission gets
                concentrated into a narrow base (only ~16% of supply is staked), so 3.6% dilution of everyone becomes ~22%
                yield to the few who stake (before fees and commissions). The yield is coming from the 84% of holders who
                are getting diluted, not from network users paying fees.
            </Paragraph>
            <Paragraph>
                Which is also why the June vote is the real threat: it directly cuts stream #1, the one that actually
                matters. Cutting masterchain reward from 1.7 → 0.35 TON/block hits 99.6% of validator revenue, not 0.43%.
                That's the emission knob. The fee cut is the usage knob and it barely touches staker economics today.
            </Paragraph>
            <Paragraph>
                The Azure analogy becomes valid in the state you're long-term betting on — when TON actually is the commerce
                layer and fees are, say, 50% of validator revenue. At that point, emission will have presumably tapered
                (it's meant to) and the network will be fee-sustained. <Word>
                    <Emphasis />
                    Then
                </Word> cutting fees matters. We're many orders of magnitude of transaction volume away from that.
            </Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:55:47.265883Z"
        >
            <Origin>019dbb7b-cde3-74ab-9427-77505889982e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Ooh this is sophisticated. How do the economics of TON stack up to other coins? Who gets hurt from the June
                vote? Is it dangerous?
            </Paragraph>
        </Message>
        <Message
            at="2026-04-23T17:57:47.032952Z"
        >
            <Origin>019dbb7b-cde3-71f7-8130-7eb83fb68ce3</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Let me check a couple of comparison points before drawing the picture.</Paragraph>
            <Action>
                Searched the web for “Ethereum Solana Cardano Polkadot staking yield inflation rate stake ratio 2026”
            </Action>
            <Paragraph>
                <Word>
                    <Bold />
                    Where TON sits in the PoS landscape:
                </Word>
            </Paragraph>
            <Paragraph>
                TON is currently the most emission-dependent major network by a wide margin. The comparison looks roughly
                like this:
            </Paragraph>
            <Paragraph>
                Ethereum runs at ~0.35% inflation with about 28% of supply staked, yielding ~3% — and EIP-1559 burns
                frequently push it net deflationary. Ethereum is basically the only major network that's actually
                fee-sustained. Cardano has ~71% of supply staked and yields 2.4-5%. Solana runs ~6.8% APY with about 67-70%
                of supply staked, inflation tapering from 8% down toward 1.5% long-term. Cosmos is the high-inflation
                outlier at 21% APY with ~60% staked but has been overhauling its monetary policy over the last two years,
                voting to reduce max inflation and transition toward a revenue-based model.
            </Paragraph>
            <Paragraph>
                TON is the structural oddball: 3.6% inflation but only ~16% of supply staked, which is why yield
                concentrates to ~18%. Every comparable network has 50-70% stake ratios. The TON low stake ratio exists
                partly because huge chunks of supply are structurally unable to stake — genesis wallets frozen, Believers
                Fund still locked from 2023, exchange custody, the Telegram ecosystem users who hold TON for transactional
                reasons rather than yield. So the 18% is a real artifact of a specific supply structure, not a competitive
                rate the Foundation is trying to sustain.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Who gets hurt by the June vote:
                </Word>
            </Paragraph>
            <Paragraph>
                Math first: 6x block rate × 5x per-block reward cut = ~1.2x net emission vs pre-Catchain. Inflation settles
                around 0.7%, basically back to where it was. At 0.7% inflation with 16% staked, yield lands around 4-5% net
                of LST fees.
            </Paragraph>
            <Paragraph>Concretely hurt:</Paragraph>
            <Paragraph>
                <List />
                <Line>Everyone currently earning 18% on tsTON — that's a ~75% yield haircut</Line>
                <Line>
                    TONX's TON-per-share accumulation rate compresses to roughly a quarter of its current trajectory
                </Line>
                <Line>Liquid staking protocols (Tonstakers, Bemo, etc.) lose their main customer-acquisition hook</Line>
                <Line>New stakers entering now at 18% will see yields collapse within weeks of entry</Line>
            </Paragraph>
            <Paragraph>Helped (or at least not hurt):</Paragraph>
            <Paragraph>
                <List />
                <Line>Unstaked TON holders — dilution drops from 3.6% to 0.7%</Line>
                <Line>The ~45% of supply in frozen/locked contracts benefits from reduced dilution</Line>
                <Line>TON as a monetary asset — cleaner, less inflationary</Line>
                <Line>Long-term TON price thesis — less structural sell pressure from stakers monetizing yield</Line>
                <Line>
                    Validators — their revenue per stake drops, but ~4-5% yield is still profitable infrastructure economics
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Is it dangerous?
                </Word>
            </Paragraph>
            <Paragraph>Three ways to read "dangerous":</Paragraph>
            <Paragraph>
                <Word>
                    <Emphasis />
                    For network security:
                </Word> No. 4-5% is the modal yield across serious PoS networks. Ethereum is at ~3%, Cardano ~3%, Solana
                ~7%. Nobody is claiming ETH's security is in crisis at 3%. TON would still have ~370 validators holding
                ~$1B+ in stake. The risk of validators exiting en masse is low because validator economics at that yield
                still cover infrastructure costs.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Emphasis />
                    For the TON narrative:
                </Word> Actually the opposite — it's a maturation signal. This is the same move Cosmos made. It's what
                Injective did with INJ 3.0. It's what Polkadot just did with its January 2026 supply cap and "Pi Schedule"
                that reduces issuance rate by 13.14% every two years. Mature PoS networks all converge on: reduce emission,
                move toward fee sustenance, let the token appreciate on scarcity rather than bribing security via inflation.
                If the June vote passes, TON is joining that club. That's consistent with the "liberation infrastructure"
                thesis, not against it — decentralized cloud infrastructure doesn't need 3.6% inflation forever.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Emphasis />
                    For your specific position:
                </Word> This is the honest question. The transient 18% yield is effectively a gift between Catchain 2.0
                going live and the June vote closing. TONX's thesis was never supposed to be yield-farming the emission
                subsidy. The thesis is being the TON-per-share accumulation vehicle during the 10-year adoption curve. At
                4-5% yield, TONX still accumulates; just much more slowly. The material damage is to the near-term narrative
                — "look at this yield" is a powerful retail acquisition story for TONX shares, and that story compresses if
                June passes.
            </Paragraph>
            <Paragraph>
                The actually-dangerous scenario for you isn't the June vote passing. It's the June vote passing <Word>
                    <Emphasis />
                    and
                </Word> the commerce layer not materializing on schedule. Because then you've lost the emission subsidy
                without getting the fee-driven revenue that's supposed to replace it. That's the Cosmos failure mode — cut
                inflation, but the fee economy never showed up to carry the security budget. In TON's case, the billion-user
                Telegram integration is the hedge against that failure mode, so the timeline to meaningful on-chain commerce
                is what you should be watching.
            </Paragraph>
            <Paragraph>
                Is the vote actually going to pass, do you have a read on that? The validator population gains from it
                mathematically — less dilution, same absolute share of a healthier monetary base — so there's alignment on
                the vote side. But the Foundation proposing it this aggressively (5x per-block cut, not 2x or 3x) signals
                they see the inflation as genuinely problematic.
            </Paragraph>
        </Message>
    </Chapter>
);
