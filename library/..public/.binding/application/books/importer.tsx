import { $ } from '@dna-platform/chemistry';
import { opened } from '../opened';
import $Book from '../../../../importer/.book';
import { chapter as Cover } from '../../../../importer/.cover';
import { chapter as Synopsis } from '../../../../importer/.synopsis';
import { chapter as Table } from '../../../../importer/.table';
import { chapter as TheImporter1 } from '../../../../importer/1-the-importer';
import { chapter as TheExport2 } from '../../../../importer/2-the-export';
import { chapter as TheRecord3 } from '../../../../importer/3-the-record';
import { chapter as ThePairing4 } from '../../../../importer/4-the-pairing';
import { chapter as TheLedger5 } from '../../../../importer/5-the-ledger';
import { chapter as TheThread6 } from '../../../../importer/6-the-thread';
import { chapter as TheWriting7 } from '../../../../importer/7-the-writing';
import { chapter as TheBooks8 } from '../../../../importer/8-the-books';
import { chapter as TheCheck9 } from '../../../../importer/9-the-check';
import { chapter as DnaLegacy10 } from '../../../../importer/10-dna-legacy';
import { chapter as Dna11 } from '../../../../importer/11-dna';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {TheImporter1()}
        {TheExport2()}
        {TheRecord3()}
        {ThePairing4()}
        {TheLedger5()}
        {TheThread6()}
        {TheWriting7()}
        {TheBooks8()}
        {TheCheck9()}
        {DnaLegacy10()}
        {Dna11()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
