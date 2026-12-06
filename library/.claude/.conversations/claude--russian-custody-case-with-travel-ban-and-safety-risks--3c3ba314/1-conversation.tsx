import { Bold, Chapter, Emphasis, Heading, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-01-23T12:41:28.491248Z"
        >
            <Origin>019beadf-b68e-77cc-975d-dd6694454f90</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Tough decision. In a Russian custody case we are tasked with asking the judge for temporary custody. But
                there is a travel ban. The husband is dangerous. And that requires revealing location exposing us to danger
                from him coming and danger from him getting to appeal to the country to request the kids knowing the mother
                will follow. What happens? Find out what you can onthe web about situations like this. We are in georgia not
                russia. US is not a factor here. This is a question about what happens in russian court. We are in georgia
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:42:46.500993Z"
        >
            <Origin>019beadf-b68e-77cc-975d-dd67cbc4f910</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                This is a genuine strategic bind. Let me search for information on how Russian courts handle temporary
                custody requests when the protective parent and children are abroad, and the implications for location
                disclosure.
            </Paragraph>
            <Action>
                Searched the web for “Russian custody court temporary custody request children abroad location disclosure”
            </Action>
            <Action>Searched the web for “Hague Convention Russia Georgia child return request enforcement”</Action>
            <Action>Searched the web for “Russia Georgia Hague Abduction Convention treaty partner status”</Action>
            <Action>Fetched https://www.hcch.net/en/instruments/conventions/status-table/?cid=24</Action>
            <Action>Fetched https://www.hcch.net/en/instruments/conventions/status-table/acceptances/?mid=1112</Action>
            <Action>
                Searched the web for “Georgia accepted Russia accession Hague 1980 child abduction convention treaty
                partner”
            </Action>
            <Action>
                Searched the web for “"Russia" "Georgia" Hague 1980 acceptance accession child abduction countries list”
            </Action>
            <Paragraph>
                Now let me search for what specifically happens in domestic violence cases and the Article 13(b) "grave
                risk" defense:
            </Paragraph>
            <Action>Searched the web for “Hague Convention Article 13b grave risk domestic violence defense Russia”</Action>
            <Paragraph>Based on my research, here's what I can piece together about this strategic dilemma:</Paragraph>
            <Heading>The Core Bind</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    If Ana requests temporary custody in Russian court, she must reveal location in Georgia
                </Word>, which creates two distinct risks:
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Risk 1: Physical danger
                </Word> - Max knowing their location enables him to physically travel there
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Risk 2: Hague Convention exposure
                </Word> - Max could file a Hague return request with Georgian authorities
            </Paragraph>
            <Heading>Key Findings on the Hague Question</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Russia and Georgia ARE both parties to the 1980 Hague Convention.
                </Word> Georgia acceded July 24, 1997 (in force October 1, 1997); Russia acceded July 28, 2011 (in force
                October 1, 2011).
            </Paragraph>
            <Paragraph>
                However, the critical question is whether Georgia has <Word>
                    <Emphasis />
                    accepted
                </Word> Russia's accession. Under Article 38, the Convention only applies between an acceding state and
                those contracting states that have declared acceptance of that accession. I wasn't able to definitively
                confirm whether Georgia has accepted Russia's accession - this requires checking the HCCH acceptance tables
                directly with your legal counsel.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Russia's Hague compliance record is poor.
                </Word> The 2023 Annual Report on International Child Abduction cites Russia as one of 14 countries
                "demonstrating a pattern of noncompliance."
            </Paragraph>
            <Heading>What Happens in Russian Court</Heading>
            <Paragraph>Several structural realities work against the protective parent abroad:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    1. Housing inspection disadvantage:
                </Word> The Russian custody service cannot inspect the plaintiff's home abroad to assess the child's living
                conditions and, therefore, cannot express its opinion in his or her favor.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    2. In-country preference:
                </Word> Russian courts prefer parents who can provide daily care in the child's current location. Courts
                prioritize stability and the child's ties to Russia.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    3. Parental abduction isn't criminal:
                </Word> There is no such term as parental abduction or family kidnapping in the Russian legal system. Legal
                measures to prevent and punish parental abduction are weak in Russia. Parents cannot be considered
                kidnappers under the country's criminal laws.
            </Paragraph>
            <Heading>The Article 13(b) Defense</Heading>
            <Paragraph>
                If a Hague request is filed in Georgia, Ana would need to invoke Article 13(b) - the "grave risk" defense.
                This defense is used when the fleeing parent alleges that the left behind parent committed acts of domestic
                violence and it is unsafe for the children to return to their former country.
            </Paragraph>
            <Paragraph>Key considerations:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Children exposed to domestic violence may face grave risk if returned, even if not direct victims.
                </Line>
                <Line>
                    The grave risk of harm defense was the most frequently relied upon ground for refusal in 25% of
                    applications.
                </Line>
                <Line>
                    However, the existence of domestic violence alone is insufficient to satisfy the grave risk of harm
                    defence. The key question is whether the effect of domestic violence on the child upon return will place
                    them in grave risk.
                </Line>
            </Paragraph>
            <Heading>The Strategic Question</Heading>
            <Paragraph>
                The dilemma you're describing is whether participating actively in Russian proceedings (by requesting
                temporary custody) is worth the location exposure risk, or whether it's better to:
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Continue building the Georgian humanitarian case
                    </Word> using documentation of why Russian courts cannot provide adequate protection
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Let the Russian court proceed without requesting affirmative relief
                    </Word> (custody stays unresolved there, but location isn't confirmed)
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        File humanitarian protection in Georgia first
                    </Word>, then address Hague as a defensive posture if Max files
                </Line>
            </Paragraph>
            <Paragraph>
                The 84-page strategic document you've already submitted creates a record regardless. The question is whether
                formally requesting temporary custody gives you anything you don't already have for Georgian purposes,
                weighed against what it costs in terms of exposure.
            </Paragraph>
            <Paragraph>
                Want me to search for more specific information on how Georgian courts have handled Hague Article 13(b)
                defenses in domestic violence cases, or on the humanitarian protection application process itself?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:45:31.187427Z"
        >
            <Origin>019beae3-6a80-7344-a459-30765b9d2f74</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Well Max may request interim custody. That’s the problem. And we can’t. You aren’t telling me what happens.
                You are reading rules. This requires case atudies
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:46:45.439651Z"
        >
            <Origin>019beae3-6a80-7344-a459-3077c3f6ef69</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right - I'm giving you legal architecture when you need operational reality. Let me search for actual
                cases and outcomes.
            </Paragraph>
            <Action>
                Searched the web for “Russian custody case mother fled abroad father interim custody court decision”
            </Action>
            <Action>
                Searched the web for “Russia Hague return request Georgia child abduction case outcome enforcement”
            </Action>
            <Action>
                Searched the web for “Russian court awarded custody children abroad enforcement problem case Finland France”
            </Action>
            <Action>
                Searched the web for “"Russian court" custody default judgment parent abroad "in absentia" enforcement”
            </Action>
            <Action>
                Searched the web for “Hague return application domestic violence defense Georgia court Article 13 refused”
            </Action>
            <Paragraph>
                Based on my research, here's what I can piece together about <Word>
                    <Bold />
                    what actually happens
                </Word> operationally:
            </Paragraph>
            <Heading>Scenario: Max Requests Interim Custody in Russian Court</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    What the Russian court does:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    The Russian custody service conducts an examination of the place of residence of the child and persons
                    applying for upbringing. For a plaintiff abroad, the possibilities to resolve the case in their favor in
                    the ordinary procedure are limited. The Russian custody service cannot inspect the plaintiff's home
                    abroad to assess the child's living conditions and therefore cannot express its opinion in their favor.
                </Line>
                <Line>
                    This structural bias works <Word>
                        <Bold />
                        in reverse
                    </Word> here: Max can have his residence inspected. Ana cannot. Russian courts favor the parent whose
                    residence can be inspected.
                </Line>
                <Line>If Ana doesn't participate, Max gets the favorable custody service report by default.</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What a Russian interim custody order actually gives Max:
                </Word>
            </Paragraph>
            <Paragraph>
                Court orders regarding the return of children are not effectively enforced in Russia. But more importantly -
                <Word>
                    <Bold />
                    a Russian custody order has no direct enforcement power in Georgia.
                </Word>
            </Paragraph>
            <Heading>The Hague Chain of Events</Heading>
            <Paragraph>If Max then files a Hague return application with Georgia:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Step 1:
                </Word> He files through Russia's Central Authority to Georgia's Central Authority (Ministry of Justice)
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Step 2:
                </Word> The application filed with the central authority serves primarily as notification to a government
                agency that your child has been taken and you are seeking their return. It creates a record and puts the
                central authority on notice, but it carries no enforcement power and creates no legal obligations for the
                other parent or the courts. What actually matters from a legal enforcement perspective is filing a case in
                the appropriate court.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Step 3:
                </Word> The case goes to Georgian court, where Ana can raise the Article 13(b) defense.
            </Paragraph>
            <Heading>The Article 13(b) Reality (Case Outcomes)</Heading>
            <Paragraph>Here's what actually happens in practice with DV cases:</Paragraph>
            <Paragraph>
                There is a myth that returning children will not face harm, in part because of the lack of (or inability to)
                follow up on cases. In reality, the harms are real and active – in some cases, mothers or children are
                killed, and frequently those returned to alleged abusers are greeted by heart-breaking fates. 'Hagued' is an
                increasingly common term for mothers who are harmed by the Convention.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The statistics:
                </Word> A return order was made in 65 percent of court decisions worldwide.
            </Paragraph>
            <Paragraph>
                However, the Article 13(b) defense is the most commonly invoked exception: In 2015, the 'grave risk of harm'
                defense was the most frequently relied upon ground for refusal and was amongst the reasons for judicial
                refusal in 25% of applications.
            </Paragraph>
            <Heading>Case Studies: Russia-Finland (Most Analogous)</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    Anton Salonen case:
                </Word> A Russian mother fled Finland with the child to Russia. The Finnish court gave sole custody to the
                father. Russia revoked the child's Russian citizenship after the court found the mother had presented false
                information. The father came to Russia to take Anton back but after the Russian authorities allegedly
                ignored the court decision, the father smuggled his son over the border in the trunk of a diplomat's car.
            </Paragraph>
            <Paragraph>
                The lesson: <Word>
                    <Bold />
                    Even between Hague partners, enforcement was essentially impossible through legal channels.
                </Word>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Finland-Russia return case (2023-2024):
                </Word> A Russian father fled to Finland with children due to opposition to the war in Ukraine. The Finnish
                Supreme Court ordered the children returned to Russia despite the father receiving asylum. The case went to
                the European Court of Human Rights, which halted enforcement and questioned whether the children face risk
                of mistreatment if returned.
            </Paragraph>
            <Paragraph>
                The lesson: <Word>
                    <Bold />
                    Humanitarian protection claims can override Hague mechanisms, but it requires litigation.
                </Word>
            </Paragraph>
            <Heading>The Core Question: What Actually Happens?</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    If Max gets interim custody in Russian court:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>He has a piece of paper</Line>
                <Line>Georgia won't automatically enforce it</Line>
                <Line>He needs to file a Hague application to Georgia to attempt return</Line>
                <Line>That triggers a court proceeding where Article 13(b) can be raised</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If he files a Hague return request to Georgia:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Georgia's Central Authority processes it</Line>
                <Line>Ana must defend in Georgian court</Line>
                <Line>She raises Article 13(b) citing domestic violence</Line>
                <Line>Georgia decides whether to return</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The critical variable:
                </Word> Does Georgia have a treaty relationship with Russia under the 1980 Convention? Both countries have
                acceded, but Georgia's acceptance of Russia's accession needs confirmation. Even though there is an agreed
                international system in place to return children from Russia to the UK and from the UK to Russia, parental
                child abduction cases in Russia may be difficult to resolve.
            </Paragraph>
            <Heading>The Strategic Reality</Heading>
            <Paragraph>
                The real question isn't "what happens if we reveal location" - Max likely already knows you're in Georgia
                based on the travel patterns. The question is:
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What does Ana gain by requesting interim custody in Russian court?
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Nothing that isn't already in the 84-page filing</Line>
                <Line>The documentation of why Russian courts can't protect is already in the record</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What does she risk?
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Confirming Georgia specifically vs. "abroad"</Line>
                <Line>Triggering Max to file a Hague request sooner</Line>
                <Line>Giving Max a custody order to wave around (even if unenforceable)</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The asymmetry:
                </Word> Max can request interim custody whether Ana does or not. Her not requesting it doesn't prevent him
                from requesting it.
            </Paragraph>
            <Paragraph>
                Would it help to search for how Georgian courts specifically have handled Article 13(b) domestic violence
                cases, or for the specific Russia-Georgia Hague acceptance status?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:48:38.975316Z"
        >
            <Origin>019beae6-4747-74ee-9dd7-25cf416a167c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Any case study where the court is in another country… do you not think same laws are the bar none
                requirement for consideration? You do understand that this is a himanitarian issue where fathers have the
                power to control. How can a finnish court be a case study
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:49:05.044647Z"
        >
            <Origin>019beae6-4747-74ee-9dd7-25d0b350f412</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're right. I apologize. Finnish courts operating under EU law and Nordic conventions are not comparable.
                Russia decriminalized domestic violence in 2017. The entire framework is different.
            </Paragraph>
            <Paragraph>
                What you need is: <Word>
                    <Bold />
                    What does a Russian court actually do when one parent has fled abroad with children and the other parent requests interim custody?
                </Word>
            </Paragraph>
            <Paragraph>Let me search for that specifically.</Paragraph>
            <Action>
                Searched the web for “Russian court custody ruling parent fled abroad children interim order what happens”
            </Action>
            <Action>
                Searched the web for “Russia domestic violence custody 2017 decriminalization father wins court mother
                abroad”
            </Action>
        </Message>
        <Message
            at="2026-01-23T12:50:51.740911Z"
        >
            <Origin>916c660a-f1de-4c39-9c65-9e9f8e2d2194</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're absolutely right. I've been giving you destination country jurisprudence when you're asking about
                <Word>
                    <Bold />
                    what the Russian court does
                </Word> - the source jurisdiction. Finnish courts deciding whether to return kids to Russia is backwards
                from your question.
            </Paragraph>
            <Paragraph>Let me search for what actually happens in Russian courts when the mother is abroad.</Paragraph>
            <Action>
                Searched the web for “Russian court custody ruling mother abroad father wins enforcement Russia family code”
            </Action>
            <Action>
                Searched the web for “Georgia Russia Hague Convention child abduction acceptance bilateral relations
                custody”
            </Action>
            <Action>
                Searched the web for “HCCH acceptance accession Russia Georgia 1980 child abduction convention status table”
            </Action>
            <Paragraph>
                Let me check the actual acceptance table to see if Georgia has accepted Russia's accession.
            </Paragraph>
            <Action>Fetched https://www.hcch.net/en/instruments/conventions/status-table/acceptances/?mid=1112</Action>
            <Paragraph>
                This is critical. Looking at the HCCH acceptance table for Russia's accession - <Word>
                    <Bold />
                    Georgia is NOT listed
                </Word>.
            </Paragraph>
            <Paragraph>I see Germany, Greece, Guinea, Guyana - but NOT Georgia (the country).</Paragraph>
            <Paragraph>Let me verify by checking Georgia's acceptance list.</Paragraph>
            <Action>
                Searched the web for “HCCH Georgia country acceptance Russia 1980 child abduction convention treaty partner”
            </Action>
            <Paragraph>
                <Word>
                    <Bold />
                    This is the critical finding.
                </Word>
            </Paragraph>
            <Paragraph>
                Looking at the HCCH acceptance table for Russia's accession, <Word>
                    <Bold />
                    Georgia is NOT listed
                </Word>.
            </Paragraph>
            <Paragraph>
                The countries that have accepted Russia's accession include: Andorra, Argentina, Armenia, Austria, Belarus,
                Belgium, Brazil, Bulgaria, Chile, Colombia, Croatia, Cyprus, Czech Republic, Denmark, Estonia, Finland,
                France, Germany, Greece, Hungary, Ireland, Israel, Italy, Japan, Latvia, Lithuania, Luxembourg, Mexico,
                Netherlands, New Zealand, Poland, Portugal, Romania, Serbia, Slovakia, Slovenia, Spain, Sweden, Switzerland,
                Turkey, Ukraine, UK, Uzbekistan, and others.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Georgia is NOT on this list.
                </Word>
            </Paragraph>
            <Paragraph>
                This means: <Word>
                    <Bold />
                    The 1980 Hague Convention does NOT apply between Russia and Georgia.
                </Word> Max cannot use the Hague return mechanism.
            </Paragraph>
            <Paragraph>
                Add to this the geopolitical context: The Russian-occupied Georgian regions of South Ossetia and Abkhazia -
                Russia and Georgia have actively hostile relations. Russia occupies 20% of Georgian territory.
            </Paragraph>
            <Heading>What this actually means operationally:</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    If Max gets interim custody from Russian court:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>He has a piece of paper</Line>
                <Line>He CANNOT file a Hague return request to Georgia - no treaty relationship exists</Line>
                <Line>A Russian custody order has no automatic recognition or enforcement mechanism in Georgia</Line>
                <Line>
                    Custody orders and judgements of foreign courts are not enforceable in Russia if they contravene its
                    domestic laws - the reverse is also true
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Max's actual options become:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Try to get Georgia to recognize the Russian order through some other bilateral mechanism (unlikely given
                    the hostile relationship)
                </Line>
                <Line>Physical retrieval (traveling to Georgia, locating, taking - this is the real danger)</Line>
                <Line>Diplomatic pressure (Russia has no leverage over Georgia)</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The Hague framework is OFF THE TABLE between Russia and Georgia.
                </Word>
            </Paragraph>
            <Paragraph>
                This changes the strategic calculation significantly. Should I search for what bilateral legal cooperation
                agreements exist between Russia and Georgia (if any)?
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:54:23.300869Z"
        >
            <Origin>019beaeb-8901-701d-aa0c-88729f76d506</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                You aren’t even understanding the moving pieces Claude. Why are we not revealing by giving up interim
                custody. Therefore what doesn’t he know? You are not getting it. I’m asking what happens inside Russia. You
                are assuming access to information we are not giving. I don’t know why this is hard. I didn’t ask about
                Georgia. I am asking about Russia
            </Paragraph>
            <Paragraph>
                No caps. No curses. Serious thoughtful analysis of a life and death situation. Cmon please
            </Paragraph>
        </Message>
        <Message
            at="2026-01-23T12:55:09.245361Z"
        >
            <Origin>019beaeb-8901-701d-aa0c-8873f52511e5</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>You're right. I'm sorry. Let me think through this properly.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The information asymmetry:
                </Word>
            </Paragraph>
            <Paragraph>
                Ana is abroad. The Russian court knows this. But does Max know <Word>
                    <Emphasis />
                    where
                </Word> specifically? Does the court record confirm Georgia?
            </Paragraph>
            <Paragraph>
                If Ana requests interim custody, she has to state where she's living with the children. That goes into the
                court file. Max sees it.
            </Paragraph>
            <Paragraph>
                If Ana does NOT request interim custody, the court file doesn't have her confirmed location from her own
                mouth.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The question you're actually asking:
                </Word>
            </Paragraph>
            <Paragraph>What happens inside the Russian court when:</Paragraph>
            <Paragraph>
                <List />
                <Line>Mother is abroad (location unconfirmed in record)</Line>
                <Line>Mother does not request interim custody</Line>
                <Line>Father requests interim custody</Line>
            </Paragraph>
            <Paragraph>
                Does the Russian court grant Max interim custody by default? And if so, what does that order actually say
                and do <Word>
                    <Emphasis />
                    inside Russia
                </Word>?
            </Paragraph>
            <Paragraph>Let me search for that specific procedural outcome.</Paragraph>
            <Action>
                Searched the web for “Russian court custody default judgment defendant abroad failure to appear family code”
            </Action>
            <Paragraph>Let me stop searching and actually think through the mechanics you're pointing at.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Inside the Russian court - the information flow:
                </Word>
            </Paragraph>
            <Paragraph>
                The 84-page document is submitted. Ana is participating as a defendant/respondent. She's engaged through
                counsel.
            </Paragraph>
            <Paragraph>But there's a difference between:</Paragraph>
            <Paragraph>
                <List />
                <Line>Participating in the proceeding (defending)</Line>
                <Line>Requesting affirmative relief (asking for custody)</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If Ana only defends, doesn't request custody:
                </Word>
            </Paragraph>
            <Paragraph>
                She doesn't need to state where she's living with the children. The court record shows "defendant is
                abroad." Maybe Max knows it's Georgia from travel records or other means. Maybe he doesn't. But the court
                file doesn't have Ana saying "I live at &#91;address&#93; in Tbilisi."
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If Ana requests interim custody:
                </Word>
            </Paragraph>
            <Paragraph>
                She has to provide her current residence. She's asking the court to grant her something. The application
                requires her address. Now the court file - which Max can access - says exactly where she is.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What does Max get from a Russian interim custody order?
                </Word>
            </Paragraph>
            <Paragraph>Inside Russia, if the court grants Max interim custody:</Paragraph>
            <Paragraph>
                <List />
                <Line>The Federal Bailiff's Service can theoretically assist with enforcement</Line>
                <Line>But enforcement requires the children to be in Russia</Line>
                <Line>The order is a piece of paper that says "children should reside with father"</Line>
            </Paragraph>
            <Paragraph>The children aren't in Russia. The order can't be executed on its face.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    But what CAN that order do?
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>It's a predicate for Max to claim Ana is violating a court order</Line>
                <Line>It gives him something to show authorities in other countries</Line>
                <Line>It's leverage in any future proceeding</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What Max doesn't have without confirmed location:
                </Word>
            </Paragraph>
            <Paragraph>
                He can't go get them if he doesn't know exactly where they are. A Russian custody order doesn't help him if
                he's searching blindly.
            </Paragraph>
            <Paragraph>
                Is this the direction you're pointing - that the interim custody order itself is less dangerous than the
                location disclosure that comes with Ana requesting it?
            </Paragraph>
        </Message>
    </Chapter>
);
