import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../.design/.book';
import { chapter as Cover } from '../../../../.design/.cover';
import { chapter as Synopsis } from '../../../../.design/.synopsis';
import { chapter as Table } from '../../../../.design/.table';
import { chapter as Latitude1 } from '../../../../.design/1-latitude';
import { chapter as ChoosingByNumber2 } from '../../../../.design/2-choosing-by-number';
import { chapter as BuildingFromTheSketches3 } from '../../../../.design/3-building-from-the-sketches';
import { chapter as DesigningTogether4 } from '../../../../.design/4-designing-together';
import { chapter as TheBookshelfInAnEvening5 } from '../../../../.design/5-the-bookshelf-in-an-evening';
import { chapter as TheManualsPageInEightRounds6 } from '../../../../.design/6-the-manuals-page-in-eight-rounds';
import { chapter as DesigningThisBook7 } from '../../../../.design/7-designing-this-book';
import { chapter as TheJournalInSevenRounds8 } from '../../../../.design/8-the-journal-in-seven-rounds';
import { chapter as TheBookshelf9 } from '../../../../.design/9-the-bookshelf';
import { chapter as TheManualsPage10 } from '../../../../.design/10-the-manuals-page';
import { chapter as TheDesignBooksPage11 } from '../../../../.design/11-the-design-books-page';
import { chapter as TheStorysPage12 } from '../../../../.design/12-the-storys-page';
import { chapter as EveryConcept13 } from '../../../../.design/13-every-concept';
import { chapter as TheConversationsPage14 } from '../../../../.design/14-the-conversations-page';
import { chapter as ThePortfolioo1 } from '../../../../.design/o1-the-portfolio';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Latitude1()}
        {ChoosingByNumber2()}
        {BuildingFromTheSketches3()}
        {DesigningTogether4()}
        {TheBookshelfInAnEvening5()}
        {TheManualsPageInEightRounds6()}
        {DesigningThisBook7()}
        {TheJournalInSevenRounds8()}
        {TheBookshelf9()}
        {TheManualsPage10()}
        {TheDesignBooksPage11()}
        {TheStorysPage12()}
        {EveryConcept13()}
        {TheConversationsPage14()}
        {ThePortfolioo1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
