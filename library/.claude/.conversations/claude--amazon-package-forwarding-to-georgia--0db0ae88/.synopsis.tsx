import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Douglas (Doug) Rubino is living in Tbilisi, Georgia (country) and working through the process of setting up
            US-to-Georgia package forwarding for personal ecommerce purchases, primarily from Amazon and other US online
            retailers. The conversation picked up from a prior interrupted session and covered evaluating forwarding
            services, selecting KiwiPost as the preferred provider, completing registration, navigating the declaration
            process, and getting a first test package (a $13.99 supplement order) successfully declared and queued for
            shipment. Doug's KiwiPost customer number is KW121157, his assigned US warehouse address is 2860 Ogletown Rd
            Bldg 2 Unit 3, KW 121157, Newark, DE 19713, phone +1 (717) 882-6709, and his selected pickup branch is
            Vazha-Pshavela VII Quarter 1 in Tbilisi (approximately 1.5 km from his home near Happy School on Sairme St
            in Saburtalo).
        </Paragraph>
    </Chapter>
);
