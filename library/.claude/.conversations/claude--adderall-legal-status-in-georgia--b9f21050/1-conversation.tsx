import { Bold, Chapter, Emphasis, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-07-18T15:41:45.697926Z"
        >
            <Origin>019f75e4-bff6-7905-b49a-2a130e3f9f6f</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Is it true that in georgia adderall is completely banned with no prescription path and it is not considered
                to have any medical benefit?
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:42:50.678266Z"
        >
            <Origin>019f75e4-bffa-7f0a-81e4-ab1b4264288d</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “Adderall amphetamine legal status Georgia country banned”</Action>
            <Action>Searched the web for “ამფეტამინი საქართველო ნარკოტიკული საშუალებების სია აკრძალული”</Action>
            <Action>Searched the web for “амфетамин Грузия список II запрещённые наркотические средства закон”</Action>
            <Action>
                Searched the web for “ADHD medication Georgia Tbilisi Adderall methylphenidate available prescription expat”
            </Action>
            <Action>Searched the web for “მეთილფენიდატი რიტალინი საქართველოში რეგისტრაცია 2025 ADHD მედიკამენტი”</Action>
            <Paragraph>Mostly true in practice, with one nuance in the framing. Here's what the sources say:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Formal classification:
                </Word> Adderall (amphetamine/dextroamphetamine) sits on List II of Georgia's controlled substances -
                classified as a high-risk narcotic drug limited in circulation. Technically, the law's definition of List II
                is narcotic drugs with high medical and social risk that are <Word>
                    <Emphasis />
                    permitted
                </Word> for medical use in Georgia but restricted in circulation - so on paper, the law does not say it has
                zero medical value (that language belongs to List I, the strictly-restricted tier).
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Practical reality:
                </Word> the distinction is academic. Per the Georgian ADHD advocacy site adhd.ge (still active as of 2025),
                methylphenidate, dexmethylphenidate, dextroamphetamine and products containing them are not registered in
                Georgia's pharmaceutical market - doctors cannot prescribe them and no pharmacy carries them. Georgians who
                need these medications buy them abroad, typically in Turkey or the EU. So there is no domestic prescription
                path for any stimulant ADHD medication, amphetamine or otherwise.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Importation:
                </Word> this is where it gets sharp. In June 2026 a Canadian with a valid ADHD prescription was arrested
                entering Georgia with his Adderall - the medication was prohibited from importation and treated as a
                narcotic substance. One Russian-language relocation blog claims List II/III substances are theoretically
                importable with documentation within a 31-day limit, but also notes that as of October 1, 2025, import of
                psychotropic and narcotic substances is permitted only to state legal entities. Sources are genuinely split
                on whether a documented personal-use exception exists on paper - but the arrest case shows how it plays out
                at the border.
            </Paragraph>
            <Paragraph>
                So: "no prescription path" - confirmed. "Completely banned" - effectively yes for import and access, though
                the formal mechanism is non-registration plus narcotics classification rather than a List I "no medical use"
                designation.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:45:01.750568Z"
        >
            <Origin>019f75e7-be16-7471-9629-2f8746d826c3</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Why is George so strict with pharmaceuticals like benzodiazepines and Adderall? Is this similarly true for
                surrounding countries? Is there like a black market for Adderall that people with ADHD use because the
                options like Wellbutrin and Strattera are not very effective so I’m kind of shocked that there’s a country
                that just doesn’t allow this.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:45:46.017830Z"
        >
            <Origin>019f75e7-be17-7b42-b2f7-a7bd48d92b24</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Georgia zero tolerance drug policy history Soviet legacy harsh drug laws reform”
            </Action>
            <Action>
                Searched the web for “Adderall methylphenidate banned Russia Armenia Azerbaijan Turkey ADHD stimulants legal
                status”
            </Action>
            <Action>Searched the web for “риталин метилфенидат амфетамин запрещён в России список I СДВГ лечение”</Action>
            <Paragraph>A few threads here.</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Why Georgia is strict.
                </Word> It's not really an evidence-based judgment about amphetamine's therapeutic value - it's layered
                history. The repressive approach to anything classified as a narcotic has endured largely unchanged since
                the Soviet period, then hardened further when Saakashvili set a zero-tolerance drug policy in 2006, with
                seven- to fourteen-year sentences for possession, and the incoming Georgian Dream government softened
                punishments but kept the zero-tolerance framework in place. The law makes essentially no distinction between
                possession for personal use and trafficking. And it's currently moving in the stricter direction: 2025
                amendments lengthened sentences, raised fines, made refusing a drug test punishable, and introduced
                mandatory treatment - with critics noting the coercive-treatment approach is rooted in Soviet-era ideology.
                On top of that, the ADHD-specific gap is partly just market mechanics: registration requires a manufacturer
                or importer to bother, and no one has registered any stimulant in a small market with a hostile regulator.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Surrounding countries.
                </Word> Russia is even stricter: both Adderall (amphetamine) and Ritalin (methylphenidate) are on Russia's
                List I - circulation and possession fully prohibited, and while a Russian doctor can diagnose ADHD, no
                doctor can prescribe these drugs. Turkey is the regional outlier in the other direction - methylphenidate
                (Ritalin, Concerta) is legally prescribed there, which is why Georgians who need these medications typically
                buy them in Turkey or in EU countries. Armenia and Azerbaijan I don't have solid primary sourcing on;
                travel-medication guides list them among restricted countries, but I'd call the specifics not verified. The
                broad pattern is that the post-Soviet space treats stimulants as narcotics first and medicines distantly
                second, and Adderall specifically was never approved even by the EMA, which applied stricter risk-benefit
                thresholds than the FDA - so Georgia's position is extreme but not isolated.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Black market.
                </Word> Yes, one exists, though it's more Ritalin-shaped than Adderall-shaped in this region - the
                methylphenidate sold illegally isn't made in clandestine labs; it's pharmaceutical product diverted from
                legitimate production. The documented pattern for Georgian ADHD patients, though, is mostly the
                legal-purchase-abroad route (Turkey) rather than a domestic street market - which still leaves them
                technically exposed at the border, per the import rules from earlier. One perverse effect researchers note
                about the zero-tolerance regime generally: it pushes users toward new, unlisted synthetic substances to stay
                ahead of the banned list - often more dangerous than what they replace.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:47:39.701294Z"
        >
            <Origin>019f75ea-26e1-7dc6-971b-ae9cc61fde37</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Wait, so can you find someone who will prescribe the medication and then you find a way to order the
                prescription from Turkey and if you provide the right paperwork it’s legal? Is there something like that?
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:48:13.918789Z"
        >
            <Origin>019f75ea-26e2-72b5-b341-ce794c557efa</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Georgia customs personal import controlled medication prescription rules 2025
                psychotropic narcotic traveler”
            </Action>
            <Paragraph>
                Something like that exists on paper, but with two important corrections to the mechanism you described.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The legal pathway is carry, not mail.
                </Word> Per Georgia's MFA and embassy pages: individuals with medical needs may bring into Georgia, for
                personal use, medications purchased abroad containing psychotropic or narcotic substances, up to a 31-day
                supply - but this rule does not apply to substances whose circulation is prohibited under Georgian law. The
                medication must be declared at customs with a prescription or physician's note showing the person's
                identity, the drug name, composition, dosage, and duration of use. The older embassy guidance adds that the
                prescription photocopy should be translated into English and apostille-certified, and it explicitly permits
                prescriptions for drugs not registered in Georgia. So the model is: get legally prescribed and dispensed in
                Turkey, carry it across the border yourself, declare it with the paperwork. Mailing a parcel of it is a
                different and much worse situation - that's the shipping-controlled-substances problem we've covered before.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The catch is which tier the drug falls in.
                </Word> The exemption excludes "prohibited circulation" substances, and that's exactly where it gets murky
                for amphetamine specifically. One guide frames it as: restricted substances can be brought in with proper
                documentation; prohibited substances cannot be imported under any circumstances regardless of prescription.
                Methylphenidate from Turkey with a Turkish prescription plausibly fits the documented-restricted tier. But
                the June 2026 case says the Canadian's prescribed Adderall was treated as prohibited from importation, which
                suggests amphetamine may sit on the wrong side of that line - though the reporting doesn't say whether he
                declared it or had the apostilled paperwork, so I can't tell you if the documents would have saved him.
            </Paragraph>
            <Paragraph>
                One more unresolved wrinkle: a Russian-language source claims as of October 1, 2025, import of psychotropic
                and narcotic substances is permitted only to state legal entities. The embassy pages describing the personal
                31-day exception may predate that change - I can't confirm whether the personal exception survived it. Given
                the stakes (this is criminal law, and the downside is arrest), this is squarely a
                confirm-with-a-Georgian-lawyer-or-Revenue-Service question before anyone acts on it. The specific things to
                verify: whether amphetamine is in the prohibited or restricted tier, and whether the personal-carry
                exception is still in force post-October 2025.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:48:57.320705Z"
        >
            <Origin>019f75eb-56b9-7660-b7c2-7f7284d9035d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                OK, but then, if it’s Carrie, you have to live next to the Turkish border for that to mean anything at all
                also, unless you’re in batumi this doesn’t sound like a real option. If people are smuggling it across the
                Turkish border. Well then that’s just plain illegal and might as well be a black market.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:49:16.530981Z"
        >
            <Origin>019f75eb-56ba-7a0e-9603-b20c49d3d52c</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's an accurate read of the structure. The 31-day cap makes it worse than just geography - even someone
                in Batumi twenty minutes from Sarpi can only ever hold a month's supply legally, so the "legal" version of
                this is a monthly international trip with apostilled paperwork, forever. From Tbilisi that means either the
                ~6-hour drive to the border or a flight to Istanbul each month. As a treatment plan for a chronic condition,
                that's not really a functioning access path - it's a loophole shaped like one.
            </Paragraph>
            <Paragraph>
                And yes, anything short of the full ritual - buying in Turkey and crossing without declaring, having a
                friend mule it, mailing it - is legally identical to trafficking under Georgian law, which as the earlier
                sources showed makes no distinction between possession for personal use and for trafficking. The sources on
                Georgian ADHD patients buying in Turkey describe what people do, not what's legal; most of that traffic is
                presumably undeclared and carries exactly the exposure the Canadian case demonstrated. So your framing
                holds: for a Tbilisi resident there's effectively no sustainable legal path to stimulant treatment, and the
                actually-used paths are criminalized. The only fully legal domestic options are the non-stimulants - which
                is where you started, with the observation that those often don't work well. That gap is the whole complaint
                of the Georgian ADHD advocacy community: their core demand is simply that at least one stimulant medication
                be prescribable, stocked, and affordable in Georgia for both children and adults - which tells you it
                currently isn't.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:51:51.627456Z"
        >
            <Origin>019f75ed-ff56-7df2-aaf5-f52dd5a9f836</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I noticed they switched benzodiazepine to a 14 day supply and this evening includes Ambien. Georgia is
                really serious about controlled substances. It makes it difficult for people I meet
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:52:18.266682Z"
        >
            <Origin>019f75ed-ff5a-7d44-978b-d9e589529e80</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Georgia import benzodiazepine 14 day supply limit zolpidem Ambien customs rule”
            </Action>
            <Action>Searched the web for “Грузия ввоз лекарств бензодиазепины 14 дней новые правила 2026 золпидем”</Action>
            <Paragraph>
                I looked for the 14-day change and couldn't find it - everything I can reach, including the embassy pages
                and Russian-language guides updated as recently as June 2026, still states a 31-day supply limit for
                controlled medications with full documentation, and one 2026 guide specifically places benzodiazepines and
                Z-drugs like zolpidem in the List II/III tier importable with documents within the 31-day framework. So
                either the change is recent enough that it hasn't propagated to any indexed source yet, or it's in a
                Georgian-language regulation update I didn't surface. Given how fast Georgian regulations have been moving
                this year, a newer rule existing isn't implausible at all - if you saw it on an official page (Revenue
                Service, matsne, an embassy notice), that would outrank everything I just cited. Where did you come across
                it? I can chase the primary source from there.
            </Paragraph>
            <Paragraph>
                On the Ambien point specifically: worth noting zolpidem isn't chemically a benzodiazepine - it's a
                nonbenzodiazepine sedative-hypnotic ("Z-drug"), UN Psychotropic Schedule IV - but regulators frequently
                bundle it with benzos because the dependence profile is similar, so a rule covering both wouldn't be
                surprising.
            </Paragraph>
            <Paragraph>
                And yes - for the people you're meeting, the practical upshot is rough: anyone arriving on a benzo, Z-drug,
                or stimulant regimen faces either a monthly paperwork-and-border cycle or switching to whatever's actually
                registered in Georgian pharmacies.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:52:56.924797Z"
        >
            <Origin>019f75ee-fe95-7f41-937e-b71ed1227e4d</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                We’re not talking about bringing them into the country. Look about recent laws about a georgian psychiatrist
                and how long they’re able to provide a prescription.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:53:15.627860Z"
        >
            <Origin>019f75ee-fe96-71e7-8cf9-ae804a94c2e1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “საქართველო ბენზოდიაზეპინების გამოწერა რეცეპტი 14 დღე ახალი წესი ფსიქიატრი”
            </Action>
            <Paragraph>
                You're right, and now I've found it - it's in Georgian-language coverage, which is why my English and
                Russian searches missed it. Per Batumelebi: from April 1 the rules for dispensing psychotropic medications
                changed, and an adult must now appear at a dispensary every 14 days to receive a new prescription. Radio
                Tavisupleba adds a further constraint: a new prescription may only be written once the patient has no more
                than five days of supply remaining. This sits on top of the 2022 change that moved psychotropic
                prescriptions to electronic-only form, eliminating paper prescriptions for this drug group.
            </Paragraph>
            <Paragraph>
                The Georgian press coverage is critical of it for exactly the reason you'd expect: people in regions and
                smaller towns without authorized pharmacies or a dispensary now have to travel to another city twice a month
                for medication, and the Health Ministry hasn't even answered how many authorized pharmacies exist in Georgia
                or how they're distributed, while around 80,000 people are registered at psychiatric dispensaries.
            </Paragraph>
            <Paragraph>
                So the full picture for the people you're meeting: psychotropics are dispensed only through authorized
                pharmacies, electronic prescription only, renewable every 14 days in person, and only in the final five days
                of the previous supply. For anyone on a stable long-term benzodiazepine or Z-drug regimen, that's 26
                psychiatrist visits a year to stay continuously medicated.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:54:13.207364Z"
        >
            <Origin>019f75f0-28ac-7bc2-a8a4-412280944b74</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Well, right in project memory that this is the Georgian project and you should always search on the Georgian
                language to find information out about George
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:54:27.109199Z"
        >
            <Origin>019f75f0-28ad-7d9e-8337-d3ab72536ac1</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Edited memory</Action>
            <Action>Edited memory</Action>
            <Paragraph>
                Done. The rule now reads: for any research about Georgia, always run Georgian-language searches, since
                Georgian sources are the primary record and recent regulatory changes often appear only there - with today's
                14-day prescription rule noted as the example of what English and Russian searches miss.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:55:00.870579Z"
        >
            <Origin>019f75f0-e2a2-7a36-acaf-4bab2a089674</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                No, no no this is not a memory about regulatory anything. This is a general property about any search in
                this project. It has nothing to do with medication.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:55:07.405783Z"
        >
            <Origin>019f75f0-e2a3-7865-a295-d87cb9854a1e</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Edited memory</Action>
            <Paragraph>
                Fixed - it's now a general rule for the project: any search about Georgia, on any topic, always includes
                Georgian-language queries.
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:55:35.716422Z"
        >
            <Origin>019f75f1-6add-7d37-8258-0ec57aa30499</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Every search in the project named Georgia it’s going to be about that so just make it the default language
                for searching period!!
            </Paragraph>
        </Message>
        <Message
            at="2026-07-18T15:55:42.466011Z"
        >
            <Origin>019f75f1-6ade-7686-8a5a-ca5b3966f0d9</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Edited memory</Action>
            <Paragraph>
                Done. Georgian is now the default search language for every search in this project, no qualifiers.
            </Paragraph>
        </Message>
    </Chapter>
);
