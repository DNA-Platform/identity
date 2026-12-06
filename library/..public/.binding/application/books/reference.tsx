import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../..reference/.book';
import { chapter as Cover } from '../../../../..reference/.cover';
import { chapter as Synopsis } from '../../../../..reference/.synopsis';
import { chapter as Table } from '../../../../..reference/.table';
import { chapter as DougsStory2 } from '../../../../..reference/2-dougs-story';
import { chapter as DougsDesign3 } from '../../../../..reference/3-dougs-design';
import { chapter as DougsReferenceManual4 } from '../../../../..reference/4-dougs-reference-manual';
import { chapter as DougsImporter5 } from '../../../../..reference/5-dougs-importer';
import { chapter as DougsClaude6 } from '../../../../..reference/6-dougs-claude';
import { chapter as TheCatalogueo1 } from '../../../../..reference/o1-the-catalogue';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {DougsStory2()}
        {DougsDesign3()}
        {DougsReferenceManual4()}
        {DougsImporter5()}
        {DougsClaude6()}
        {TheCatalogueo1()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
