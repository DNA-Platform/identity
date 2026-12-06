import { Chapter, Paragraph, Title } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2025-12-06T18:32:49.330591Z"
        >
            <Origin>019af4f0-210e-7681-a6b4-10add2be0bd6</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Nothing was written in this message</Paragraph>
        </Message>
        <Message
            at="2025-12-06T18:32:52.570280Z"
        >
            <Origin>019af4f0-210e-7681-a6b4-10ae2eb97df2</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Nothing was written in this message</Paragraph>
        </Message>
    </Chapter>
);
