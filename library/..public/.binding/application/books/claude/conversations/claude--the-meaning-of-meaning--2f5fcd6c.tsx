import { $ } from '@dna-platform/chemistry';
import { opened } from '../../../opened';
import $Book from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/.book';
import { chapter as Cover } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/.cover';
import { chapter as Synopsis } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/.synopsis';
import { chapter as Table } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/.table';
import { chapter as Conversation1 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/1-conversation';
import { chapter as SevenBeautifulDiscoveriesAboutSrtAndGrammarV1o1 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o1-seven-beautiful-discoveries-about-srt-and-grammar-v1';
import { chapter as SevenBeautifulDiscoveriesAboutSrtAndGrammarV2o2 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o2-seven-beautiful-discoveries-about-srt-and-grammar-v2';
import { chapter as SevenBeautifulDiscoveriesAboutSrtAndGrammarV3o3 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o3-seven-beautiful-discoveries-about-srt-and-grammar-v3';
import { chapter as SevenBeautifulDiscoveriesAboutSrtAndGrammarV4o4 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o4-seven-beautiful-discoveries-about-srt-and-grammar-v4';
import { chapter as EightBeautifulDiscoveriesAboutSrtAndGrammarV5o5 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o5-eight-beautiful-discoveries-about-srt-and-grammar-v5';
import { chapter as EightBeautifulDiscoveriesAboutSrtAndGrammarV6o6 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o6-eight-beautiful-discoveries-about-srt-and-grammar-v6';
import { chapter as EightBeautifulDiscoveriesAboutSrtAndGrammarV7o7 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o7-eight-beautiful-discoveries-about-srt-and-grammar-v7';
import { chapter as EightBeautifulDiscoveriesAboutSrtAndGrammarV8o8 } from '../../../../../../.claude/.conversations/claude--the-meaning-of-meaning--2f5fcd6c/o8-eight-beautiful-discoveries-about-srt-and-grammar-v8';

const Book = $($Book);

export const book = () => (
    <Book>
        {Cover()}
        {Synopsis()}
        {Table()}
        {Conversation1()}
        {SevenBeautifulDiscoveriesAboutSrtAndGrammarV1o1()}
        {SevenBeautifulDiscoveriesAboutSrtAndGrammarV2o2()}
        {SevenBeautifulDiscoveriesAboutSrtAndGrammarV3o3()}
        {SevenBeautifulDiscoveriesAboutSrtAndGrammarV4o4()}
        {EightBeautifulDiscoveriesAboutSrtAndGrammarV5o5()}
        {EightBeautifulDiscoveriesAboutSrtAndGrammarV6o6()}
        {EightBeautifulDiscoveriesAboutSrtAndGrammarV7o7()}
        {EightBeautifulDiscoveriesAboutSrtAndGrammarV8o8()}
    </Book>
);

if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });
