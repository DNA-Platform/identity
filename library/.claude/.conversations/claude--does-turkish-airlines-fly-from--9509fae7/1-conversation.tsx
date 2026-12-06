import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-02-10T07:56:21.729580Z"
        >
            <Origin>019c468d-26fc-71cd-bafb-5d542bbafbae</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Does Turkish Airlines fly from Antalya from Tbilisi? Is Pegasus related to Turkish Airlines? Dos one own the
                other? What is the max baggage number that Pegasus allows? I was allowed to check something like 8 or 10
                items if I pay extra. The context is a move. I am willing to pay to get my boxes to travel with me
            </Paragraph>
        </Message>
        <Message
            at="2026-02-10T07:57:16.193075Z"
        >
            <Origin>019c468d-26fc-71cd-bafb-5d550fe66824</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Let me look into all of this for you.</Paragraph>
            <Action>Searched the web for “Turkish Airlines Antalya Tbilisi direct flight”</Action>
            <Action>Searched the web for “Pegasus Airlines Turkish Airlines ownership relationship”</Action>
            <Action>Searched the web for “Pegasus Airlines maximum checked baggage pieces extra luggage limit”</Action>
            <Action>
                Searched the web for “Pegasus Airlines maximum number checked bags pieces allowed purchase extra”
            </Action>
            <Action>Fetched https://www.flypgs.com/en/travel-services/flight-services/additional-baggage</Action>
            <Action>
                Searched the web for “Pegasus Airlines extra checked baggage how many kg can buy weight concept”
            </Action>
            <Paragraph>Here's what I found on all your questions:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Turkish Airlines: Antalya to Tbilisi
                </Word>
            </Paragraph>
            <Paragraph>
                Turkish Airlines does fly the Antalya–Tbilisi route, but it doesn't operate nonstop flights. It offers
                connecting flights (typically through Istanbul), with around 289 connecting flights per week. For nonstop
                service on this route, Pegasus and SunExpress are the carriers — Pegasus offers about 7 nonstop flights per
                week, and SunExpress has 3 per week. The flight is only about 2–2.5 hours direct.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Pegasus and Turkish Airlines: No ownership relationship
                </Word>
            </Paragraph>
            <Paragraph>
                They are completely independent companies. Pegasus Airlines is owned by the Turkish private equity firm Esas
                Holding AS, which was acquired in 2005 by the Sabancı family. Turkish Airlines is majority-owned by the
                Turkish government (through the Turkey Wealth Fund). They are competitors — Pegasus is Turkey's leading
                low-cost carrier while Turkish Airlines is the full-service flag carrier. Neither owns any part of the
                other. Pegasus does have codeshare agreements with several airlines, but the relationship with Turkish is
                purely that they're both Turkish-based carriers competing on similar routes.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Pegasus baggage for a move
                </Word>
            </Paragraph>
            <Paragraph>
                This is where it gets interesting for your situation. Most Pegasus flights (including Turkey to Georgia) use
                the "Weight Concept" rather than a piece concept. This means you get a total weight allowance and can split
                it across as many bags as you like, as long as each individual piece stays under 32 kg. The standard checked
                dimension limit is 158 cm linear (length + width + height).
            </Paragraph>
            <Paragraph>
                The system works by purchasing extra kilograms online in advance. Buying online in advance could cost
                anywhere from €25 to €50 for 20 kg on a European route, while paying at the airport could run €10–15 per kg.
                You can keep adding weight in increments (5 kg, 10 kg, 20 kg chunks).
            </Paragraph>
            <Paragraph>
                However, here's the catch for a move: I couldn't find a published hard cap on the <Word>
                    <Emphasis />
                    number
                </Word> of individual pieces — it's all weight-based. The practical limit is whatever total kilos you
                purchase, split across bags each under 32 kg. If you recall being able to check 8–10 items, that would be
                consistent with buying, say, 200+ kg of allowance and splitting it across many bags. You'd want to call the
                Pegasus call center directly (they're 24/7) to confirm the maximum number of pieces they'll accept at
                check-in for a single passenger, because even with unlimited purchased weight, there may be practical limits
                on how many individual items they'll process.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For the Antalya→Tbilisi move, my suggestion:
                </Word> Since you're looking at a family of four travelers, buying significant extra baggage across multiple
                tickets on Pegasus could let you move a lot of boxes at once on that direct nonstop flight. Also worth
                noting that Pegasus has a cargo service (Pegasus Cargo) — for a move, it might be worth checking whether
                shipping some boxes as cargo is more cost-effective than excess baggage fees. The call center number from
                Turkey is <Word>
                    <Bold />
                    0888 228 12 12
                </Word>.
            </Paragraph>
        </Message>
        <Message
            at="2026-02-10T08:24:37.012111Z"
        >
            <Origin>019c46a7-03b8-7aa1-b535-1c421c9cade2</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                No I am one person, and may need as many as 12 bags, 20kg each (I have a scale). And I need this all at
                once.
            </Paragraph>
        </Message>
        <Message
            at="2026-02-10T08:25:09.431702Z"
        >
            <Origin>019c46a7-03b8-7e6b-a94a-76e1f5f1dfca</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's 240 kg total. Let me see if Pegasus has a hard cap on the number of pieces per passenger for a single
                flight.
            </Paragraph>
            <Action>
                Searched the web for “Pegasus Airlines maximum number bags per passenger checked luggage limit pieces”
            </Action>
            <Paragraph>Here's the bottom line on your 12 × 20 kg scenario:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What the weight concept means for you:
                </Word> Pegasus uses the Weight Concept on this route, meaning the total weight is what matters and you can
                split it across as many bags as you like, as long as each one stays within the 158 cm size limit. In theory,
                if you purchase 240 kg of allowance, you could check 12 bags at 20 kg each and every bag would be under the
                32 kg per-piece limit.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The problem:
                </Word> There's no published hard cap on number of pieces, but the online system only lets you add extra
                weight in 5, 10, and 20 kg increments, and there are practical limits to how much you can stack. For 240 kg
                on one ticket, you're almost certainly going to need to do this through the <Word>
                    <Bold />
                    Pegasus call center
                </Word> rather than the website. The per-kg rate at the airport is brutal (€10–15/kg), so you'd want this
                arranged and paid for in advance.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    My honest assessment:
                </Word> 12 checked bags for one passenger is operationally unusual and the check-in counter may balk even if
                you've paid. This is the kind of thing that needs explicit pre-authorization — not just buying extra kilos
                online and hoping it works at Antalya.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What I'd recommend:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Call Pegasus directly
                    </Word> (from Turkey: 0888 228 12 12, 24/7) and explain you need to check 12 bags totaling 240 kg on a
                    single Antalya→Tbilisi flight. Get written confirmation of what they'll accept and the total cost.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Compare with Pegasus Cargo
                    </Word> — they operate a cargo service and for 240 kg it might actually be cheaper and less logistically
                    stressful to ship as cargo on the same flight rather than as checked passenger baggage.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Compare with Turkish Airlines
                    </Word> through Istanbul — Turkish is a full-service carrier with generally more generous excess baggage
                    handling and established procedures for high-volume checked bags, though you'd have a connection.
                </Line>
            </Paragraph>
            <Paragraph>
                Given you're recovering from surgery and on one crutch, wrestling 12 bags through check-in and baggage claim
                is also a physical logistics question worth thinking through. Would it help to look into the Pegasus Cargo
                option or a shipping service between Antalya and Tbilisi?
            </Paragraph>
        </Message>
        <Message
            at="2026-02-10T08:28:16.764170Z"
        >
            <Origin>019c46aa-5f83-7808-a047-be668df42166</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Can you give me the Pegasus support number in English and a link for the wrbsite</Paragraph>
        </Message>
        <Message
            at="2026-02-10T08:28:30.352227Z"
        >
            <Origin>019c46aa-5f83-7849-b0bb-813a843e74ca</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Pegasus Airlines English customer service phone number contact”</Action>
            <Paragraph>Here you go:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Phone (from Turkey, English available):
                </Word> <Word>
                    <Bold />
                    0850 250 67 77
                </Word> — their call center provides service in Turkish and English languages and is available 24/7. If
                calling from outside Turkey, dial <Word>
                    <Bold />
                    +90 850 250 67 77
                </Word>.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Website:
                </Word> https://www.flypgs.com/en/contact/call-center
            </Paragraph>
            <Paragraph>
                You can also reach them through their "Write to Us" contact form at
                https://www.flypgs.com/en/write-to-us/call-centre if you'd rather have a written record of whatever they
                confirm about the 12-bag arrangement — which I'd recommend given the stakes.
            </Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:27:05.798764Z"
        >
            <Origin>019c46e0-3636-7434-8c2e-fa3c98cfa195</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Pegasus won’t take my call in english unless I am a rewards member. Is there no way to check the bag
                allowance? Otherwise I need another airline
            </Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:27:36.544027Z"
        >
            <Origin>019c46e0-3636-7579-b729-59cbbb6d3314</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's frustrating but unfortunately tracks with what I found — the English-language call center line
                appears to be tied to their BolBol membership program. A few options before giving up on Pegasus:
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Sign up for BolBol
                    </Word> — it's free, takes a few minutes at https://www.flypgs.com/en/bolbol — then you'd get access to
                    the English call center at <Word>
                        <Bold />
                        0850 399 17 01
                    </Word>
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Email them
                    </Word> at info@flypgs.com or use the "Write to Us" form — slower, but you'd get it in writing
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Have Ana call in Turkish
                    </Word> — she could ask the specific question about maximum number of checked pieces for one passenger
                    on the Antalya–Tbilisi route and what 240 kg of extra baggage would cost
                </Line>
            </Paragraph>
            <Paragraph>
                But if you'd rather just find an airline where this is straightforward, let me check what else flies that
                route.
            </Paragraph>
            <Action>Searched the web for “Turkish Airlines excess baggage maximum pieces checked per passenger”</Action>
            <Paragraph>
                Good news — Turkish Airlines actually publishes a clear hard cap. A maximum of 230 kg or 10 pieces of extra
                baggage can be purchased at one time via Turkish Airlines online channels. Each piece cannot exceed 32 kg.
            </Paragraph>
            <Paragraph>
                So with Turkish Airlines you could do <Word>
                    <Bold />
                    10 extra pieces at ~20 kg each = 200 kg
                </Word>, plus whatever your ticket includes (typically 20–30 kg in Economy depending on fare). That gets you
                close to your 240 kg target across 12 bags. You might need to buy a higher fare class or call them for the
                last couple of pieces beyond 10.
            </Paragraph>
            <Paragraph>
                The trade-off is Turkish Airlines doesn't fly Antalya–Tbilisi nonstop — it would connect through Istanbul,
                which with 12 bags and a crutch is not ideal. But Turkish has English-speaking customer service and
                transparent online excess baggage purchasing.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The Pegasus workaround is still the simplest path
                </Word> if Ana can make a quick Turkish-language call to confirm the piece limit and cost for 12 bags on the
                direct Antalya–Tbilisi route. That one call could save you a connection and a lot of hassle.
            </Paragraph>
            <Paragraph>
                Alternatively, signing up for BolBol (free, takes 2 minutes) would unlock English phone support:
                https://www.flypgs.com/en/bolbol
            </Paragraph>
            <Paragraph>What would you prefer to do?</Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:31:46.144261Z"
        >
            <Origin>019c46e4-7fe1-7c50-bc78-4b79a6698440</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Translate to Turkish pmease:</Paragraph>
            <Paragraph>Hello!</Paragraph>
            <Paragraph>
                I am planning a move from Antalya to Tbilisi. I will need to bring between 8 and 12 checked bags, each no
                more than 20 kg, and I will be traveling alone. Is this something I can purchase for one of the direct
                flights? If so, how much can I expect to pay?
            </Paragraph>
            <Paragraph>Thank you, Doug</Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:31:52.072108Z"
        >
            <Origin>019c46e4-7fe1-7acb-b8cf-d1461b6225b9</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Merhaba!</Paragraph>
            <Paragraph>
                Antalya'dan Tiflis'e taşınmayı planlıyorum. 8 ile 12 arasında kayıtlı bagaj getirmem gerekecek, her biri 20
                kg'ı geçmeyecek ve tek başıma seyahat edeceğim. Bunu direkt uçuşlardan biri için satın alabilir miyim? Eğer
                mümkünse, ne kadar ödemeyi beklemeliyim?
            </Paragraph>
            <Paragraph>Teşekkür ederim, Doug</Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:33:05.645359Z"
        >
            <Origin>019c46e5-b4d3-776d-9b4b-b680d17cf14f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Translate to Turkish:</Paragraph>
            <Paragraph>Baggage Allowance: Antalya to Tbilisi</Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:33:08.868786Z"
        >
            <Origin>019c46e5-b4d3-799b-badf-d63e60130cc5</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Bagaj Hakkı: Antalya - Tiflis</Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:33:56.179913Z"
        >
            <Origin>019c46e6-7b01-7839-97d6-e3d37bd19913</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Hoe long do you think it will take to get a response? I wrote in Turkish</Paragraph>
        </Message>
        <Message
            at="2026-02-10T09:34:06.671667Z"
        >
            <Origin>019c46e6-7b01-7cfb-879c-a88e9cdf43d9</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Based on what I've seen from Pegasus customer service experiences, expect <Word>
                    <Bold />
                    1–3 business days
                </Word> for a reply via the "Write to Us" form. Some people report hearing back within 24 hours, but
                Pegasus's customer service reputation isn't stellar, so it could stretch longer.
            </Paragraph>
            <Paragraph>A few tips to improve your odds:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Check your spam folder
                    </Word> — their replies sometimes end up there
                </Line>
                <Line>
                    If you don't hear back in 3 days, submit again or try emailing <Word>
                        <Bold />
                        info@flypgs.com
                    </Word> with the same message
                </Line>
                <Line>
                    If Ana has a free moment, a quick phone call to <Word>
                        <Bold />
                        0850 250 67 77
                    </Word> would likely get the answer in 5 minutes — much faster than waiting on email
                </Line>
            </Paragraph>
            <Paragraph>
                Also worth noting: if you end up wanting to book this, buying the extra baggage online is significantly
                cheaper than at the airport, so getting the answer sooner gives you more time to plan and save on the per-kg
                cost.
            </Paragraph>
        </Message>
    </Chapter>
);
