import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The person asked about unlocking additional playable characters in SoulCalibur VI for use in Versus mode,
            specifically inquiring whether beating Arcade mode was the method to do so. They requested the answer be
            provided in both English and Russian using simple language.
        </Paragraph>
    </Chapter>
);
