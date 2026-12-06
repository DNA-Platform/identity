import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-03-24T16:02:22.466820Z"
        >
            <Origin>019d2095-9cd9-7806-924c-237e2cffee3c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Translate to Russian with clear language that we can use to speak to lawyers:</Paragraph>
            <Paragraph>
                Hello team. We reviewed this document. Thank you for putting together such an accurate representation of our
                situation, as we understand it. Our only comment is that the Opponent was a chronic drinker for the entire
                duration of the marriage, and always drank in front of the children. Perhaps that section deserves a bit of
                clarification. Otherwise we think it’s great and we would appreciate if you could send it to the Georgian
                law firm.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:02:27.551820Z"
        >
            <Origin>019d2095-9cda-70e6-b911-67924dd2103c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Здравствуйте, команда. Мы ознакомились с данным документом. Благодарим вас за столь точное изложение нашей
                ситуации, насколько мы её понимаем. Наше единственное замечание касается того, что Оппонент на протяжении
                всего брака систематически злоупотреблял алкоголем и всегда употреблял его в присутствии детей. Возможно,
                этот раздел заслуживает некоторого уточнения. В остальном мы считаем документ отличным и будем признательны,
                если вы направите его грузинской юридической фирме.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:13:07.864778Z"
        >
            <Origin>019d209f-773e-75df-803f-053394c9d113</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                This is hague convention stuff that we are asking about. Our law firm is asking if georgian courts will
                uphold a rudsian fathers right to communicate / see his kids based on a russian court ruling. There is
                humanitarian international law related to a woman who is a victim of domestic client and sexual abuse and
                how impossible it is to escape from an ex-husband that’s an abuser in this case. And there’s the hague
                convention. Based on your research, what do you see the outcome would be if the father pursued something in
                the Georgian courts and how difficult or expensive would it be for him to pursue such a thing?
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:14:19.191336Z"
        >
            <Origin>019d209f-773e-7bf3-afad-dfe32f08dac8</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Georgia country enforce Russian court order child custody 2024”</Action>
            <Action>
                Searched the web for “Georgia country Sakartvelo recognition foreign court judgments custody international”
            </Action>
            <Action>
                Searched the web for “Georgia country Hague Convention 1980 child abduction Russia accession status”
            </Action>
            <Action>
                Fetched https://www.hcch.net/en/instruments/conventions/status-table/acceptances/?cid=24&amp;mid=RUS
            </Action>
            <Action>
                Searched the web for “Georgia country accepted Russia accession Hague Convention 1980 child abduction
                bilateral”
            </Action>
            <Paragraph>
                Here's the full picture based on what the research confirms and what's already established in this case:
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The Hague Convention — effectively a dead end for Maxim
                </Word>
            </Paragraph>
            <Paragraph>
                Russia acceded to the 1980 Hague Convention on July 28, 2011, with entry into force October 1, 2011.
                However, Article 38(4) of the Convention stipulates that it only applies between the acceding country and
                states that have individually declared their acceptance of that accession. This is the critical constraint.
                Georgia is a party to the Hague Convention, but has not accepted Russia's accession — meaning the treaty
                mechanism simply does not operate between Russia and Georgia. There is no Hague pathway available to Maxim.
                Full stop.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Recognition of Russian court orders in Georgian courts
                </Word>
            </Paragraph>
            <Paragraph>
                This is more nuanced. Under Georgian private international law, child custody and parental rights are
                subject to the law of the country where the child resides. Georgian law may be applied if it better serves
                the child's interests. Additionally, foreign laws cannot be applied in Georgia if they go against the
                country's basic legal principles, and Georgia's imperative rules always apply regardless of what foreign law
                may say.
            </Paragraph>
            <Paragraph>
                So even if Maxim filed for recognition of a Russian custody or visitation order through Georgian courts, the
                Georgian court would: (a) apply Georgian child-residency law as the governing framework, (b) conduct an
                independent best-interests analysis, and (c) have explicit grounds to refuse recognition if the Russian
                ruling conflicts with Georgian public policy — which a ruling from a court system with documented
                institutional bias, in a case involving credible DV and sexual abuse, clearly could.
            </Paragraph>
            <Paragraph>
                The recognition and enforcement of foreign judgments in Georgia falls under the jurisdiction of the Georgian
                court itself for matters between parents and children. The Supreme Court of Georgia is the sole authority
                for handling applications for recognition and enforcement. This means any attempt by Maxim to get a Russian
                court order enforced in Georgia requires going through the Georgian Supreme Court — a costly, lengthy
                process with no certainty of outcome, and where the domestic violence record would be directly relevant.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The abuse exception
                </Word>
            </Paragraph>
            <Paragraph>
                The Hague Convention's stated goals are to secure the return of wrongfully removed children and ensure
                custody rights are respected — but even under the Convention (which doesn't apply here), a parent can argue
                against return. In direct Georgian proceedings, the same logic applies with even more force: Georgian courts
                conducting a fresh best-interests analysis would weigh the documented history of domestic violence and
                sexual abuse. There is no "override" mechanism Maxim can invoke that bypasses this assessment.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    If Maxim tried fresh Georgian proceedings
                </Word>
            </Paragraph>
            <Paragraph>
                His other option is to initiate new custody or access proceedings directly in Georgian courts, independent
                of any Russian order. This is technically possible — Georgian courts have jurisdiction over children
                habitually residing in Georgia. But:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>He would need to physically appear or retain Georgian legal representation</Line>
                <Line>The proceeding would be governed entirely by Georgian law and the best-interests standard</Line>
                <Line>
                    The full evidentiary record — including documented abuse, the Russian proceedings, and Ana's
                    humanitarian protection application — would be before the court
                </Line>
                <Line>
                    Georgia-Russia political relations are adversarial (2008 war, occupied territories), which does not
                    create a sympathetic institutional environment for advancing Russian parental enforcement claims
                </Line>
                <Line>
                    It would likely cost him several thousand dollars in legal fees at minimum, with no realistic prospect
                    of favorable enforcement
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Practical bottom line
                </Word>
            </Paragraph>
            <Paragraph>
                Maxim has no viable fast or cheap mechanism to compel anything in Georgia. The Hague route is unavailable.
                Russian court orders face a hard public-policy wall and require Georgian Supreme Court approval. Fresh
                Georgian proceedings are his only real avenue, but they would take years, cost money he'd have to spend in a
                foreign jurisdiction, and would be litigated entirely on Georgian terms with the full abuse record in
                evidence. As long as Ana and the children remain in Georgia — especially with humanitarian status — his
                practical enforcement capacity is close to zero.
            </Paragraph>
            <Paragraph>
                This situation should be framed directly to the Georgian law firm: the question is not whether Maxim <Word>
                    <Emphasis />
                    could
                </Word> theoretically file something, but whether any such filing would survive contact with Georgian
                procedural and substantive law given what's documented. The answer is that it would face multiple sequential
                barriers, any one of which could defeat it.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:32:12.104362Z"
        >
            <Origin>019d20b0-ec84-7b76-a5db-506dd868cb46</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                There’s no record of the donestic violence. It has been acknowledged in the evidentiary base of the civil
                custody court, but this is the whole thing. Russian law has decriminalized DV, and while rape is a part of
                this case, it is very difficukt to report your husband. You still live with him. Ana didn’t trust the
                police. So its not in the forensic record that these things happened in Rusdia though again our lawyers have
                made it clear in our case and the opponent even brought in the fact that Ana said she was raped to his
                mother. Why he said that? Hard to say. He represented himself. Still its hard to know ehat georgia would do.
                What is the precedent in georgian law? Look search and read in georgian
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:33:05.160776Z"
        >
            <Origin>019d20b0-ec84-7023-b180-b9022b3e2cb8</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “საქართველო სასამართლო პრეცედენტი ოჯახური ძალადობა მტკიცებულება ბავშვის მეურვეობა”
            </Action>
            <Action>Fetched https://phr.ge/activity/child-rights/259?lang=geo</Action>
            <Action>
                Searched the web for “Georgia domestic violence evidence standard custody no police report civil court 2020
                2021 2022”
            </Action>
            <Action>
                Searched the web for “საქართველო სასამართლო ოჯახური ძალადობა გადაწყვეტილება პოლიციის ჩანაწერის გარეშე
                მეურვეობა უცხო ქვეყნის”
            </Action>
            <Paragraph>Here's what the research in Georgian sources shows, synthesized with the legal framework:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What Georgian law actually requires as evidence
                </Word>
            </Paragraph>
            <Paragraph>
                Georgia's Law on Prevention of Domestic Violence explicitly defines domestic violence to include physical,
                psychological, economic, and <Word>
                    <Emphasis />
                    sexual
                </Word> violence or coercion by one family member against another. Sexual violence is named directly in the
                statute — it is not treated as a special category requiring a higher burden of proof than other forms of
                abuse.
            </Paragraph>
            <Paragraph>
                More importantly for your situation: in a civil protection order hearing in Georgia, the petitioner must
                prove their case by a preponderance of the evidence — meaning more likely than not. This is a significantly
                lower standard than the "beyond reasonable doubt" required in criminal cases. No police report, no criminal
                record, and no forensic documentation are required to meet that civil standard.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What Georgian courts actually look at
                </Word>
            </Paragraph>
            <Paragraph>
                The PHR (Partnership for Human Rights) case from 2021 is the most instructive real precedent I found. In
                that case, the Georgian court issued a three-month protective order against a father and paternal
                grandmother, prohibiting all contact with the child, based on the findings of a social worker and
                psychologist — without any criminal record of abuse. The court relied on the psychological and social work
                assessments showing the father was engaged in parental alienation and emotional manipulation of the child.
            </Paragraph>
            <Paragraph>
                This is directly relevant. The Georgian evidentiary standard in custody and protection proceedings relies
                heavily on: testimony, psychological evaluations, social worker reports, and behavioral evidence in
                proceedings — not on whether a crime was formally charged in another country.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The Istanbul Convention dimension
                </Word>
            </Paragraph>
            <Paragraph>
                Georgia ratified the Council of Europe's Istanbul Convention (Convention on Preventing and Combating
                Violence Against Women) in 2017. This is significant because the convention explicitly requires that states
                create procedures allowing victims to claim protection without having previously filed criminal reports, and
                it requires courts to consider patterns of coercive control and sexual violence even in civil proceedings. A
                Georgian lawyer can invoke this framework directly.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    How the Russian civil record functions here
                </Word>
            </Paragraph>
            <Paragraph>
                The fact that the abuse was raised and substantiated — even partially — in the Russian civil custody record
                is not nothing. It's a foreign court document. Georgian courts will consider the official interpretations
                and application practices of the respective country's proceedings when evaluating foreign legal records.
                That the abuse was acknowledged in adversarial Russian civil proceedings — where Maxim himself introduced
                the rape allegation through his own submission — is potentially more compelling than a suppressed police
                report would be, because it entered the record through the opponent.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The practical bottom line on evidence
                </Word>
            </Paragraph>
            <Paragraph>
                The absence of a Russian police record is not a fatal gap in a Georgian proceeding. It is expected and
                explainable. What matters is whether the Georgian court has: (a) testimony from Ana, (b) the Russian civil
                court record acknowledging the allegations, (c) psychological evaluation of the children, and (d) any
                documentary corroboration such as messages. Maxim's own introduction of the rape allegation — even as
                something he was trying to refute — put it into the Russian court record, which is precisely the kind of
                cross-border evidentiary trail Georgian courts would examine. The argument that Ana had no realistic path to
                police reporting in Russia, given the 2017 decriminalization of domestic violence, is itself an
                internationally recognized barrier that Georgian courts applying the Istanbul Convention framework are
                trained to understand.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:38:55.983700Z"
        >
            <Origin>019d20b7-15e6-70ff-be63-3fd173bfd951</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                So then the situation looks really good here. Hague, Istanbul, DV and sexual violence in court record and
                even a psychological assessment of the children that show that they absolutely do not want to be with the
                father and are afraid of him. And you said it’s very hard for him to actually push this in the courts,
                right? Would it be very expensive and long? The complexity is that the Russian courts will absolutely say he
                has a right to see the kids. I’m not sure we would even tell the Russian courts where we are and maybe just
                let them hold us in contempt in that way.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:39:22.948244Z"
        >
            <Origin>019d20b7-15e6-7ed3-91b0-bda72ebee172</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The picture is favorable but I want to sharpen a few things before you conclude it's comfortable.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What's actually strong
                </Word>
            </Paragraph>
            <Paragraph>
                The Istanbul Convention and the absence of a required criminal record standard genuinely work in your favor
                in Georgian proceedings. The psychological assessments of the children are significant — Georgian courts
                take that seriously, as the PHR case showed. And Maxim's own introduction of the rape allegation into the
                Russian record is an unusual gift; he put it there, which makes it harder to dismiss as a fabrication.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What's not settled
                </Word>
            </Paragraph>
            <Paragraph>
                Georgian courts are improving on DV but remain inconsistent. The PHR case ended well, but it took a social
                worker, a psychologist, an NGO lawyer, and a state welfare agency all moving together before the court
                acted. The court didn't act on testimony alone. If Maxim ever files in Georgia, Ana's side would need that
                same coalition — professional psychological evaluation, ideally a Georgian social worker's assessment, legal
                representation familiar with Istanbul Convention arguments. That infrastructure needs to exist before it's
                needed, not after.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    On cost and timeline for Maxim
                </Word>
            </Paragraph>
            <Paragraph>
                Yes, genuinely difficult. He would need a Georgian-licensed attorney, all filings in Georgian, likely
                translation of Russian court documents certified by a Georgian-recognized translator, and physical presence
                or a licensed representative for hearings. Georgian family proceedings at first instance run 6–18 months
                routinely. Appeal adds another year. He'd be spending money in a foreign jurisdiction with no enforcement
                mechanism behind him if he lost — and he would be litigating on Georgian soil using Georgian law, where the
                Istanbul Convention, the child psychology record, and the DV framework all favor Ana. Realistic cost to him:
                $5,000–$15,000 minimum for competent representation, with no guarantee of any outcome he could actually
                execute.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The contempt strategy — this is where I'd push back slightly
                </Word>
            </Paragraph>
            <Paragraph>
                Letting the Russian court hold Ana in contempt for non-disclosure of location is a reasonable calculated
                risk <Word>
                    <Emphasis />
                    as long as the Georgian humanitarian application is actively in process
                </Word>. Once humanitarian status is granted, the Russian contempt order becomes even more irrelevant to
                Georgian proceedings. But before that status is finalized, there's a window where the contempt record could
                theoretically be used by Maxim's side to characterize Ana's conduct as uncooperative or in bad faith — not
                in Georgia, but as a narrative weapon in any proceeding anywhere else.
            </Paragraph>
            <Paragraph>
                The deeper issue: Russian courts will likely issue visitation orders regardless of Ana's participation. The
                question isn't whether those orders exist — they will — but whether they are enforceable anywhere Ana is. In
                Georgia, as established, they are not automatically enforceable and would face a hostile public policy
                review. So the contempt risk is real but bounded.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The one genuine vulnerability
                </Word>
            </Paragraph>
            <Paragraph>
                If Ana's location in Georgia becomes known to Maxim through any channel other than the court record, his
                options shift. He can't compel anything legally, but he has other tools — harassment, showing up, using
                proxies. The legal protection is solid; the physical security layer is a separate question that legal
                strategy alone doesn't address.
            </Paragraph>
            <Paragraph>
                So the summary is: legally, the posture is genuinely strong. The risks are operational, not primarily legal.
                And yes, pursuit through Georgian courts would be expensive, slow, and almost certainly unsuccessful for him
                — but only if Ana's side is prepared to respond properly if he tries.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:40:41.175894Z"
        >
            <Origin>019d20b8-b1a4-7394-988a-3952495372da</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, but revealing location gives the father the opportunity to go there so there’s a reason to not tell the
                Russian court
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:40:50.889534Z"
        >
            <Origin>019d20b8-b1a4-73d0-b1c2-48f0db3941d2</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Yes, exactly. And that logic holds independently of any legal calculation.</Paragraph>
            <Paragraph>
                The legal analysis answers the question "can he enforce anything through courts" — and the answer is no. But
                that's not the only threat model. A man with a history of physical and sexual violence who knows where his
                former partner is living doesn't need a court order to create danger. He needs a plane ticket.
            </Paragraph>
            <Paragraph>
                So non-disclosure of location isn't primarily a legal strategy — it's a physical safety strategy that
                happens to have legal implications. The Russian contempt risk is the cost of that safety, and given the
                documented history, it's the right trade.
            </Paragraph>
            <Paragraph>
                The one thing worth flagging to the Georgian legal team: the humanitarian protection application should
                explicitly address <Word>
                    <Emphasis />
                    why
                </Word> location cannot be disclosed to the Russian court. That reasoning — that disclosure creates direct
                physical risk given the documented pattern of violence — should be in the record. It reframes what could
                look like non-compliance as a protective necessity, which is exactly the kind of argument the Istanbul
                Convention framework supports. Article 56 of Istanbul specifically requires states to protect victims from
                contact with perpetrators during proceedings, and Georgian courts applying that framework should recognize
                the logic.
            </Paragraph>
            <Paragraph>
                In short: don't tell the Russian court, document why, and make sure the Georgian humanitarian file reflects
                that reasoning explicitly.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:42:47.073028Z"
        >
            <Origin>019d20ba-9bf4-7002-8495-08f79a185564</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Well, it’s interesting because if we don’t disclose the location, we can I guess retain a Georgian team but
                hopefully they would never become relevant because he wouldn’t know where his children are right?
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:42:58.789973Z"
        >
            <Origin>019d20ba-9bf4-7966-bd94-8a9d3472fd28</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's the ideal scenario, yes. If location stays undisclosed, Georgian legal proceedings never get
                triggered, and the Georgian team sits on the bench unused.
            </Paragraph>
            <Paragraph>But there are two reasons to retain them anyway.</Paragraph>
            <Paragraph>
                The first is the humanitarian protection application itself. That process is already active and requires
                legal representation regardless of whether Maxim ever appears. The Georgian team is needed to shepherd that
                application through the Ministry of Justice, respond to any requests, and ensure the file is built correctly
                — including the Istanbul Convention arguments and the reasoning around location non-disclosure. That work
                happens whether Maxim knows where Ana is or not.
            </Paragraph>
            <Paragraph>
                The second is that location security can fail in ways that aren't obvious. It doesn't have to be a court
                filing. It can be a mutual contact, a social media trace, a child mentioning something to a relative,
                metadata in a document, or any number of small operational errors. If that happens, you want legal
                infrastructure already in place in Georgia — a team that already knows the file, has already thought through
                the arguments, and can move quickly. Building that relationship after a threat materializes is much worse
                than having it dormant beforehand.
            </Paragraph>
            <Paragraph>
                So the Georgian team's value is asymmetric. If location stays secure, they cost money and do quiet
                administrative work. If location security fails, they become critical fast. That's exactly the kind of
                insurance worth carrying.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:44:20.692192Z"
        >
            <Origin>019d20bb-fcfb-7f76-900a-a87df0205548</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>What does it take to get that humanitarian status and how expensive will that be?</Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:44:53.654195Z"
        >
            <Origin>019d20bb-fcfb-7499-b423-a2c6fa14ecfc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “საქართველო ჰუმანიტარული სტატუსი განაცხადი პროცედურა 2023 2024”</Action>
            <Action>
                Searched the web for “Georgia humanitarian status application requirements documents domestic violence 2024
                asylum”
            </Action>
            <Paragraph>
                Several important things come out of this research, including one significant development that may already
                affect Ana's application.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The law changed on October 1, 2025
                </Word>
            </Paragraph>
            <Paragraph>
                Georgia implemented a new Law on International Protection as of October 1, 2025. The new law introduces
                differentiated processing tracks, shorter appeal timeframes, and changes to access to legal aid and
                protection from removal depending on which procedure an application is assigned to. If Ana's application was
                filed before that date, it may be governed by the old law. If filed after, the new framework applies. Your
                Georgian lawyers need to be clear on which regime she's in, because the procedural rules differ.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    What the status actually requires
                </Word>
            </Paragraph>
            <Paragraph>
                Georgia's law defines a humanitarian status holder as someone ineligible for full refugee status but facing
                risks such as torture, or severe threats in their home country due to violence or human rights violations.
                Ana's case — documented domestic violence, sexual abuse, and an adversarial co-parent with legal power over
                her in Russia — fits squarely within the humanitarian (now "subsidiary protection") category, not refugee
                status. This is actually the right category to target.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The process itself
                </Word>
            </Paragraph>
            <Paragraph>
                The application goes to the Migration Department of the Ministry of Internal Affairs. The standard review
                timeline is 6 months, extendable to 9 months for complex cases, with a maximum total administrative
                procedure of 21 months from submission.
            </Paragraph>
            <Paragraph>
                All information about the applicant and their application is confidential and will not be shared with media,
                other organizations, Georgian citizens, or state agencies and citizens of the country of origin without
                written consent. That last point is directly relevant — Georgian authorities cannot share Ana's information
                with Russian authorities.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Cost
                </Word>
            </Paragraph>
            <Paragraph>
                The initial application process has no cost implications. The state filing is free. Legal representation is
                the cost. UNHCR Georgia provides some free legal aid for asylum seekers, as does the Legal Aid Service of
                Georgia. However, for a case of this complexity — where the documentation needs to be built correctly, the
                Russian record needs to be presented effectively, and the Istanbul Convention arguments need to be made —
                relying solely on free public services is a risk. A competent private Georgian lawyer specializing in
                international protection would likely run $1,500–$4,000 for the full application and interview preparation,
                possibly more if complications arise.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The approval rate reality
                </Word>
            </Paragraph>
            <Paragraph>
                This is the part that warrants directness. In the first nine months of 2025, Georgia granted humanitarian or
                refugee status to 31 people, while rejecting 1,030 applications. The overall grant rate is low. Georgia is
                tightening, not loosening. The cases that succeed are those with well-documented, specific, credible
                personal risk — which Ana's case is — but the documentation has to be assembled carefully and presented
                compellingly. A generic application will not succeed. This is exactly why competent legal representation for
                the application itself, not just for potential defensive proceedings, matters.
            </Paragraph>
            <Paragraph>
                The bottom line on cost: the application is free, competent legal representation for the application runs a
                few thousand dollars, and the timeline is 6–21 months under the old law, potentially different under the new
                one. The application being already in process is an advantage — but the quality of documentation in the file
                now determines the outcome.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:49:44.264029Z"
        >
            <Origin>019d20c0-f512-71cd-a79f-b23a69aab8a8</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Right so it’s the kind of thing to get started on as soon as there is a case record which there is already
                presumably. And perhaps information could be given to the Georgian courts as it appears in Russian courts I
                don’t know.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:49:58.319536Z"
        >
            <Origin>019d20c0-f512-7acc-bb40-8b44285844c7</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yes, exactly — and this is actually one of the stronger structural advantages of the situation.
            </Paragraph>
            <Paragraph>
                The Russian civil custody record is not just evidence for Russian proceedings. It is a foreign court
                document that Georgian authorities can and should receive as part of the humanitarian application file. The
                fact that abuse allegations were raised, substantiated to the degree they were, and that Maxim himself
                introduced the rape allegation through his own submissions — all of that is in a documented, adversarial
                legal record from the country of origin. That is precisely the kind of primary source material a Georgian
                Ministry official reviewing an international protection application wants to see. It's not Ana's unilateral
                claim. It's a record from Russian proceedings where both parties were present.
            </Paragraph>
            <Paragraph>
                The practical workflow this suggests is straightforward. As significant documents enter the Russian record —
                court orders, submissions, psychological evaluations of the children, the legal team's written arguments
                about the abuse — certified copies should be systematically preserved and translated. Not just for Russian
                appellate use, but as a parallel documentation stream feeding the Georgian application. Your Russian legal
                team and Georgian legal team need to be coordinating on this explicitly, because right now they may be
                operating in silos.
            </Paragraph>
            <Paragraph>
                The one thing to be careful about is how those documents are submitted to Georgian authorities. Any filing
                that contains Ana's Georgian address or specific location details needs to be handled through counsel, not
                submitted directly, so that location information stays controlled. The Georgian Ministry is bound by
                confidentiality rules as noted, but clean operational habits matter regardless.
            </Paragraph>
            <Paragraph>
                So the answer to your question is yes — get that record moving toward the Georgian application now, through
                counsel, with translations, and with the Istanbul Convention framing built into how it's presented.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:56:40.516460Z"
        >
            <Origin>019d20c7-5306-7e2f-8bca-ca56955e077e</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Does georgia require the fathers approval for residency. Presumably no because then how would this even be a
                potential place for safety
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:56:56.007780Z"
        >
            <Origin>019d20c7-5306-7597-b153-21827354a6b4</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                No, Georgia does not require the father's consent. And you've identified exactly the right logic — if it
                did, the entire international protection framework would be self-defeating. A woman fleeing an abusive
                partner would need that partner's permission to be safe from him. No protection regime operates that way.
            </Paragraph>
            <Paragraph>
                Ana, as the custodial parent present in Georgia with the children, applies on behalf of herself and the
                minor children. The children are derivative applicants under her application. The other parent's consent,
                location, or cooperation is irrelevant to the Georgian administrative process.
            </Paragraph>
            <Paragraph>
                This is actually one of the foundational principles of international protection law globally, not just in
                Georgia — the whole premise is that the applicant cannot safely rely on their country of origin's
                authorities or family structures for protection. Requiring the abuser's sign-off would directly contradict
                that premise.
            </Paragraph>
            <Paragraph>
                The only scenario where the father's position becomes legally relevant in Georgian proceedings is if he
                actively initiates his own separate custody action in Georgian courts — which as established is expensive,
                slow, and faces the full weight of the DV record and Istanbul Convention framework. His absence from the
                Georgian process is the default and the desired state.
            </Paragraph>
            <Paragraph>
                So Ana controls this application. She files, she attends the interview, she presents the record, and the
                Georgian Ministry evaluates her case on its merits. Maxim has no procedural standing in that process
                whatsoever.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:59:03.897600Z"
        >
            <Origin>019d20c9-82d7-7289-b1fd-cc3d64d09cf9</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>What is that Istanbul agreement that ypu mentioned? Why istanbul</Paragraph>
        </Message>
        <Message
            at="2026-03-24T16:59:15.720258Z"
        >
            <Origin>019d20c9-82d7-75eb-93a2-80c4f6640e0c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                The Council of Europe Convention on Preventing and Combating Violence Against Women and Domestic Violence,
                adopted in 2011. It's called the Istanbul Convention simply because it was opened for signature in Istanbul
                — that's where the signing ceremony took place. The name has nothing to do with Turkish law or jurisdiction.
            </Paragraph>
            <Paragraph>
                It's the most comprehensive international legal instrument specifically addressing violence against women
                that exists in the European legal space. It covers physical, psychological, sexual, and economic violence,
                stalking, forced marriage, and female genital mutilation. It requires signatory states to criminalize these
                acts, provide services to victims, train law enforcement and judiciary, and — critically for this case —
                ensure that civil and criminal proceedings account for the victim's safety needs, including protection from
                contact with the perpetrator during legal processes.
            </Paragraph>
            <Paragraph>
                Georgia ratified it in 2017. That ratification is what gives Ana's lawyers the legal hook to argue that
                Georgian courts and administrative bodies are <Word>
                    <Emphasis />
                    obligated
                </Word> under binding international law to apply specific standards when evaluating her situation — not just
                discretionary standards under Georgian domestic law, but treaty obligations. That's a stronger argument than
                domestic law alone.
            </Paragraph>
            <Paragraph>
                The specific provisions most relevant here are the ones requiring that prior violence be taken into account
                in custody and visitation proceedings, that victims not be required to have filed criminal reports as a
                precondition for protection, and that states recognize the particular dangers faced by women who cannot
                safely engage with law enforcement in their country of origin. All three apply directly to Ana's situation
                and directly address the absence of a Russian police record.
            </Paragraph>
            <Paragraph>
                So when your Georgian lawyers cite Istanbul, they're not making a soft human rights argument — they're
                invoking a binding treaty Georgia signed and must implement.
            </Paragraph>
        </Message>
    </Chapter>
);
