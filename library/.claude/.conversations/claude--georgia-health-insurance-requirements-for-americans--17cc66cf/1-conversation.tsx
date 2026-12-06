import { Bold, Chapter, Heading, Line, List, Paragraph, Table, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-01-07T18:05:39.846173Z"
        >
            <Origin>019b99a2-c418-7608-9026-7013e867d690</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I am moving to Georgia for about a year. It is in a bit of an emergency and I’m told that I need to get
                insurance with a minimum of like 30K wuro coverage. I need something as cheapest as possible to cover me for
                the first month. Are you aware that this is necessary? Can you use the web to confirm that? Can ypu use the
                web to confirm that? My wife was able to get insurance for $60 a month for her and three kids. Am I eligible
                for a rate like that as an American?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:06:15.476337Z"
        >
            <Origin>019b99a2-c418-7608-9026-7014e1f5caef</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                I'll search for information about Georgia's health insurance requirements for foreign residents.
            </Paragraph>
            <Action>Searched the web for “Georgia country health insurance requirement foreigners 30000 euro”</Action>
            <Action>Searched the web for “Georgia travel insurance cheap 30000 GEL foreigner 2026 price cost”</Action>
            <Paragraph>
                Now let me search for specific pricing information, including SafetyWing and other options that might offer
                rates similar to what Ana got:
            </Paragraph>
            <Action>Searched the web for “SafetyWing nomad insurance price per month family coverage”</Action>
            <Action>Searched the web for “ecover.ge Georgia travel insurance price foreigners”</Action>
            <Paragraph>Now I have comprehensive information. Let me summarize what I've found:</Paragraph>
            <Paragraph>
                Yes, I can confirm this is accurate. Starting January 1, 2026, all tourists entering Georgia must provide
                proof of valid health and accident insurance coverage. The coverage amount must be no less than 30,000 GEL
                (not euros — Georgian Lari, which is approximately $11,000 USD or ~€10,000).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Key requirements:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    The policy must cover both medical treatment and accident-related expenses, be valid for the entire
                    duration of your stay, and meet the minimum coverage of 30,000 GEL
                </Line>
                <Line>
                    The policy may be issued by either a Georgian or a foreign insurance company, and must be available in
                    Georgian or English
                </Line>
                <Line>
                    Border officers can verify your insurance in the system or ask for a paper/digital copy. Without it, you
                    may be denied entry.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Cheapest options for you:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        SafetyWing Nomad Insurance Essential
                    </Word> — Age 10-39: $56.28 per 4 weeks. This is about <Word>
                        <Bold />
                        $14/week or roughly $60/month
                    </Word> for a single adult in that age range. One child older than 14 days but less than 10 years old,
                    per adult, is included in the insurance without added cost. This explains how Ana got coverage for
                    herself and three kids for around $60/month — if her children are under 10, they're included free.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Georgian local insurance (via ecover.ge or similar)
                    </Word> — Prices are very affordable, starting from 1.5 GEL (50 US cents) per day, which would be about
                    $15/month. However, some of these products are designed for Georgian citizens travelling abroad – not
                    for foreigners visiting Georgia, so you should check the policy wording carefully.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    As an American adult:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Yes, you're eligible for SafetyWing at similar rates to Ana if you're in the same age bracket (10-39
                    years old)
                </Line>
                <Line>If you're 40+, rates increase but are still reasonable</Line>
                <Line>
                    The key difference is that SafetyWing includes children free (1 per adult under age 10), so a family
                    policy is essentially the same price as a single adult
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    For your first month
                </Word>, SafetyWing Essential at ~$56-60 would be your best bet as an American — it's compliant, easy to
                purchase, provides instant documentation, and is accepted at the Georgian border. If you're over 39, the
                rate will be higher (around $70-90/month for ages 40-49, more for older).
            </Paragraph>
            <Paragraph>Want me to look into any specific options in more detail?</Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:15:06.390433Z"
        >
            <Origin>019b99ab-656c-75d7-806b-a135448ca6c7</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Great work thank you so much. It seems to be a little bit more expensive than you anticipated. It’s not that
                big of a deal, but I’d like to know if there’s a way to save money, but if not, I’m happy to be almost done
                with this one.
            </Paragraph>
            <Attachment>Uploaded “IMG_2557.png”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-01-07T18:15:21.401461Z"
        >
            <Origin>019b99ab-656c-75d7-806b-a136dcb96867</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right — $92.40/4 weeks is higher than the $56.28 I quoted. That $56.28 rate is specifically for ages
                10-39, and the pricing increases with age brackets. At $92.40, you're likely in the 40-49 or 50-59 range.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Ways to potentially save:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Check the "Pay upfront for specific dates" box
                    </Word> — I see that option on your screen. If you only need coverage for exactly one month (say, 30
                    days), paying for specific dates might be slightly cheaper than the recurring 4-week subscription, since
                    you're not locked into auto-renewal. Worth checking what price it shows.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Georgian local insurance
                    </Word> — Sites like ecover.ge offer policies starting around $0.50-1.50/day (so roughly $15-45/month).
                    The catch is you need to verify the policy explicitly covers foreigners visiting Georgia (not Georgians
                    traveling abroad) and meets the 30,000 GEL requirement. This could save you $50-70/month but requires
                    more due diligence.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Other international providers
                    </Word> — World Nomads, IMG, Genki, or Allianz sometimes have competitive rates depending on your
                    specific age and trip length. But SafetyWing is generally among the cheapest for this type of coverage.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    My honest take:
                </Word> For the peace of mind, ease of use, instant documentation accepted at the border, and the fact that
                you're dealing with an emergency move — $92.40/month (~$23/week) is very reasonable. The Georgian local
                options could save money but add complexity and potential language/claims issues.
            </Paragraph>
            <Paragraph>
                If you're comfortable with $92.40, I'd say go ahead and finish the purchase. You can always switch to a
                local Georgian policy once you're settled and have time to research it properly.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:18:15.703060Z"
        >
            <Origin>019b99ae-4cc5-73f0-9505-4015c24020a2</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Well, I feel old. She is 39 and I am 42 so that probably explains the difference.</Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:18:23.525885Z"
        >
            <Origin>019b99ae-4cc5-73f0-9505-4016e5e8849d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Ha! That's exactly it — you just barely crossed into the next age bracket. Ana squeaks in at 39 and gets the
                10-39 rate ($56.28), while you at 42 are in the 40-49 tier ($92.40). A 3-year age difference costs you an
                extra $36/month. The insurance industry's way of reminding you about birthdays you'd rather forget.
            </Paragraph>
            <Paragraph>
                The good news: $92.40/month is still very reasonable for international health coverage that meets Georgia's
                requirements. And once you're there and settled, you can always explore switching to a local Georgian policy
                for longer-term coverage if you want to optimize costs — those run around $250/year for basic health
                insurance.
            </Paragraph>
            <Paragraph>
                For now, go ahead and finish this one so you have your documentation ready for entry. One less thing to
                worry about during an already stressful move.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:22:41.340025Z"
        >
            <Origin>019b99b2-5a6f-70f0-a09e-33b2407f91a9</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>OK, so you’re sure this nomad insurance covers me in Georgia?</Paragraph>
            <Attachment>Uploaded “IMG_2558.png”, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-01-07T18:22:52.084647Z"
        >
            <Origin>019b99b2-5a6f-70f0-a09e-33b3b0087ba7</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes, I'm confident this covers you for Georgia's entry requirements. SafetyWing Nomad Insurance Essential
                provides $250,000 in medical coverage, which far exceeds Georgia's 30,000 GEL (~$11,000) minimum
                requirement.
            </Paragraph>
            <Paragraph>A few things to make sure you have ready for the border:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Download your policy document
                    </Word> — Go into your dashboard and get the PDF. Georgian border officials need to see proof in English
                    or Georgian, either printed or digital on your phone.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Check that it shows the coverage amount
                    </Word> — The document should clearly state the medical coverage limit ($250,000 or similar), which
                    satisfies the 30,000 GEL requirement.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        SafetyWing also offers a "Visa Letter"
                    </Word> — Some sources mentioned they provide an official PDF specifically formatted for
                    border/immigration purposes. Worth checking your dashboard or emailing their support to request one if
                    it's not automatically included.
                </Line>
            </Paragraph>
            <Paragraph>
                Your coverage runs January 7 – February 7, 2026, so you're set for your first month. Just remember it
                auto-renews every 4 weeks, so you'll want to either let it continue or cancel before renewal if you switch
                to local Georgian insurance.
            </Paragraph>
            <Paragraph>One less thing on your plate. What else do you need to sort out for the move?</Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:24:18.884977Z"
        >
            <Origin>019b99b3-d748-72cc-8cb0-3dcd2e38d203</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, can you look into the official PDF or whatever I would need to show George and officials if they ask
            </Paragraph>
            <Paragraph>
                And can you give me a quick rundown on how this insurance works and what it covers me for because it’s nomad
                insurance so it sounds like it’s for more than one country
            </Paragraph>
        </Message>
        <Message
            at="2026-01-07T18:24:56.652146Z"
        >
            <Origin>019b99b3-d748-72cc-8cb0-3dced6b9b982</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                I'll look into what documentation SafetyWing provides and give you a rundown on how the coverage works.
            </Paragraph>
            <Action>Searched the web for “SafetyWing Nomad Insurance visa letter official document border proof”</Action>
            <Action>Searched the web for “SafetyWing dashboard download visa letter proof insurance PDF”</Action>
            <Paragraph>Now let me get the actual policy document to see coverage details:</Paragraph>
            <Action>Fetched https://safetywing.com/nomad-insurance/description-of-coverage.pdf</Action>
            <Paragraph>I now have comprehensive information. Let me give you a clear summary:</Paragraph>
            <Heading>Getting Your Proof of Insurance for Georgian Border Officials</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    How to get your documentation:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Log into your SafetyWing dashboard
                    </Word> (the "Explore your dashboard" button from your confirmation screen)
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Download the "Visa Letter"
                    </Word> — SafetyWing makes it really easy by putting a button right on the homepage when you login to
                    the SafetyWing portal where you can generate a visa letter. You will be able to download the visa letter
                    in a PDF format in just seconds.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        You can also download via their app
                    </Word> — SafetyWing has fixed some inconsistencies in downloaded visa letters and allows you to
                    download them through the mobile app as well.
                </Line>
            </Paragraph>
            <Paragraph>
                The visa letter should show your name, policy number, coverage dates, and the coverage amount ($250,000),
                which far exceeds Georgia's 30,000 GEL requirement.
            </Paragraph>
            <Heading>How SafetyWing Nomad Insurance Actually Works</Heading>
            <Paragraph>You're right that it's designed for multiple countries — here's the rundown:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Geographic Coverage:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Nomad Insurance by SafetyWing is an international travel medical insurance that covers people from all
                    over the world while they are outside their home country. You're covered in 175+ countries, including
                    Georgia.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What's Covered (Key Benefits):
                </Word>
            </Paragraph>
            <Paragraph>
                <Table />
                <Line>
                    <Word>Benefit</Word>
                    <Word>Limit</Word>
                </Line>
                <Line>
                    <Word>Overall Medical Maximum</Word>
                    <Word>$250,000</Word>
                </Line>
                <Line>
                    <Word>Emergency Medical Evacuation</Word>
                    <Word>$100,000</Word>
                </Line>
                <Line>
                    <Word>Hospital Room &amp; Board</Word>
                    <Word>Semi-private room rate</Word>
                </Line>
                <Line>
                    <Word>Emergency Dental (acute pain)</Word>
                    <Word>$1,000</Word>
                </Line>
                <Line>
                    <Word>Prescription Drugs</Word>
                    <Word>60-day supply per Rx</Word>
                </Line>
                <Line>
                    <Word>Travel Delay</Word>
                    <Word>$100/day for 2 days (after 12-hour delay)</Word>
                </Line>
                <Line>
                    <Word>Lost Checked Luggage</Word>
                    <Word>$3,000 ($500/item)</Word>
                </Line>
                <Line>
                    <Word>Trip Interruption</Word>
                    <Word>$5,000</Word>
                </Line>
                <Line>
                    <Word>Accidental Death</Word>
                    <Word>$25,000</Word>
                </Line>
                <Line>
                    <Word>COVID-19 Quarantine</Word>
                    <Word>$50/day for 10 days</Word>
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Deductible:
                </Word> $250 per certificate period (you pay first $250, then they cover the rest)
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Home Country Coverage:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    After being abroad for 90 days, you retain your medical coverage for 30 days when you visit your home
                    country (15 days if your home country is the U.S.). So if you pop back to the US briefly after 3 months
                    in Georgia, you'd have 15 days of coverage.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    How Claims Work:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>For small expenses: Pay out of pocket, submit receipts, get reimbursed</Line>
                <Line>
                    For major hospitalization: Contact their 24/7 assistance line and they can often pay the hospital
                    directly
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What's NOT Covered (Important Exclusions):
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Pre-existing conditions (except acute onset emergencies)</Line>
                <Line>Routine checkups/preventive care</Line>
                <Line>Mental health treatment</Line>
                <Line>Cancer treatment</Line>
                <Line>Pregnancy after 26 weeks</Line>
                <Line>Work-related injuries</Line>
                <Line>Certain extreme sports (you'd need the adventure sports add-on)</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Renewal:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    The coverage automatically renews every 28 days until you select an end-date. You can cancel anytime.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Bottom line:
                </Word> Download the visa letter PDF from your dashboard, save it on your phone, and you're good to show
                Georgian border officials. The coverage is solid for emergencies and unexpected medical issues while you're
                abroad.
            </Paragraph>
        </Message>
    </Chapter>
);
