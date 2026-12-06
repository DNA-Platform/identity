import { Bold, Chapter, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-08-18T18:45:21.599620Z"
        >
            <Origin>01a01632-55ca-776b-8b0f-518c1b714c47</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I’m in batumi. If I want to take my kids somewhere with a pool, how could I do that? Do any public options
                or hotels with a pool and day pass exist?
            </Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:45:42.842458Z"
        >
            <Origin>01a01632-55ca-7712-a0f8-5544d88d0291</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Batumi hotel pool day pass 2026”</Action>
            <Action>Searched the web for “Батуми бассейн дневной абонемент для детей отель разовое посещение”</Action>
            <Paragraph>
                Yes, both exist — several Batumi hotels sell day passes to non-guests, and there's one big non-hotel pool.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Best-documented options:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Sheraton Batumi
                    </Word> — outdoor Olympic-size pool in garden grounds, probably the best kid option. Hours 8:00–20:00;
                    95 GEL/day adults, 47.5 GEL kids under 12, free under 6. It also has a children's pool.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Le Méridien Batumi
                    </Word> — smaller indoor pool, towels provided, 7:00–23:00, 80 GEL/day. Central location.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Radisson Blu (Anne Semonin Spa)
                    </Word> — heated pool in the cold season; day pass includes pool, gym, and sauna. More spa than kid
                    venue, though.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Batumi Plaza
                    </Word> (shopping complex, not a hotel) — the city's largest pool, on the top floor, indoor with a
                    retractable roof in summer; jacuzzi and gym on site. Older sources list ~30 GEL per visit, but that
                    price is dated — worth calling to confirm.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Caveats:
                </Word> the Sheraton/Le Méridien prices above are from May 2026 and look current; the Batumi Plaza and other
                prices come from older articles and I couldn't verify them for right now. Kids' age policies vary — some
                hotel spa pools restrict young children, so confirm before going. Sheraton explicitly welcomes kids (free
                under 6), which makes it the safest bet.
            </Paragraph>
            <Paragraph>
                If the weather's good, the Sheraton outdoor pool is the obvious pick for a family day (~190 GEL for you plus
                two kids under 12, less if either is under 6).
            </Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:53:52.257463Z"
        >
            <Origin>01a0163a-2853-7c95-8294-9e284b2ade40</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I’m at a tall orbi circular hotel in batumi. There is a restaurant that is nice and extends out into ocean
                and probably has a beautiful ocean view right across the street. Figure out what restaurant and research it
            </Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:54:36.833756Z"
        >
            <Origin>01a0163a-2853-78a4-a376-3ba11278e17b</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Batumi restaurant on pier over the sea near Orbi City Khimshiashvili”</Action>
            <Action>Searched the web for “ресторан на пирсе Батуми новый бульвар Химшиашвили выходит в море”</Action>
            <Action>Searched places for “”</Action>
            <Action>Searched the web for “SeaView Restaurant Club Batumi Kaczynski пирс над морем Orbi”</Action>
            <Paragraph>
                The strongest match is <Word>
                    <Bold />
                    SeaView Restaurant Club
                </Word> — it sits directly on the beach at 8 Lech and Maria Kaczynski St, which is right across the street
                from the Orbi Beach Tower (the tall cylindrical Orbi building on Kaczynski). It's a large deck structure
                built out over the water.
            </Paragraph>
            <Paragraph>What I found about it:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Cuisine
                    </Word>: Asian, European, and Georgian cuisine, with hookah, karaoke, DJ sets, and a sea view; open 9:30
                    until 5:00. The menu also has a Lebanese section and a dedicated children's menu, plus pizza, pasta,
                    khachapuri, and seafood.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Reviews are mixed
                    </Word>: Google rating 3.7 from ~400 reviews. People consistently praise the location, sunset views, and
                    the Lebanese dishes; the recurring complaints are slow, disorganized service — forgotten orders, long
                    waits, and one reviewer describing a billing dispute. A Tripadvisor reviewer, though, described
                    attentive ownership, very clean facilities, and beach chairs with umbrella and towel for 30 GEL for the
                    whole day — so experiences vary a lot.
                </Line>
                <Line>
                    It leans club/lounge in the evening (loud music is a complaint in recent reviews), so lunch or early
                    dinner is probably the better family window.
                </Line>
                <Line>Phone: +995 598 17 17 22; it's also on Wolt if you'd rather just order to the room.</Line>
            </Paragraph>
            <Paragraph>
                One caveat on identification: "tall circular Orbi" fits Orbi Beach Tower on Kaczynski, and SeaView is the
                only restaurant structure extending over the water there. But if you're actually at Orbi City on
                Khimshiashvili (the twin curved towers), the beachfront spots across from that one are Montaña Seaside, Sea
                Pearl Cafe, and Shore House — none of which extend into the sea the way SeaView does. If the building you're
                seeing is on pilings over the water, it's SeaView.
            </Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:55:15.571414Z"
        >
            <Origin>01a0163b-6f70-78be-a65a-3de70c952cae</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>G17 seems to be what I am thinking of. Not sure its a restaurant</Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:55:30.747810Z"
        >
            <Origin>01a0163b-6f70-7399-b182-b50f9bfcee1a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “G17 Batumi pier over the sea”</Action>
            <Paragraph>
                Good call — <Word>
                    <Bold />
                    G17
                </Word> it is, and you're right that it's not just a restaurant. It's a concept venue built on a bridge
                extending into the sea on Batumi's New Embankment, combining dining, lounge, bar, a stage, and a patisserie,
                with regular live music performances. The address is 13 Sherif Khimshiashvili St — which puts it directly
                across from the Orbi towers, matching what you're seeing.
            </Paragraph>
            <Paragraph>What it actually is:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Their own branding calls it a "multifunctional venue by the glimmering Black Sea" with all-day dining
                    plus Dolci17, an in-house patisserie, and a separate event space called Stage17. It hosts concerts —
                    Boney M. played there, and tickets for events are sold through Georgian ticketing sites.
                </Line>
                <Line>
                    Hours 10:00–02:00, with a lunch menu, live music, parking, cards accepted; phone (+995) 511 44 17 17.
                </Line>
                <Line>
                    Food reviews are split. One Tripadvisor visitor praised the stylish, well-maintained premises, the
                    "unsurpassed" location in the sea, and tasty food (though small portions); another called it overpriced
                    diner-quality food with poor management.
                </Line>
                <Line>
                    Vibe shifts by time of day: daytime dining transforms toward a lively beach-club atmosphere with a
                    resident DJ as the sun sets.
                </Line>
            </Paragraph>
            <Paragraph>
                One inconsistency worth flagging: a couple of aggregator pages describe a "G17" as a 17th-floor rooftop sky
                bar. That doesn't match the pier location or the official address — either it's a second G17-branded space
                or the aggregator is just wrong. The venue you're looking at, on the bridge over the water at Khimshiashvili
                13, is the one described in the sources above.
            </Paragraph>
            <Paragraph>
                Practical read: fine for a daytime family lunch or the patisserie with the kids — it turns into a DJ/lounge
                scene in the evening.
            </Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:56:55.207816Z"
        >
            <Origin>01a0163c-f4b4-7001-9688-c3d9f678c8e8</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Okay so what is tge name of tge restaurant</Paragraph>
        </Message>
        <Message
            at="2026-08-18T18:56:58.864642Z"
        >
            <Origin>01a0163c-f4b4-79ef-934e-0dfcbe7eb57a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The restaurant is just called <Word>
                    <Bold />
                    G17
                </Word> — that's the name of both the venue and its restaurant. Within the complex, the named sub-parts are
                Dolci17 (the patisserie) and Stage17 (the event/concert space), but the all-day dining spot itself goes by
                G17. On Google Maps, Tripadvisor, and Wolt you'll find it listed under that name at 13 Sherif Khimshiashvili
                St.
            </Paragraph>
        </Message>
    </Chapter>
);
