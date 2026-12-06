import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The user Doug sought urgent assistance finding orthopedic follow-up care in Tbilisi, Georgia for
            post-surgical recovery. He needed to establish care with an orthopedic surgeon and arrange physical therapy
            services, with SafetyWing insurance coverage being a key requirement. Claude provided detailed contact
            information for American Medical Centers (AMC) Tbilisi, confirming their SafetyWing direct billing
            capability and 24/7 availability. The conversation focused on practical logistics including WhatsApp
            scheduling options, website verification, and exploring home-based physical therapy due to mobility
            limitations.
        </Paragraph>
    </Chapter>
);
