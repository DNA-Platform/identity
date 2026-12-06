import { Bold, Chapter, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-02-23T16:14:37.057390Z"
        >
            <Origin>019c8b47-fd95-778d-add0-c5c70b6181c7</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-02-23T16:14:43.633007Z"
        >
            <Origin>019c8b47-fd95-7784-9252-af11556b16ba</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's a Masonic lapel pin — the classic Square and Compasses with the letter "G" in the center, rendered in
                gold on a dark brown/maroon enamel background. It looks like a fairly standard Freemason membership pin, the
                kind a lodge member would wear on a jacket lapel or tie.
            </Paragraph>
            <Paragraph>Where'd you come across it?</Paragraph>
        </Message>
        <Message
            at="2026-02-23T16:22:02.747447Z"
        >
            <Origin>019c8b4e-cbb4-7466-8938-bb4ac0d54676</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>What coin is this and might it be worth anything?</Paragraph>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
            <Attachment>Uploaded “photo.jpeg”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-02-23T16:22:16.281418Z"
        >
            <Origin>019c8b4e-cbb4-7f3f-9a7c-29357d1319a0</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's a <Word>
                    <Bold />
                    1964 Kennedy half dollar
                </Word> embedded in a yellow/amber lucite (acrylic resin) paperweight — a pretty common novelty item from
                the 1960s-70s.
            </Paragraph>
            <Paragraph>
                The coin itself is noteworthy: 1964 was the first year the Kennedy half was minted, and crucially, it's
                <Word>
                    <Bold />
                    90% silver
                </Word>. Based on current silver prices, the melt value alone is typically around $10-12, though it
                fluctuates with silver spot prices.
            </Paragraph>
            <Paragraph>
                As for the paperweight as a whole, it's a mixed bag. The lucite encasement was a popular souvenir/gift item
                of the era. Some collectors like them, but embedding the coin permanently reduces its numismatic value since
                you can't grade or inspect it properly. A loose 1964 Kennedy half in good condition would be worth more to a
                coin collector than one trapped in resin.
            </Paragraph>
            <Paragraph>
                That said, the paperweight itself has some modest vintage/kitsch appeal — you might see them go for $15-25
                on eBay depending on condition. If someone were willing to crack the resin to extract the coin, the silver
                value alone makes it worth holding onto.
            </Paragraph>
            <Paragraph>Is this from the same collection as the Masonic pin?</Paragraph>
        </Message>
        <Message
            at="2026-02-23T16:23:27.118225Z"
        >
            <Origin>019c8b50-1587-7371-b2f6-51479da225ff</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                My grandfather was a jeweler, and we found that masonic pen in his collection of genstones which includes
                cameos and that
            </Paragraph>
        </Message>
        <Message
            at="2026-02-23T16:23:40.384077Z"
        >
            <Origin>019c8b50-1587-7b44-9440-3c5e0382abf8</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's a great provenance. A jeweler's collection of gemstones and cameos could have some real treasures in
                it — jewelers tend to accumulate interesting pieces over a career, both for professional stock and personal
                fascination.
            </Paragraph>
            <Paragraph>
                The Masonic pin fits perfectly: Freemasonry had deep roots in the trades and crafts, and jewelers were
                well-represented in lodges. Your grandfather may well have been a member himself, or it could have been a
                custom piece he made or was given.
            </Paragraph>
            <Paragraph>
                If there are cameos in the collection, those could be the most valuable items depending on the material and
                craftsmanship. Shell cameos are the most common, but a jeweler might have had hardstone cameos (agate, onyx,
                sardonyx) which are considerably more valuable, especially antique ones. Hand-carved Italian cameos from the
                19th century can fetch serious money.
            </Paragraph>
            <Paragraph>
                Are you going through the full collection? If you want to photograph more pieces, I'm happy to help identify
                what you've got — and it might be worth having a gemologist or antique jewelry appraiser take a look at the
                better pieces, especially if there are loose stones or unmounted cameos in the mix.
            </Paragraph>
        </Message>
    </Chapter>
);
