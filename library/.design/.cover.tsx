import { Author, Chapter, Paragraph, Subject, Svg, Title } from '@dna-platform/public';
import { Illustration, Scheme, Volume, Window } from '../.manual/19-the-cover~code.tsx';
import { PortfolioCover as Cover } from '../.manual/25-the-portfolio~faces.tsx';
import { chapter as LibraryCover } from '../..reference/.cover.tsx';
import { chapter as StoryCover } from '../.librarian/.cover.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Volume>{LibraryCover()}</Volume>
        <Volume>{StoryCover()}</Volume>
        <Scheme
            ground="#edf2f9"
            band="#b3c6e4"
            bandInk="#23407a"
            foot="#e6a69a"
            footInk="#7d3429"
            ink="#8a3a2f"
        />
        <Window
            x="-49"
            y="-20"
        />
        <Title>[[ Dougs Design ]]</Title>
        <Author>*[[ Doug ]]( The Librarian )</Author>
        <Subject>**[[ Library ]]( The Library )</Subject>
        <Paragraph>
            <Illustration />
            <Svg>![[ illustration.svg ]]</Svg>
        </Paragraph>
    </Chapter>
);
