import { About, Author, Autobiography, Chapter, Paragraph, Subject, Svg, Title } from '@dna-platform/public';
import { Illustration, Scheme, Volume, Window } from '../.manual/19-the-cover~code.tsx';
import { JournalCover as Cover } from '../.manual/28-the-journal~faces.tsx';
import { chapter as LibraryCover } from '../..reference/.cover.tsx';

export const chapter = () => (
    <Chapter>
        <Cover />
        <Autobiography />
        <Volume>{LibraryCover()}</Volume>
        <Scheme
            ground="#f5eedf"
            band="#d9c3a3"
            bandInk="#4a3626"
            foot="#a3b6cc"
            footInk="#2a4262"
            ink="#2f4a6a"
        />
        <Window
            x="-54"
            y="-33"
        />
        <Title>[[ Dougs Story ]]</Title>
        <Author>*[[ Doug ]]( The Librarian )</Author>
        <Subject>**[[ Library ]]( The Library )</Subject>
        <About>[[ The Librarian ]]</About>
        <Paragraph>
            <Illustration />
            <Svg>![[ illustration.svg ]]</Svg>
        </Paragraph>
    </Chapter>
);
