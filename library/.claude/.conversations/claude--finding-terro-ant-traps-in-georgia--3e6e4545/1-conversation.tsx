import { Bold, Chapter, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-03-29T11:44:35.400034Z"
        >
            <Origin>019d3969-7903-759d-ba73-b244c45dba9e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                There are these terro ant traps that work great in the us. Is there a georgian equivalent that I lcould find
                in glovo and wolt? What’s the closest thing?
            </Paragraph>
        </Message>
        <Message
            at="2026-03-29T11:45:17.961990Z"
        >
            <Origin>019d3969-7903-73eb-99b4-48abfad776e6</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Terro ant traps equivalent Georgia Tbilisi pest control”</Action>
            <Action>
                Searched the web for “ant bait trap borax Tbilisi Georgia Wolt Glovo средство от муравьев Тбилиси”
            </Action>
            <Action>Searched the web for “Combat Raid ant bait gel station Tbilisi Georgia extra.ge mymarket.ge”</Action>
            <Action>Searched the web for “гель от муравьев Combat Raid Tbilisi Wolt Glovo доставка”</Action>
            <Action>
                Fetched https://www.domino.com.ge/en/products-en/household-goods-en/household-chemicals-en/rodent-remedy-en/
            </Action>
            <Action>Searched the web for “Raid Combat ant bait station domino.ge extra.ge средство от муравьев”</Action>
            <Paragraph>
                The short answer: true borax-based slow-kill bait stations like Terro are hard to find in Georgia, but there
                are solid equivalents — the closest being <Word>
                    <Bold />
                    Raid Ant Gel
                </Word> and possibly <Word>
                    <Bold />
                    Combat
                </Word> bait stations.
            </Paragraph>
            <Paragraph>Here's the practical breakdown:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What's confirmed available in Tbilisi:
                </Word> Domino (the Georgian hypermarket chain) carries <Word>
                    <Bold />
                    Raid aerosol
                </Word> (ant + roach spray). That's a contact killer though — not the same mechanism as Terro. Raid also
                makes an <Word>
                    <Bold />
                    Ant Gel
                </Word> (thiamethoxam-based, bait-style) which is the closest functional equivalent to Terro: ants take it
                back to the colony and it kills the queen. This is widely sold across Europe/CIS and Domino tends to carry
                Raid's broader line.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For Wolt/Glovo specifically:
                </Word> Domino stores are on Glovo in Tbilisi, so if they stock Raid Gel (not just aerosol), that's your
                best bet. Search in the app for "Raid" or "инсектицид" / "მწერები" (insects in Georgian). Carrefour and
                Goodwill are also on these apps and may stock Combat bait stations.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If you can't find gel-style bait:
                </Word> The Russian-market equivalent that circulates widely in Georgia is <Word>
                    <Bold />
                    "Великий Воин"
                </Word> (Great Warrior) ant gel — diazinon + chlorpyrifos based, same colony-kill mechanism. It shows up on
                MyMarket.ge and occasionally through Wildberries.ge.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    DIY fallback
                </Word> (always available): borax + sugar + water in a bottle cap works identically to Terro. Borax (бура /
                борная кислота) is sold at pharmacies across Tbilisi — ask for <Word>
                    <Bold />
                    борная кислота
                </Word> (boric acid). Mix with powdered sugar 1:3. It's what Terro essentially is.
            </Paragraph>
            <Paragraph>
                Bottom line: check Glovo for Domino → search Raid; if you find the gel tube rather than the aerosol can,
                that's your Terro equivalent. Otherwise the pharmacy borax route is genuinely effective and takes 15 minutes
                to set up.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-29T11:46:11.446266Z"
        >
            <Origin>019d396a-f05c-767d-985d-ef34d919e0a7</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>I see these on glovo</Paragraph>
            <Attachment>Uploaded “IMG_3073.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-03-29T11:46:24.261448Z"
        >
            <Origin>019d396a-f05c-724b-b017-e4754b79b05f</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Neither of those works for ants — the Raid is mosquito repellent strips, and Dichlophos is a contact-kill
                spray (kills what it hits, doesn't reach the colony).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Try searching Glovo/Wolt for these terms instead:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>"муравей" (ant)</Line>
                <Line>"гель" (gel)</Line>
                <Line>"Combat"</Line>
                <Line>"ловушка" (trap)</Line>
            </Paragraph>
            <Paragraph>
                Also try Carrefour or Goodwill if they're on your Glovo — they tend to have broader household chemical
                sections than whatever store you're currently in.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Honest assessment though:
                </Word> the bait-station / slow-kill gel category just seems to be thinly stocked in Tbilisi delivery apps.
                The fastest reliable solution at this point is the <Word>
                    <Bold />
                    DIY borax route
                </Word>:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Buy <Word>
                        <Bold />
                        борная кислота
                    </Word> (boric acid) at any pharmacy — it's cheap, ~1-2 GEL, and every Georgian pharmacy carries it
                </Line>
                <Line>Mix with powdered sugar (сахарная пудра) 1:3 ratio, add a drop of water to make a paste</Line>
                <Line>Drop small amounts on bottle caps or scraps of cardboard near ant trails</Line>
            </Paragraph>
            <Paragraph>
                This is literally what Terro is. Works the same way — ants carry it back, queen dies, colony collapses over
                1-2 weeks. With kids in the house just keep the caps in spots they can't reach.
            </Paragraph>
        </Message>
    </Chapter>
);
