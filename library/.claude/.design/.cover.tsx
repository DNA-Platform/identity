import { Author, Chapter, Paragraph, Subject, Svg, Title } from '@dna-platform/public';
import { Illustration, Scheme, Volume, Window } from '../../.manual/19-the-cover~code.tsx';
import { PortfolioCover as Cover } from '../../.manual/25-the-portfolio~faces.tsx';
import { chapter as SubjectCover } from '../.cover.tsx';
import { chapter as StoryCover } from '../../.librarian/.cover.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Volume>{SubjectCover()}</Volume>
        <Volume>{StoryCover()}</Volume>
        <Scheme
            ground="#eef1f7"
            band="#bcc8e2"
            bandInk="#2a3a63"
            foot="#e6a69a"
            footInk="#7d3429"
            ink="#2a3a63"
        />
        <Window
            x="-40"
            y="-18"
        />
        <Title>[[ Claudes Design ]]</Title>
        <Author>*[[ Doug ]]( The Librarian )</Author>
        <Subject>**[[ Claude ]]( Dougs Claude )</Subject>
        <Paragraph>
            <Illustration />
            <Svg>![[ illustration.svg ]]</Svg>
        </Paragraph>
    </Chapter>
);
