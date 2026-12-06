import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.manual/.book';
import { chapter as Cover } from '../../../../.manual/.cover';
import { chapter as Synopsis } from '../../../../.manual/.synopsis';
import { chapter as Table } from '../../../../.manual/.table';
import { chapter as TheBook1 } from '../../../../.manual/1-the-book';
import { chapter as TheListing2 } from '../../../../.manual/2-the-listing';
import { chapter as TheTheme3 } from '../../../../.manual/3-the-theme';
import { chapter as TheDate4 } from '../../../../.manual/4-the-date';
import { chapter as InitializingALibrary5 } from '../../../../.manual/5-initializing-a-library';
import { chapter as DevelopingALibrary6 } from '../../../../.manual/6-developing-a-library';
import { chapter as TheRail7 } from '../../../../.manual/7-the-rail';
import { chapter as TheAuthorAndTheSubject8 } from '../../../../.manual/8-the-author-and-the-subject';
import { chapter as TheSwitch9 } from '../../../../.manual/9-the-switch';
import { chapter as TheManual10 } from '../../../../.manual/10-the-manual';
import { chapter as ThePanel11 } from '../../../../.manual/11-the-panel';
import { chapter as TheLayout12 } from '../../../../.manual/12-the-layout';
import { chapter as TheTurn13 } from '../../../../.manual/13-the-turn';
import { chapter as TheEntry14 } from '../../../../.manual/14-the-entry';
import { chapter as ThePart15 } from '../../../../.manual/15-the-part';
import { chapter as TheTone16 } from '../../../../.manual/16-the-tone';
import { chapter as TheFirst17 } from '../../../../.manual/17-the-first';
import { chapter as TheColour18 } from '../../../../.manual/18-the-colour';
import { chapter as TheCover19 } from '../../../../.manual/19-the-cover';
import { chapter as TheBookshelf20 } from '../../../../.manual/20-the-bookshelf';
import { chapter as TheParagraphs21 } from '../../../../.manual/21-the-paragraphs';
import { chapter as TheConcept22 } from '../../../../.manual/22-the-concept';
import { chapter as TheGallery23 } from '../../../../.manual/23-the-gallery';
import { chapter as TheRoom24 } from '../../../../.manual/24-the-room';
import { chapter as ThePortfolio25 } from '../../../../.manual/25-the-portfolio';
import { chapter as TheCamera26 } from '../../../../.manual/26-the-camera';
import { chapter as ThePrint27 } from '../../../../.manual/27-the-print';
import { chapter as TheJournal28 } from '../../../../.manual/28-the-journal';
import { chapter as TheConversation29 } from '../../../../.manual/29-the-conversation';
import { chapter as TheRegister30 } from '../../../../.manual/30-the-register';
import { chapter as TheProjectManual31 } from '../../../../.manual/31-the-project-manual';
import { chapter as TheAddress32 } from '../../../../.manual/32-the-address';
import { chapter as TheCodeBox33 } from '../../../../.manual/33-the-code-box';
import { chapter as TheKeyo1 } from '../../../../.manual/o1-the-key';
import { chapter as ATypeOfBooko2 } from '../../../../.manual/o2-a-type-of-book';
import { chapter as AThemeo3 } from '../../../../.manual/o3-a-theme';
import { chapter as AnAnnotationo4 } from '../../../../.manual/o4-an-annotation';
import { chapter as ANouno5 } from '../../../../.manual/o5-a-noun';
import { chapter as ALayouto6 } from '../../../../.manual/o6-a-layout';
import { chapter as AFaceo7 } from '../../../../.manual/o7-a-face';
import { chapter as AToolo8 } from '../../../../.manual/o8-a-tool';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheBook1()}
        {TheListing2()}
        {TheTheme3()}
        {TheDate4()}
        {InitializingALibrary5()}
        {DevelopingALibrary6()}
        {TheRail7()}
        {TheAuthorAndTheSubject8()}
        {TheSwitch9()}
        {TheManual10()}
        {ThePanel11()}
        {TheLayout12()}
        {TheTurn13()}
        {TheEntry14()}
        {ThePart15()}
        {TheTone16()}
        {TheFirst17()}
        {TheColour18()}
        {TheCover19()}
        {TheBookshelf20()}
        {TheParagraphs21()}
        {TheConcept22()}
        {TheGallery23()}
        {TheRoom24()}
        {ThePortfolio25()}
        {TheCamera26()}
        {ThePrint27()}
        {TheJournal28()}
        {TheConversation29()}
        {TheRegister30()}
        {TheProjectManual31()}
        {TheAddress32()}
        {TheCodeBox33()}
        {TheKeyo1()}
        {ATypeOfBooko2()}
        {AThemeo3()}
        {AnAnnotationo4()}
        {ANouno5()}
        {ALayouto6()}
        {AFaceo7()}
        {AToolo8()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
