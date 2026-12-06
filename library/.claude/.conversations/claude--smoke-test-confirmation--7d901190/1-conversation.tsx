import { Chapter, Paragraph, Title } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-06-21T10:37:56.495819Z"
        >
            <Origin>019ee9c2-1fb6-72f6-96be-035dbc6282f3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                This is an automated smoke test of the /think dispatch pipeline. Please reply with a single short sentence
                confirming you received it.
            </Paragraph>
        </Message>
        <Message
            at="2026-06-21T10:37:57.819924Z"
        >
            <Origin>019ee9c2-1fb6-740f-b8c2-bd11a370cd0c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Received — the /think dispatch pipeline is working, and this is my confirmation.</Paragraph>
        </Message>
    </Chapter>
);
