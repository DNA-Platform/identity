import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-06-07T16:03:42.963393Z"
        >
            <Origin>019ea2d3-9e1a-71c0-9540-132cb0cc9ac0</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I’m looking for a town to vacation in for a few days that’s near to me, but not Batumi. I heard that there’s
                maybe a town that’s worth visiting 15 minutes of the road but I’m open to other options. What are the
                options?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:04:24.584167Z"
        >
            <Origin>019ea2d3-9e1b-744c-9d14-509d1e4d9830</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “best small towns to visit near Tbilisi for a short getaway not Batumi”</Action>
            <Paragraph>
                The town you're probably thinking of is <Word>
                    <Bold />
                    Sighnaghi
                </Word> — the walled "city of love" in Kakheti. It sits a short detour off the main Kakheti highway (roughly
                a 15-minute turn-off), and it's the classic "worth stopping for" recommendation: cobbled streets, a medieval
                wall you can walk, viewpoints over the Alazani Valley, and wine everywhere. About 1.5–2 hrs from Saburtalo.
            </Paragraph>
            <Paragraph>Given you want a few secluded days near Tbilisi and not Batumi, the realistic clusters:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Sighnaghi / Kakheti wine country
                    </Word> (~1.5–2 hrs) — wine, valley views, quiet boutique guesthouses. Telavi is the larger town nearby
                    if you want more services.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Borjomi
                    </Word> (~2–2.5 hrs) — leafy spa town, mineral springs, forested national park right at the edge.
                    Relaxed, walkable, good for unwinding.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Bakuriani
                    </Word> (~2.5–3 hrs) — mountain/ski town above Borjomi; quieter and greener in summer, snow in winter.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Gudauri
                    </Word> (~2 hrs) — alpine resort on the Military Highway, very scenic, lots of standalone chalets ideal
                    for seclusion. Kazbegi/Stepantsminda is another hour further if you want the big mountain scenery.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Dashbashi Canyon / Tsalka
                    </Word> (~1.5 hrs) — newer draw, glass bridge over a canyon, genuinely off-the-tourist-track and rural.
                </Line>
            </Paragraph>
            <Paragraph>
                If you want maximum seclusion, Gudauri or rural Kakheti give you the most standalone-cabin Airbnb stock. If
                you want a town to stroll with cafés and a bit of charm, Sighnaghi or Borjomi.
            </Paragraph>
            <Paragraph>
                Want me to pin any of these on a map, or are you set to dig into Airbnb once you've picked a region?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:06:06.456828Z"
        >
            <Origin>019ea2d5-cefe-7ef3-a724-3d9e58daf06c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>That doesn’t sound like something 15 minutes from Batumi nor on the coast</Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:06:39.218559Z"
        >
            <Origin>019ea2d5-cefe-7f11-89b5-e1797616aec5</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Got it — you mean a coastal town near Batumi, not a Tbilisi day trip. Let me check the current picture.
            </Paragraph>
            <Action>
                Searched the web for “coastal towns near Batumi worth visiting Gonio Kvariati quieter than Batumi”
            </Action>
            <Paragraph>
                Right — that's <Word>
                    <Bold />
                    Gonio
                </Word>, about 15 minutes south of Batumi. That's the one people mean by "worth the short trip." It has a
                Roman-era fortress (Gonio-Apsaros) right across the road from a wide pebble beach, the water's noticeably
                cleaner and calmer than central Batumi, and it's more rural — guesthouses and small cafés rather than
                high-rises.
            </Paragraph>
            <Paragraph>
                The whole south-of-Batumi coastal strip is your best bet for a few quiet days near the sea but away from the
                city:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Gonio
                    </Word> (~15 min) — Roman fortress, wide pebble beach, better water, low-key. The deep drop-off close to
                    shore means water shoes help.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Kvariati
                    </Word> (~3 km past Gonio) — the most "settle in and relax" pick: crystal-clear bay, set on a mountain
                    slope so you can get rooms with real sea views, has Adjara's only diving center. Quiet, minimal
                    nightlife.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Sarpi
                    </Word> (Turkish border, ~30 km) — dramatic cliffs, some of the cleanest water on the coast, very scenic
                    but smaller.
                </Line>
            </Paragraph>
            <Paragraph>North of Batumi if you'd rather:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Green Cape / Chakvi / Tsikhisdziri
                    </Word> (~15–20 min north) — quiet, leafy, near the Botanical Garden.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Kobuleti
                    </Word> (~30 km) — longer beaches, family-friendly, calmer than Batumi.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Ureki
                    </Word> (~55 km) — actual sand (rare here), the black magnetic sand spot, very Georgian-family in feel.
                </Line>
            </Paragraph>
            <Paragraph>
                For seclusion plus a sea view, Kvariati is the sweet spot; Gonio if you want a bit more to walk to and the
                fortress. Want me to pin these so you can see the layout, or are you good to search Airbnb along the
                Gonio–Kvariati stretch?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:08:25.906247Z"
        >
            <Origin>019ea2d7-ef42-743e-8d72-ae0239729f56</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Okay we want something on the sea. Of those options, which is a place where we could rent a spot and get a
                quiet beach feel? Rank order them for that but also highlight the differences
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:08:49.918464Z"
        >
            <Origin>019ea2d7-ef42-7812-9f72-60ad4e2747bf</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>For "rent a spot right on the sea + genuine quiet beach feel," here's the rank order:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Kvariati
                    </Word> — best fit. It's the quietest of the strip, the water is the clearest on the coast, and because
                    the village climbs a mountain slope you can actually rent a place with a real sea view rather than just
                    sea access. Minimal nightlife or noise by design. Downside: pebble beach (true of almost the whole
                    coast), and evenings cool fast because the hills block the late sun.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Tsikhisdziri / Green Cape
                    </Word> (north side) — quiet, green, cliff-and-cove scenery near the Botanical Garden. More
                    secluded-feeling and leafy than the southern beaches, with some nicer standalone stays. Slightly more
                    spread out, so "walk to the beach" depends on the exact rental — worth checking on the map before
                    booking.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Gonio
                    </Word> — quiet and rural with the Roman fortress as a bonus, wide pebble beach, cleaner water than
                    Batumi. A notch more developed/visited than Kvariati, and the sea drops off steeply close to shore
                    (water shoes help). Good if you want a little more to walk to.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Ureki
                    </Word> — the only place with real sand, which changes the whole beach feel. Trade-off: it's farther
                    (~55 km / ~1 hr from Batumi) and is its own Georgian-family destination, so it's a commit rather than a
                    "near Batumi" base. Quiet, but a different vibe — health-tourism, low-key.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Sarpi
                    </Word> — stunning cliffs and the cleanest water, but it's tiny, sits right on a busy border road, and
                    prices run high. Better as a scenic stop than a settle-in base.
                </Line>
            </Paragraph>
            <Paragraph>
                I'd skip <Word>
                    <Bold />
                    Kobuleti
                </Word> for what you want — quieter than Batumi but a sprawling resort town, not the intimate quiet feel.
            </Paragraph>
            <Paragraph>
                Net: <Word>
                    <Bold />
                    Kvariati
                </Word> for sea-view + quiet on the south end, <Word>
                    <Bold />
                    Tsikhisdziri/Green Cape
                </Word> if you want green and secluded on the north end. Want me to pin those two so you can compare the
                layout before searching Airbnb?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:10:58.780592Z"
        >
            <Origin>019ea2da-43ea-7bc2-968b-ba7e0b05e8b5</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, can you rewrite the list while just pondering the first one because having a Mountain View and sea
                access at the same time sounds nice but I don’t think it’s practical because otherwise I’m walking up and
                down the mountain
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:10:59.252464Z"
        >
            <Origin>019ea2da-43eb-7e60-a874-2b810ab67c0f</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Nothing was written in this message</Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:11:01.870769Z"
        >
            <Origin>019ea2da-5092-7222-bb4f-c0420a63bf83</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, can you rewrite the list while just pondering the first one because having a Mountain View and sea
                access at the same time sounds nice but I don’t think it’s practical because otherwise I’m walking up and
                down the mountain
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:11:26.358537Z"
        >
            <Origin>019ea2da-5093-7164-ac13-605a968d64cc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Fair point — that's the real tradeoff with Kvariati. The sea view comes <Word>
                    <Emphasis />
                    because
                </Word> the village sits on a slope, so the view-y rentals are up the hill and the flat,
                walk-out-to-the-water rentals are down on the coastal strip without the view. You don't really get both in
                one spot; you pick one. So if easy beach access is the priority, Kvariati's main selling point (the view)
                drops away, and you're choosing it on quietness and water clarity alone.
            </Paragraph>
            <Paragraph>Re-ranked for "flat, walk-to-the-sea, genuinely quiet":</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Gonio
                    </Word> — now the top pick. It's flat right behind the beach, with guesthouses and small rentals a short
                    level walk from the water — no climbing. Quiet and rural, cleaner/calmer water than Batumi, and the
                    Roman fortress is right there. Only catch: the sea drops off steeply close to shore, so water shoes help
                    for getting in.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Kvariati (lower strip)
                    </Word> — still excellent for quiet and the clearest water on the coast. Book on the flat coastal
                    section and you get easy access; just accept you're giving up the slope view. Slightly smaller and
                    sleepier than Gonio.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Ureki
                    </Word> — the flat-access champion <Word>
                        <Emphasis />
                        and
                    </Word> the only real sand, so the easiest barefoot beach feel of the bunch. The trade is distance (~55
                    km / ~1 hr from Batumi) — it's its own destination rather than a "near Batumi" base.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Tsikhisdziri / Green Cape
                    </Word> (north) — beautiful and green, but be careful: these are capes and cliffs, so a lot of the
                    scenic stays sit <Word>
                        <Emphasis />
                        above
                    </Word> the water with a path or steps down — same walk-up-the-hill problem you're trying to avoid.
                    Workable only if you vet the specific rental's beach access on the map first.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Sarpi
                    </Word> — gorgeous cliffs and the cleanest water, but tiny, on a busy border road, and pricey. A scenic
                    stop, not a settle-in base.
                </Line>
            </Paragraph>
            <Paragraph>
                So for what you've described — flat, on the sea, quiet — it's <Word>
                    <Bold />
                    Gonio
                </Word> first, then <Word>
                    <Bold />
                    Kvariati's lower strip
                </Word>, with <Word>
                    <Bold />
                    Ureki
                </Word> as the sand option if you don't mind the extra drive. Want me to pin Gonio and Kvariati so you can
                see the beachfront layout before searching Airbnb?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:14:45.842219Z"
        >
            <Origin>019ea2dd-bb54-7385-bbab-53df5fc58169</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I’m not sure why you don’t think one can have a beach view by having an apartment right next to the beach
                though. But if you think there are a lot of apartments there that are right next to the beach, then that’s
                still can be highly ranked. I just need you to understand that there’s no way that a mountainous apartment
                isn’t going to restrict beach access unless there’s some sort of gondola that connects us to the beach.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:14:58.852803Z"
        >
            <Origin>019ea2dd-bb55-786c-a63f-287a0f0c45ae</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right, and I overcomplicated it. A flat apartment right on the beach has a sea view — the view is the
                water in front of you. I was treating "sea view" as if it required elevation, which is wrong. The only thing
                elevation buys you is a <Word>
                    <Emphasis />
                    wider/higher
                </Word> panorama, and that's not worth trading away beach access for. So we agree: a beachfront flat on the
                flat strip gives you both, and a unit up the slope just means stairs or a walk down.
            </Paragraph>
            <Paragraph>
                So the real question for Kvariati isn't "view vs. access" — it's simply <Word>
                    <Emphasis />
                    how much beachfront flat-strip rental stock exists there.
                </Word> Kvariati's flat coastal strip is fairly compact (it's a small village, the beach is roughly a
                kilometer), so there are beachfront places, just fewer of them than a bigger resort area. Gonio has a longer
                flat beachfront and more guesthouse/apartment stock right behind the sand. Both can absolutely give you a
                ground-level, sea-in-front-of-you apartment — Gonio just has more of them to choose from.
            </Paragraph>
            <Paragraph>
                I should be honest that I haven't verified live listing counts, so treat the "more stock in Gonio" as a
                general read of the two villages' size, not a confirmed inventory check.
            </Paragraph>
            <Paragraph>Re-ranked on what you actually want — beachfront apartment, sea in front, quiet:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Gonio
                    </Word> — longest flat beachfront of the quiet options and the most apartment/guesthouse stock right on
                    the sand. Best odds of finding a ground-level place with the water in front of you. Quiet, rural,
                    fortress next door.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Kvariati
                    </Word> — same beachfront-apartment feel and the clearest water on the coast, just a smaller strip so
                    fewer beachfront units. If you find one on the flat section, it's arguably the nicer quiet spot.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Ureki
                    </Word> — beachfront apartments plus actual sand, the easiest barefoot feel. Trade is the ~1 hr distance
                    from Batumi.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Tsikhisdziri / Green Cape
                    </Word> — more cliff-and-cove terrain, so beachfront-flat stock is thinner; vet the specific listing's
                    access.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Sarpi
                    </Word> — tiny, pricey, busy border road. Scenic stop, not a base.
                </Line>
            </Paragraph>
            <Paragraph>
                Want me to pin Gonio and Kvariati so you can eyeball the beachfront strip, then you take it to Airbnb from
                there?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:16:52.340679Z"
        >
            <Origin>019ea2df-a9e8-76a1-9054-c3953a63a3aa</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Great, I will look into them. Would you say that airbnb and booking.com are two of the better ways for an
                English speaker to book? Is there a better Georgian one that would be significantly cheaper if I have to
                translate? And what for the top three would be the sort of price difference?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T16:17:35.733704Z"
        >
            <Origin>019ea2df-a9e8-7d32-99ee-752a0adbd247</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Let me check the Georgian side and current price picture rather than guess.</Paragraph>
            <Action>
                Searched the web for “Georgian accommodation booking site MyHome Booking.com Airbnb Gonio Kvariati cheaper
                local”
            </Action>
            <Paragraph>On your three questions in order:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Airbnb + Booking.com — yes, those are the two best for an English speaker.
                </Word> Both are fully in English and take foreign cards. In Georgia specifically, Booking.com has the
                deeper inventory — most local guesthouses and small hotels list there first, and the Gonio/Kvariati strip is
                well covered. Airbnb has solid apartment and villa stock too but fewer total listings. I'd search both;
                Booking usually wins on guesthouse selection, Airbnb on whole-apartment/villa character.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Cheaper local route — yes, but it's "direct," not really a slicker platform.
                </Word> The Georgian-language options are SS.ge (ss.com) and MyHome.ge — classifieds with daily (დღიურად)
                rentals straight from owners, no platform commission, so prices can run meaningfully lower. They're
                Georgian/Russian only and you usually negotiate and pay cash. The bigger lever, honestly: Russian-language
                Facebook groups and Telegram channels for Адлжара/Батуми/Гонио/Квариати rentals, where Russian-speaking
                hosts post directly — that's squarely in Ana's wheelhouse and often beats Booking by the ~15% commission
                that's baked into listed prices. Trade-off: no platform protection or recourse if something's off, so it's
                better once you've got a feel for a specific host.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Rough price gradient for the top three
                </Word> — caveat first: these are ballpark, unverified for your dates, and summer (you're heading into peak
                July–August) pushes everything up sharply, so plug real dates into Booking to see live numbers.
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Gonio
                    </Word> — widest range. Budget guesthouse rooms roughly $30–50/night, decent beachfront apartments
                    ~$50–90, newer resort-complex units (pools, gym) $100–180+.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Kvariati
                    </Word> — similar to Gonio, trending a touch higher per night for comparable beachfront because it's
                    smaller and sought-after; clearest-water premium.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Ureki
                    </Word> — generally the cheapest of the three, more budget Georgian-family guesthouses, often
                    ~$25–45/night, with fewer premium options.
                </Line>
            </Paragraph>
            <Paragraph>
                So Gonio/Kvariati sit close together, Ureki undercuts both. Direct-booking through the Russian-language
                groups is where you'd shave the most off any of them.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:21:44.476658Z"
        >
            <Origin>019ea31b-0ced-78aa-b3d4-916d665ee024</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, I rented a car and I have a valid American drivers license. Will that work fine in Georgia and then also
                what are the differences between driving in Georgia and driving in the United States
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:22:49.964921Z"
        >
            <Origin>019ea31b-0cf0-7e9e-84ae-fc170568bb7d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Let me verify the license rule rather than guess — it's the kind of thing worth getting right.
            </Paragraph>
            <Action>
                Searched the web for “drive in Georgia on foreign US driver's license how long valid tourist 2026”
            </Action>
            <Paragraph>
                Quick but important distinction in those results: a lot of them are about the US <Word>
                    <Emphasis />
                    state
                </Word> of Georgia — I've filtered to the country.
            </Paragraph>
            <Paragraph>Let me grab the driving-conditions picture before answering the second half.</Paragraph>
            <Action>
                Searched the web for “driving in Georgia country road conditions tips aggressive drivers what to expect
                foreigners”
            </Action>
            <Paragraph>
                <Word>
                    <Bold />
                    The license — yes, you're fine.
                </Word> A valid US license works for driving in Georgia (the country) because it's in Latin script. To drive
                a rental car in Georgia, your regular driver's license is enough as long as it has Latin characters — you
                don't need an international driving permit. It's recognized for one year from the date of your last entry
                into the country, after which you'd need to exchange it or get a Georgian one. Two practical notes: carry
                your passport (police can ask for it to verify the license), and confirm directly with your rental company —
                some apply their own stricter rules (minimum age, deposit, occasionally asking for an IDP regardless of the
                law).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Differences from US driving:
                </Word>
            </Paragraph>
            <Paragraph>Structural (easy to adjust to):</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Same side — they drive on the <Word>
                        <Bold />
                        right
                    </Word>, left-hand-drive cars, like the US.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Metric
                    </Word>: speed in km/h, distances in km. Cameras enforce in km/h.
                </Line>
                <Line>
                    More <Word>
                        <Bold />
                        roundabouts
                    </Word> than you're used to; yield to traffic already in them.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        No right turn on red
                    </Word> — unlike most US states, a red light means stop, full stop, unless there's a green arrow.
                </Line>
                <Line>
                    Rental cars are often <Word>
                        <Bold />
                        manual
                    </Word> — confirm automatic when you book if you want one.
                </Line>
            </Paragraph>
            <Paragraph>Behavioral (the real adjustment):</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Driving is noticeably more <Word>
                        <Bold />
                        assertive than the US
                    </Word>. Expect frequent lane changes, tailgating, and overtaking on blind curves — minibuses
                    (marshrutkas) especially. Drive defensively and don't mirror it.
                </Line>
                <Line>
                    Turn signals are used inconsistently — people merge and turn without indicating, so don't rely on others
                    signaling.
                </Line>
                <Line>
                    The horn is communication, not aggression — a quick beep often means "I'm passing" or "heads up," not
                    anger.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Pedestrians
                    </Word>: drivers frequently don't stop at crossings, and jaywalking is common, so watch closely.
                </Line>
                <Line>Speed cameras are increasingly common near towns and on highways, and they're accurate.</Line>
            </Paragraph>
            <Paragraph>Roads:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Major highways like Tbilisi–Batumi are in good condition, well-marked, with signage in Georgian and
                    English. In the highlands, roads can be unpaved, narrow, steep, or seasonally closed, and a 4×4 becomes
                    closer to a necessity.
                </Line>
                <Line>
                    On rural roads, watch for <Word>
                        <Bold />
                        livestock
                    </Word> — cows on the road are a genuine, regular thing.
                </Line>
            </Paragraph>
            <Paragraph>
                One more worth knowing: Georgia has very low tolerance for drinking and driving, so treat it as effectively
                zero. For navigation, Google Maps and Yandex both work well locally. If you're staying on the Tbilisi–Batumi
                corridor and the coast, it's all good highway and very manageable.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:23:07.744608Z"
        >
            <Origin>019ea31c-52fb-7b97-87d8-0c64b84e7a81</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yes, this is a project that’s about the country of Georgia so please put a note to always filter things by
                the country of George. I never need to know anything in this chat about the state of Georgia in the United
                States.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:23:15.467075Z"
        >
            <Origin>019ea31c-52fb-791d-936b-6d1867ca5ecd</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Edited memory</Action>
            <Action>Edited memory</Action>
            <Paragraph>
                Done — noted. Georgia means the country here, always; I'll keep US-state results out entirely.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:23:38.806304Z"
        >
            <Origin>019ea31c-cb3d-7127-8573-51b95f4ad813</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, good so then tell me about the driving options and here’s the trick that you can put in memory too,
                which is to search in the Georgian language
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:25:04.832447Z"
        >
            <Origin>019ea31c-cb3d-7401-9595-1bf210839b8e</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Edited memory</Action>
            <Paragraph>Noted. Now let me look at the route options in Georgian.</Paragraph>
            <Action>Searched the web for “თბილისი ბათუმი გზა მანქანით რამდენი საათი 2026 მაგისტრალი მშენებლობა”</Action>
            <Paragraph>Let me verify the current highway status before I lay out the route.</Paragraph>
            <Action>
                Searched the web for “Tbilisi Batumi East-West highway Rikoti pass construction status 2026 driving time”
            </Action>
            <Paragraph>
                Here's the driving picture for Tbilisi → Gonio/Kvariati (the coast leg is ~15–20 km past Batumi).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Route — there's really one main corridor.
                </Word> The East–West Highway (E60) runs Tbilisi → Mtskheta → Gori → Khashuri → over/through the <Word>
                    <Bold />
                    Rikoti Pass
                </Word> → Zestaponi → Kutaisi → Samtredia, then turns south down the coast through Ureki → Kobuleti → around
                Batumi → Gonio/Kvariati. About <Word>
                    <Bold />
                    350 km to Batumi
                </Word>, plus the short hop south.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Time:
                </Word> realistically <Word>
                    <Bold />
                    ~5 hours
                </Word> by car right now, as little as ~4.5 hours without stops. Several renovated sections of the Rikoti
                Highway opened in 2023–2024, cutting roughly two hours off the old drive. The government keeps saying full
                completion (end of 2026) will bring it to ~3–3.5 hrs, but it's not there yet — so plan for 5.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Your main options/decisions:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Straight through vs. break it up.
                    </Word> It's doable in a day, but the drive passes some of Georgia's best stops. Natural break points:
                    <Word>
                        <Bold />
                        Gori
                    </Word> (Uplistsikhe cave city, a short detour), <Word>
                        <Bold />
                        Kutaisi
                    </Word> (Gelati monastery, Prometheus Cave, and the Martvili/Okatse canyons nearby), or a southward
                    detour at Khashuri to <Word>
                        <Bold />
                        Borjomi
                    </Word>. Any of these turns the transit into a two-part trip.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        The Rikoti bottleneck.
                    </Word> The Rikoti Tunnel is the single busiest point on the route — queues can run 30–60 minutes on
                    summer weekends and holidays; leaving early (before 8:00) avoids most of it.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Old road alternative.
                    </Word> The old Rikoti mountain road via Surami is still open and free, but adds ~45 minutes with steep
                    switchbacks — only worth it if the tunnel route is jammed or closed.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Practical notes for the drive:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Tolls are tiny but cash-gated.
                    </Word> A car pays only about 3–5 GEL total (Rikoti Tunnel ~2 GEL, Agara–Zestaponi ~1 GEL); Georgia uses
                    physical barrier gates, so carry small GEL notes since booth
                </Line>
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:25:51.314170Z"
        >
            <Origin>019ea31e-d137-7a65-a380-9eb311dfd98c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                No, you’re answering a completely different question which is that I need to understand if there are driving
                differences. I am from the United States so do they have different signs? Just red still being stopped in
                Greenville mean go. Are stop signs are also octagonal? These are sort of questions to guide you, but at the
                same time I legitimately don’t know the answer to the stop sogn one
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:26:11.485332Z"
        >
            <Origin>019ea31e-d138-7758-9696-dafab282a41b</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Got it — you're asking how the road <Word>
                    <Emphasis />
                    signs and signals
                </Word> themselves differ from what you know in the US, not the route. Let me lay that out.
            </Paragraph>
            <Paragraph>
                The short version: Georgia uses the <Word>
                    <Bold />
                    European (Vienna Convention) sign system
                </Word>, which is different in look from US signs, though the logic is learnable in a day.
            </Paragraph>
            <Paragraph>The specific things you asked:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Red and green lights
                    </Word> — same meaning. Red = stop, green = go, yellow/amber = prepare to stop. No surprise there. The
                    one real difference is <Word>
                        <Bold />
                        no right turn on red
                    </Word> (which I mentioned earlier) — a red light means stop and wait, unlike most US states.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Stop signs
                    </Word> — yes, <Word>
                        <Bold />
                        octagonal and red
                    </Word>, same shape you know. Georgia uses the international standard, so the octagon is universal. It
                    often reads "STOP" in Latin letters (sometimes alongside Georgian). So that instinct is safe.
                </Line>
            </Paragraph>
            <Paragraph>Where the bigger differences are:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Most signs are symbol-based, not word-based.
                    </Word> The US uses a lot of text signs (SPEED LIMIT 55, YIELD, WRONG WAY, DO NOT ENTER). Georgia/Europe
                    uses pictograms inside shapes, with few or no words. You read the shape and symbol, not text.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Sign shapes carry meaning:
                    </Word>
                </Line>
                <Paragraph>
                    <List />
                    <Line>
                        <Word>
                            <Bold />
                            Red-bordered circles
                        </Word> = prohibitions/limits (e.g., a number in a red circle is the speed limit; a red circle with
                        nothing = no entry for vehicles).
                    </Line>
                    <Line>
                        <Word>
                            <Bold />
                            Red-bordered triangles
                        </Word> = warnings (curve ahead, pedestrian crossing, livestock — point-up triangle, unlike the US
                        diamond-shaped yellow warning signs).
                    </Line>
                    <Line>
                        <Word>
                            <Bold />
                            Blue circles
                        </Word> = mandatory (must go this direction).
                    </Line>
                    <Line>
                        <Word>
                            <Bold />
                            Blue rectangles
                        </Word> = information (parking, services).
                    </Line>
                </Paragraph>
                <Line>
                    <Word>
                        <Bold />
                        Speed limits
                    </Word> are a <Word>
                        <Bold />
                        number in a red circle
                    </Word>, in <Word>
                        <Bold />
                        km/h
                    </Word>, not a black-and-white "SPEED LIMIT" rectangle in mph.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Yield
                    </Word> is a <Word>
                        <Bold />
                        downward-pointing white triangle with red border
                    </Word> — no "YIELD" text.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        No entry / one-way
                    </Word> uses the red circle with a white horizontal bar (the classic European "no entry"), versus the US
                    "DO NOT ENTER" / "WRONG WAY" text signs.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Priority roads
                    </Word> — Europe has a yellow diamond sign meaning "you have priority" and signs telling you when you
                    lose it. There's no direct US equivalent, so that one's genuinely new.
                </Line>
            </Paragraph>
            <Paragraph>
                Two behavioral ones that go with the signs: <Word>
                    <Bold />
                    roundabouts are common
                </Word> (yield to traffic already in the circle), and <Word>
                    <Bold />
                    place-name/direction signs on main routes are usually in both Georgian and Latin script
                </Word>, but rural ones can be Georgian-only.
            </Paragraph>
            <Paragraph>
                So: stop signs and traffic lights — trust your US instincts. Speed limits, warnings, and prohibitions —
                retrain your eye to read European shapes and symbols instead of text. Want me to pull up the actual Georgian
                sign chart with images so you can eyeball them before you drive?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:27:00.716026Z"
        >
            <Origin>019ea31f-dff2-737b-8796-cde7fa6bd2f3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>I’m driving with Ana. Who’s Russian will she recognize the signs?</Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:27:09.849422Z"
        >
            <Origin>019ea31f-dff2-7800-b817-9657037ae5ce</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — much more readily than you, actually. Russia uses the <Word>
                    <Bold />
                    same Vienna Convention sign system
                </Word> as Georgia, so the shapes, colors, and symbols are essentially identical to what she grew up with:
                the red-circle speed limits in km/h, the red triangle warnings, the blue mandatory circles, the European
                no-entry and yield signs. To her these aren't foreign signs to decode — they're the normal signs. She'll
                likely read them faster and more intuitively than you will.
            </Paragraph>
            <Paragraph>Two small caveats:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Text on signs.
                    </Word> Where a sign does have words, it'll be in Georgian (sometimes with Latin script on main routes),
                    not Russian or Cyrillic. But the genuinely important regulatory signs — stop, yield, speed, no-entry —
                    are symbol-based, so the lack of Russian text rarely matters. Place names and direction signs are where
                    she'd hit Georgian-only text on smaller roads.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Driving culture, not signs.
                    </Word> The signs will feel familiar; the <Word>
                        <Emphasis />
                        behavior
                    </Word> on the road (aggressive overtaking, inconsistent signaling) is its own thing and separate from
                    sign recognition.
                </Line>
            </Paragraph>
            <Paragraph>
                So between the two of you, she's the better-equipped sign-reader and you're the one with the rental in your
                name. If she's navigating, lean on her for reading the road signs — it'll genuinely be second nature to her.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:27:39.041620Z"
        >
            <Origin>019ea320-76bf-7b46-801b-263f98f19f71</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                And Google maps should get me there right it’s been working so far, but I haven’t used it for driving
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:27:51.593792Z"
        >
            <Origin>019ea320-76bf-7f67-be95-317c551e9fad</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — Google Maps works well for driving in Georgia and is one of the standard navigation choices there.
                Turn-by-turn, lane guidance, and live traffic all function normally, and it handles the Tbilisi–Batumi
                corridor fine.
            </Paragraph>
            <Paragraph>A few practical notes from the local context:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Waze is the other popular option
                    </Word> and many drivers in Georgia prefer it for live traffic and hazard/police alerts. Worth having as
                    a backup; you can cross-check if one routes oddly.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Yandex Maps/Navigator
                    </Word> is also widely used here and often has the most accurate local detail (it's strong across the
                    former-Soviet space) — and it's in Russian, so it may be the most comfortable for Ana to navigate from.
                    Could be a good division of labor: you drive, she navigates on Yandex.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Download an offline map
                    </Word> of the route before you go. Coverage on the highway is generally fine, but the Rikoti Pass is
                    mountainous with tunnels, and a cached map saves you if signal drops.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        The construction caveat I mentioned earlier matters here
                    </Word>: because sections of the highway are still being built and occasionally re-routed, Google's live
                    road layout is usually right but can lag a new opening or closure. If the app's directions ever clash
                    with what's physically signed/coned on the ground, follow the road crew and signage, not the screen.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        One quirk to expect
                    </Word>: in central Tbilisi and some towns, Google sometimes mishandles turn restrictions or one-way
                    streets. On the open highway it's reliable; in dense city cores, stay alert.
                </Line>
            </Paragraph>
            <Paragraph>
                So: trust it for the drive, keep an offline copy, and consider Yandex in Ana's hands as the local-detail
                backup. Want me to drop the Gonio/Kvariati end-point pins so you've got exact coordinates to navigate to
                once you pick a place?
            </Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:28:05.919378Z"
        >
            <Origin>019ea320-dfaa-7816-8bd4-11fb4838dc49</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Does Google support having an off-line app? It’s not something I know.</Paragraph>
        </Message>
        <Message
            at="2026-06-07T17:28:15.601769Z"
        >
            <Origin>019ea320-dfaa-75b1-b444-2daed6f617c6</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes — Google Maps has offline maps built in; it's a standard feature, no separate app needed. You download a
                chosen region to your phone in advance, and then navigation, search, and driving directions for that area
                work without a signal.
            </Paragraph>
            <Paragraph>How it works, roughly:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    In the Google Maps app, tap your <Word>
                        <Bold />
                        profile picture
                    </Word> (top right) → <Word>
                        <Bold />
                        Offline maps
                    </Word> → <Word>
                        <Bold />
                        Select your own map
                    </Word>.
                </Line>
                <Line>
                    You get a rectangle you can pinch/drag to cover the area you want — size it to span Tbilisi all the way
                    to Batumi/Gonio so the whole route's covered.
                </Line>
                <Line>
                    Tap <Word>
                        <Bold />
                        Download
                    </Word>. It saves to your phone and refreshes over WiFi when available.
                </Line>
            </Paragraph>
            <Paragraph>
                The one limitation worth knowing: <Word>
                    <Bold />
                    offline mode does driving directions and works fine, but it doesn't give you live traffic, lane guidance, or alternate-route re-routing
                </Word> the way the online version does — those need a connection. So offline is your safety net for when
                signal drops (the Rikoti tunnels, mountain stretches), not a full replacement.
            </Paragraph>
            <Paragraph>
                Given that, the realistic setup for your drive: you'll likely have signal most of the way on the main
                highway, so you'll get live traffic normally — the offline copy just keeps you from going blind in the dead
                spots. Download it on WiFi before you leave.
            </Paragraph>
            <Paragraph>
                One more option if you want belt-and-suspenders: <Word>
                    <Bold />
                    Yandex and Waze also support offline maps
                </Word>, so having the Georgia region cached in Yandex (Ana's Russian-language backup) covers you if Google
                ever stumbles.
            </Paragraph>
        </Message>
    </Chapter>
);
