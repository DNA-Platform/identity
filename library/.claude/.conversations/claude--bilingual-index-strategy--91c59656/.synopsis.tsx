import { Chapter, Paragraph, Parenthetical, Synopsis, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Doug is managing a complex international custody case involving children currently in Georgia while the
            legal proceedings are taking place in Russian courts. He works closely with Ana and has assembled a legal
            team including lawyers Alex and Lena who are providing strategic guidance for an upcoming February 5th
            hearing. Doug demonstrated strong organizational skills and attention to detail throughout the conversation,
            particularly when managing multiple urgent tasks and deadlines. He uses Trello for project management and
            Google Drive for document storage, showing preference for systematic approaches to complex situations.
        </Paragraph>
    </Chapter>
);
