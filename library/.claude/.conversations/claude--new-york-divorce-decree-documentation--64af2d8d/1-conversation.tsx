import { Bold, Chapter, Emphasis, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-05-18T13:11:05.525020Z"
        >
            <Origin>019e3b36-179b-7d27-bcdf-305617c7bc21</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>For nys does divorce decree exist?</Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:11:20.124270Z"
        >
            <Origin>019e3b36-179b-766f-8a8f-6a0f1b7cc3fc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “New York State divorce decree judgment of divorce document name”</Action>
            <Paragraph>
                Yes. In New York, the court-issued document ending a marriage is formally titled "Judgment of Divorce" (form
                UD-11), signed by a Supreme Court justice, but it's commonly referred to as a divorce decree — both terms
                are used interchangeably by NY courts, county clerks, and the Department of Health.
            </Paragraph>
            <Paragraph>NY actually has two related documents:</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        Divorce decree / Judgment of Divorce
                    </Word> — the full court order with all terms (custody, support, property, etc.), filed with the County
                    Clerk in the county where the case was heard.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Divorce certificate
                    </Word> — a short summary record (parties, date, place) filed with the NYS Department of Health, only
                    for divorces granted on or after January 1, 1963.
                </Line>
            </Paragraph>
            <Paragraph>
                For divorces granted before January 1, 1963, the divorce decree is the only document available — no
                certificate exists. To get a certified copy of the decree itself, you contact the County Clerk where the
                divorce was granted, not the state.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:14:54.176769Z"
        >
            <Origin>019e3b39-9840-7435-a567-419cca3d30cc</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I have acertificate of no appeals and my affidavid and ageorgia says its not enough to declare that I was
                married and conclude that im not - georgia the country
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:15:22.559971Z"
        >
            <Origin>019e3b39-9840-756d-98bb-57fdd61a2e5e</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Right — Georgia needs primary source documents, not your attestation. A certificate of no appeals only
                proves the judgment is final; it doesn't prove the underlying facts (that a marriage existed and was
                dissolved). Your affidavit is self-declaration, which has no probative value for civil status determination.
            </Paragraph>
            <Paragraph>
                What Georgia is looking for is the <Word>
                    <Bold />
                    Judgment of Divorce itself
                </Word> (the actual decree from the NY Supreme Court) — apostilled and translated into Georgian. That single
                document establishes both: (a) the marriage existed, and (b) it was legally terminated, with terms.
            </Paragraph>
            <Paragraph>The full package Georgian authorities typically require for foreign divorce recognition:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Certified copy of the Judgment of Divorce
                    </Word> from the County Clerk in the NY county where the divorce was granted. Not a certificate, not a
                    summary — the full signed judgment.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Apostille
                    </Word> from the NY Department of State (Albany) — Georgia joined the Hague Apostille Convention in
                    2007, so an apostille is sufficient; no further legalization needed.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Certified Georgian translation
                    </Word> by a notarized translator in Tbilisi (House of Justice or a licensed translation bureau can do
                    both translation + notarization in one stop).
                </Line>
                <Line>
                    <Word>
                        <Emphasis />
                        Optionally:
                    </Word> your marriage certificate, also apostilled and translated, if they're questioning whether the
                    marriage existed at all.
                </Line>
            </Paragraph>
            <Paragraph>
                The certificate of no appeals you already have is useful as a supplement attached to the decree, but on its
                own it answers the wrong question.
            </Paragraph>
            <Paragraph>
                One clarifying point that affects the path: are you trying to register the divorce with the Georgian civil
                registry (House of Justice / სახელმწიფო სერვისების განვითარების სააგენტო), or just prove single status for
                something specific (remarriage, banking, residency)? The document requirements are slightly different —
                registry recognition is the heavier process; proving single status for a transaction is sometimes lighter.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:17:17.962897Z"
        >
            <Origin>019e3b3b-cb31-7ac1-8366-543f913bf2ae</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>I seem to have the divorce decree but its not apostilled. I am in Georgia</Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:17:55.552899Z"
        >
            <Origin>019e3b3b-cb32-7af8-9fd2-2560714bd6c2</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “New York apostille divorce decree process mail from abroad Department of State”
            </Action>
            <Paragraph>
                The apostille can only be issued by the <Word>
                    <Bold />
                    NY Department of State
                </Word> — not by a US embassy, not by DC, and not from Georgia. So the document has to physically travel
                back to New York. There's no remote workaround for that.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The process for a NY court-issued divorce decree:
                </Word>
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Verify your decree is properly certified by the County Clerk.
                    </Word> Look at it — does it have the County Clerk's signature and a raised or colored seal (red, blue,
                    purple) saying "true copy" or "certified"? A judge's signature alone is not enough. NY DOS requires the
                    County Clerk to first authenticate the judge's/clerk's signature before they'll apostille.
                </Line>
                <Paragraph>
                    <List />
                    <Line>If yes: skip to step 2.</Line>
                    <Line>
                        If no: you need a fresh certified copy from the County Clerk in the county where the divorce was
                        granted. They mail it for a small fee.
                    </Line>
                </Paragraph>
                <Line>
                    <Word>
                        <Bold />
                        Submit to NY Department of State for apostille.
                    </Word> $10/document. Mail-in works; you don't need to appear. Address: NYS Department of State,
                    Division of Licensing Services, Apostille Unit (Albany).
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Return shipping.
                    </Word> Include a prepaid international courier envelope (DHL/FedEx) or use your Traveling Mailbox in
                    Sanford as the return address, then forward to Tbilisi.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Translate in Tbilisi.
                    </Word> Once apostilled, take it to any licensed translation bureau or the House of Justice — they'll do
                    certified Georgian translation of both the decree and the apostille. The apostille itself must be
                    translated, not just the decree.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Practical options from where you are:
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    <Word>
                        <Bold />
                        DIY by mail:
                    </Word> You ship the decree to a NY contact (or directly to the County Clerk if it needs
                    re-certification), then they forward to NY DOS, then back to your Traveling Mailbox, then to you.
                    Cheapest. 4–8 weeks realistic, plus shipping.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Apostille service:
                    </Word> Companies like Apoling Solutions, Global Apostille, or American Notary Service Center handle the
                    whole chain (County Clerk → DOS → international shipping). Roughly $75–150 in service fees plus
                    apostille and shipping. They can also retrieve a fresh certified copy from the court if yours isn't
                    clerk-certified. 2–3 weeks typical.
                </Line>
            </Paragraph>
            <Paragraph>Two things I'd want to know to give you the tightest next step:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>Which NY county was the divorce granted in?</Line>
                <Line>Is the decree physically in Tbilisi with you, or somewhere in the US?</Line>
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:18:26.651921Z"
        >
            <Origin>019e3b3c-d746-72ef-bb32-234a2cba718c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yeah i got it with my crrtificate of no appeals I think. I just didn’t get it apostilled. Wish one counted
                for both
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:18:39.184934Z"
        >
            <Origin>019e3b3c-d747-744b-86fc-6b7d5fc7abdc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Yeah, the two-step authentication is one of those bureaucratic frustrations that exists because the
                apostille is verifying the County Clerk's signature, not the document itself — it's signature-chain logic,
                not content logic.
            </Paragraph>
            <Paragraph>
                Good news though: if you got the decree together with the certificate of no appeals, it almost certainly
                already has the County Clerk's certification on it (raised/colored seal, clerk's signature) — that bundle is
                what the clerk issues together. So you're probably already past step 1 and can ship straight to NY DOS for
                the apostille.
            </Paragraph>
            <Paragraph>
                Worth checking the decree itself to confirm the clerk's seal is on it. If it is, you skip the
                re-certification entirely.
            </Paragraph>
            <Paragraph>
                And one small efficiency: get <Word>
                    <Bold />
                    both
                </Word> documents apostilled at the same time — the decree and the certificate of no appeals. It's $10 each,
                same envelope, same trip. Georgian authorities sometimes want to see the finality certification alongside
                the decree, so having both apostilled covers you.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:20:05.687700Z"
        >
            <Origin>019e3b3e-5880-70cf-8f35-cd6710668eb4</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                If document was signed twice with same signature different instance can one count for both?
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:20:16.204011Z"
        >
            <Origin>019e3b3e-5881-7346-a02c-e9eca07c7a27</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                No. The apostille authenticates a specific document instance, not a signature in the abstract. Even though
                it's the same clerk's signature, each document is a separate physical instance requiring its own apostille —
                that's why NY DOS charges per document ($10 each), not per signature or per signer.
            </Paragraph>
            <Paragraph>
                The only exception is when documents are physically bound together by the clerk into a single attested
                packet (ribbon-bound with a notation declaring them one instrument). Decree + certificate of no appeals are
                almost always issued as separate documents, so they'd each need their own apostille.
            </Paragraph>
            <Paragraph>
                Practically: just send both. $20 total instead of $10, same envelope, same trip — the marginal cost is
                trivial compared to the risk of Georgia rejecting one of them.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:21:06.550472Z"
        >
            <Origin>019e3b3f-43b0-7228-acc8-35819cf38b3a</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Yeah but we’re getting married now. Supposed to happen in two days. Might have to postpone but georgia
                technically does not care
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:21:53.700175Z"
        >
            <Origin>019e3b3f-43b1-76e8-9e14-d85474ac3ef6</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>Two days is tight but possibly workable. Two angles before you decide to postpone:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    US Embassy Tbilisi
                </Word> can notarize a sworn affidavit of single status / no impediment to marriage for US citizens. It's
                sworn to a US federal officer, which sometimes satisfies the same evidentiary purpose as an apostilled
                decree from the Georgian authority's perspective. Worth a same-day call to ask if they can do an appointment
                tomorrow. Embassy notarizations are routine; they're set up to handle this.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Different House of Justice or a notary-officiated ceremony
                </Word> — there's real variation in how strict individual officers are. If one clerk rejected your packet,
                another branch or a notary handling the ceremony may apply the requirement differently. Georgia's
                foreign-marriage process is famously flexible compared to most countries, which probably matches what you
                mean by "technically does not care."
            </Paragraph>
            <Paragraph>
                One question that determines the right move: when the official said it wasn't enough, did they specifically
                ask for an <Word>
                    <Bold />
                    apostille
                </Word>, or did they say they need proof that you <Word>
                    <Bold />
                    were married and are no longer
                </Word>? If the latter, an embassy-notarized affidavit may close it. If they specifically named the
                apostille, only the apostille (or postponement) gets you there.
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:22:56.934666Z"
        >
            <Origin>019e3b40-f744-7e1f-a302-9268ef2f6f4b</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                I have my affidavit. Look up georgian marriage law. I was adding divorce stuff for us. The people i work
                with said it isn’t necessary for georgia
            </Paragraph>
        </Message>
        <Message
            at="2026-05-18T13:23:23.916832Z"
        >
            <Origin>019e3b40-f745-70e3-a270-a7cf6ac390c4</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Georgia country marriage requirements foreigners previously married divorce documents
                House of Justice”
            </Action>
            <Paragraph>
                Your coordinators are right on the practical reality. Here's what the law actually says vs. what happens in
                practice:
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Formal rule:
                </Word> Georgia's Law on Civil Acts (Dec 2011) does list "documents confirming the termination of previous
                marriages" as a required submission for previously-married foreigners, and the strictest reading says these
                may need apostille or consular legalization. That's the textbook answer.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Practical reality:
                </Word> Georgia is famous for being one of the easiest countries in the world to marry in — within 24 hours
                of arriving, in some cases. Implementation at individual House of Justice branches is highly flexible, and
                experienced coordinators have working relationships with specific officers who accept affidavit-level
                evidence routinely. There's no certificate-of-no-impediment requirement (unlike most EU countries), no
                waiting period, no medical exam, no residency requirement.
            </Paragraph>
            <Paragraph>
                So if the people walking you through this say your affidavit is enough for the specific branch they're
                submitting to, that's based on knowing what that branch actually accepts. The apostilled decree would be the
                bulletproof version, but it's not the only version that works.
            </Paragraph>
            <Paragraph>
                The real exposure isn't Georgia — it's whether the <Word>
                    <Bold />
                    US
                </Word> (or any future jurisdiction) will recognize the marriage if your prior dissolution isn't on file
                with apostilled evidence. For a US-citizen-to-Russian-citizen marriage registered in Georgia that you might
                later need recognized in the US for immigration, tax, or estate purposes, that's where the apostilled decree
                quietly matters more than for the Georgian ceremony itself.
            </Paragraph>
            <Paragraph>
                Worth doing the apostille in the next month or two regardless — just for the file, not for Wednesday.
            </Paragraph>
        </Message>
    </Chapter>
);
