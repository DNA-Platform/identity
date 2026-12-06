import { Bold, Chapter, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-02-18T06:42:37.067075Z"
        >
            <Origin>019c6f7c-6c07-7a0e-8c12-829c5ec570da</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I see a ziraat bank in tbilisi. I have a ziraat account from my stay in Turkey. Can I open a lari account at
                this ziraat and maybe get a card that will work at local georgian businesses and even with wildberries
            </Paragraph>
        </Message>
        <Message
            at="2026-02-18T06:43:10.549243Z"
        >
            <Origin>019c6f7c-6c09-74c4-bcac-abd9e4c3a8bc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Ziraat Bank Georgia Tbilisi services accounts”</Action>
            <Action>Searched the web for “Wildberries Georgia payment methods Georgian bank card”</Action>
            <Action>Searched the web for “Wildberries Georgia Tbilisi delivery pickup points 2025”</Action>
            <Paragraph>Good news — this looks very doable. Here's what I found:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Ziraat Bank Georgia — Opening a GEL Account
                </Word>
            </Paragraph>
            <Paragraph>
                Ziraat Bank Georgia offers multi-currency accounts in GEL, USD, EUR, and TRY, and they explicitly advertise
                the ability to withdraw cash from accounts opened at Ziraat branches in Turkey. Foreign citizens only need
                to present a passport or Georgian residence card to open an account — no extra procedures required. They
                also issue debit cards and have a mobile banking app.
            </Paragraph>
            <Paragraph>
                So your existing relationship with Ziraat in Turkey could actually be an advantage — the two entities are
                connected (Ziraat Georgia is a subsidiary of T.C. Ziraat Bankası), and transferring between your Turkish and
                Georgian Ziraat accounts should involve favorable commission rates compared to interbank transfers.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For local Georgian purchases
                </Word> — a Ziraat-issued debit card would work at any Georgian business that accepts Visa or Mastercard,
                which is essentially everywhere in Tbilisi. The card processes through Georgia's domestic card systems
                (Georgian Card / United Financial Corporation), so it'll behave like any local bank card.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For Wildberries
                </Word> — Wildberries launched in Georgia in October 2024 under a franchise model, and as of September 2025
                there are over 90 pickup points across Georgia including Tbilisi, Batumi, Kutaisi, and other cities. Their
                Tbilisi pickup points offer payment upon receipt from a bank card, so a Ziraat Georgia debit card should
                work. They also operate through wildberries.ge specifically for the Georgian market.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Practical considerations:
                </Word>
            </Paragraph>
            <Paragraph>
                Ziraat is a much smaller bank in Georgia (13th by assets, ~0.26% market share) compared to TBC or Bank of
                Georgia. That means fewer ATMs and branches — one review noted their ATM situation can be limited. Their
                hours are also 10:00–13:30 and 14:30–18:00. So it's a perfectly fine account to have, especially for the
                Turkey transfer corridor, but you might still want a TBC or BoG account for day-to-day convenience given
                their massive ATM networks and broader app ecosystem.
            </Paragraph>
            <Paragraph>
                Given your mobility situation, it might be worth calling ahead at (032) 294 37 04 to confirm what documents
                you need and whether the branch closest to Saburtalo would be easiest to visit.
            </Paragraph>
        </Message>
        <Message
            at="2026-02-18T06:45:45.160768Z"
        >
            <Origin>019c6f7f-3e49-7bfb-b0fc-ec8f93c1c0cc</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yeah but many banks are not available before residency. If that one is assured, then it should be easiest
                right?
            </Paragraph>
        </Message>
        <Message
            at="2026-02-18T06:45:59.306414Z"
        >
            <Origin>019c6f7f-3e49-78ba-9316-2dfd29eba604</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right, that's solid logic. Ziraat Georgia explicitly states that foreign citizens only need a
                passport or residence card — that "or" is key. TBC and Bank of Georgia have become notoriously picky with
                non-residents over the past couple years, often requiring proof of income, residency, or a Georgian phone
                number, and sometimes just declining people outright.
            </Paragraph>
            <Paragraph>
                So yes — if you can walk into Ziraat with your US passport and your existing Ziraat Turkey relationship,
                you're likely looking at the lowest-friction path to a working GEL account and debit card. The Turkey
                connection might even make them more accommodating since you're already a known customer in their system.
            </Paragraph>
            <Paragraph>
                The tradeoffs (smaller ATM network, fewer branches) are real but manageable — you can always withdraw cash
                at any ATM with the card even if you pay a small fee at non-Ziraat machines, and for most purchases you'll
                just be tapping the card anyway. And for Wildberries specifically, you just need a working card to link.
            </Paragraph>
            <Paragraph>
                Worth calling ahead to confirm nothing has changed in their policy and to ask whether they can pull up your
                Turkish account history, which might speed things along.
            </Paragraph>
        </Message>
        <Message
            at="2026-02-18T06:47:20.272561Z"
        >
            <Origin>019c6f80-be84-7a20-bb57-628be40416d3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I can withdraw cash with my US cards on commission. That’s not the problem. I just need a card that
                processes through georgian financial system for certain applications. Would ziraat do a credit card?
            </Paragraph>
        </Message>
        <Message
            at="2026-02-18T06:47:29.293151Z"
        >
            <Origin>019c6f80-be84-74be-8465-ff81c5920e97</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Based on what I found, probably not. Ziraat Georgia's listed products include current accounts, debit cards,
                consumer loans, and mortgage loans — credit cards aren't mentioned. They're a pretty bare-bones operation in
                Georgia.
            </Paragraph>
            <Paragraph>
                But for your actual need — a card that processes through the Georgian financial system — a debit card on a
                GEL account does exactly that. It'll route through Georgian Card or United Financial Corporation
                domestically, which is what matters for apps and services that require a Georgian-issued card. That should
                cover Wildberries and anything else that needs to see a local payment instrument.
            </Paragraph>
        </Message>
    </Chapter>
);
