import { Chapter, Paragraph, Title } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-06-18T12:08:19.502401Z"
        >
            <Origin>019edaa1-cca5-70ea-b545-3db00a7487ce</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>What are three prime numbers greater than 100? Just list them.</Paragraph>
        </Message>
        <Message
            at="2026-06-18T12:08:21.568349Z"
        >
            <Origin>019edaa1-cca5-77ce-8b2a-7d3b143e5e28</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>101, 103, 107.</Paragraph>
        </Message>
    </Chapter>
);
