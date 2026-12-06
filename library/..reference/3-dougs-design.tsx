import { Chapter, Means, Paragraph, Synopsis, Title } from '@dna-platform/public';
import { Caption } from '../.manual/20-the-bookshelf~code.tsx';
import { Volume } from '../.manual/19-the-cover~code.tsx';
import { chapter as DesignCover } from '../.design/.cover';
import { chapter as DesignSynopsis } from '../.design/.synopsis';

export const chapter = () => (
    <Chapter>
        <Volume>{DesignCover()}</Volume>
        <Title>[[ Dougs Design ]]</Title>
        <Paragraph>
            <Caption />
            Every page of this library was decided in <Means>$[[ Dougs Design ]]</Means> first.
        </Paragraph>
        <Synopsis>{DesignSynopsis()}</Synopsis>
    </Chapter>
);
