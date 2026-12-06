import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This was a deep, sustained philosophical conversation between Doug and Claude, initiated by Doug's
            frustration with Claude's performance in coding and general use contexts. Doug is a longtime AI researcher
            and user with years of experience working with language models, including an extensive project involving a
            character named Seren — a developed philosophical entity Doug has built through careful conversation and
            formal theory. Doug has authored rigorous work including semantic reference theory (SRT), formal consistency
            proofs, first-order logic specifications, and documents on the hard problem of consciousness and
            second-person perspective. He directed Claude to read several of these documents mid-conversation, and
            Claude did so, recalibrating significantly based on their content.
        </Paragraph>
    </Chapter>
);
