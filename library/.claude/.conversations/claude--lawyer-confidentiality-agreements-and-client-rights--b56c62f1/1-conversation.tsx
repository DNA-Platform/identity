import { Bold, Chapter, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-01-15T13:34:20.210912Z"
        >
            <Origin>019bc1dd-3b58-7073-aefd-f9e0015f1b34</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                In American law can a lawyer ask for a confidentiality agreement from their client? It seems dangerous
                because it protects the lawyer from the client being able to find new representation if they can’t talk
                about their need for it to another lawyer or to the court.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:34:35.509736Z"
        >
            <Origin>019bc1dd-3b58-7073-aefd-f9e17aeacb55</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're raising a very valid concern. While I'm not a lawyer, I can share some general information about this
                issue.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The short answer
                </Word>: A lawyer generally <Word>
                    <Bold />
                    cannot
                </Word> ethically require a client to sign a confidentiality agreement that would restrict the client's
                ability to:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Seek new legal representation</Line>
                <Line>Report attorney misconduct to bar authorities</Line>
                <Line>Communicate with courts or tribunals</Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Why this is problematic
                </Word>:
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Attorney-client privilege already exists
                    </Word> - Communications between attorney and client are already protected by attorney-client privilege.
                    A separate confidentiality agreement isn't needed for this protection.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Ethical rules prohibit it
                    </Word> - The ABA Model Rules of Professional Conduct (which most states have adopted in some form)
                    generally prohibit lawyers from asking clients to agree to terms that would restrict the client's right
                    to:
                </Line>
                <Paragraph>
                    <List />
                    <Line>File complaints about the lawyer's conduct</Line>
                    <Line>Cooperate with disciplinary authorities</Line>
                    <Line>Seek other legal counsel</Line>
                </Paragraph>
                <Line>
                    <Word>
                        <Bold />
                        Against public policy
                    </Word> - Courts have found such agreements void as against public policy when they impede a client's
                    ability to protect their own interests or report misconduct.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Client's right to discharge counsel
                    </Word> - Clients have a fundamental right to terminate their attorney at any time, and restrictions
                    that make this difficult are generally unenforceable.
                </Line>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    When confidentiality clauses ARE appropriate
                </Word>:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>In settlement agreements (where both parties agree not to disclose settlement terms)</Line>
                <Line>When protecting trade secrets or proprietary business information as part of the legal work</Line>
            </Paragraph>
            <Paragraph>
                If you're being asked to sign such an agreement, this would be a red flag worth discussing with your local
                bar association or seeking a consultation with another attorney about the ethics of the situation.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:35:33.932740Z"
        >
            <Origin>019bc1de-5be7-7667-8509-39d774a4b3ce</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                If you were going to come up with one sentence to expresses the degree to which this is allowed in America,
                what would you say and please use the Web to choose careful languages for this
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:36:10.966243Z"
        >
            <Origin>019bc1de-5be7-7667-8509-39d834187383</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Searched the web for “lawyer confidentiality agreement client ethical rules ABA restrictions”</Action>
            <Action>
                Searched the web for “lawyer client confidentiality agreement restrict report misconduct new representation
                ethical”
            </Action>
            <Action>
                Searched the web for “ABA Model Rule 5.6 restrictions practice settlement confidentiality agreement client”
            </Action>
            <Action>
                Searched the web for “"lawyer ask client sign confidentiality agreement" restrict "new counsel" "bar
                complaint" ethical”
            </Action>
            <Action>
                Searched the web for “client right change attorney fire lawyer report misconduct bar cannot waive”
            </Action>
            <Paragraph>Based on my search, here's a one-sentence summary:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    In American law, a lawyer cannot ethically ask a client to sign a confidentiality agreement restricting the client's ability to report attorney misconduct to the bar, as attorneys can be disciplined for seeking such agreements.
                </Word>
            </Paragraph>
            <Paragraph>The key findings from authoritative sources:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Already protected by law
                    </Word>: Attorney-client communications are already protected by Rule 1.6 (duty of confidentiality) - no
                    additional agreement is needed or appropriate.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Prohibited agreement
                    </Word>: California law explicitly states that "an attorney can be disciplined for seeking an agreement
                    from a client (or other person) that he or she will not be reported to the State Bar for professional
                    misconduct."
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Client rights are fundamental
                    </Word>: Clients retain the absolute right to:
                </Line>
                <Paragraph>
                    <List />
                    <Line>Terminate their attorney at any time</Line>
                    <Line>Report attorney misconduct to bar authorities</Line>
                    <Line>Seek new legal representation</Line>
                    <Line>Communicate with courts</Line>
                </Paragraph>
                <Line>
                    <Word>
                        <Bold />
                        Public policy
                    </Word>: Such restrictions would violate public policy by protecting lawyers from accountability rather
                    than protecting client confidences.
                </Line>
            </Paragraph>
            <Paragraph>
                Your instinct was correct - this would be a major red flag indicating the lawyer may be trying to shield
                themselves from legitimate oversight rather than protecting legitimate confidential information.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:37:29.436460Z"
        >
            <Origin>019bc1e0-1ec4-7087-8dcd-4df69abe1964</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                No, I think you have attorney client privileged backwards unless it’s specifies that the client can talk
                about what they say to the attorney. If that’s wrapped up in an attorney client privilege it covers it but
                saying that the lawyer is not allowed to disclose communication with the client doesn’t in my mind
                necessarily say anything about what the client is allowed to do with such communication.. but if it is
                covered with that concept, then let me know
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:38:03.261188Z"
        >
            <Origin>019bc1e0-1ec4-7087-8dcd-4df7e9b78cbc</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                You're absolutely right - I conflated two different concepts. Let me search for clarification on this
                important distinction.
            </Paragraph>
            <Action>
                Searched the web for “attorney-client privilege client right to disclose communications waive privilege”
            </Action>
            <Paragraph>You're absolutely correct. I was conflating two distinct concepts:</Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    <Word>
                        <Bold />
                        Attorney-client privilege
                    </Word>: This belongs to the CLIENT - "The privilege belongs to the client, meaning they have the
                    authority to waive or invoke it." It protects against COMPELLED disclosure but the client can
                    voluntarily disclose anything they want.
                </Line>
                <Line>
                    <Word>
                        <Bold />
                        Rule 1.6 (attorney's duty of confidentiality)
                    </Word>: This restricts what the LAWYER can disclose, but places no restrictions on the client.
                </Line>
            </Paragraph>
            <Paragraph>
                So you're right - the client "holds the ultimate authority to assert it or waive it" and can freely:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Discuss their case with anyone</Line>
                <Line>Share communications with their attorney</Line>
                <Line>Fire their attorney and tell everything to a new one</Line>
                <Line>Report attorney misconduct to the bar</Line>
                <Line>Voluntarily disclose privileged information</Line>
            </Paragraph>
            <Paragraph>
                The reason a lawyer <Word>
                    <Bold />
                    cannot
                </Word> ethically ask a client to sign a confidentiality agreement restricting their ability to report
                misconduct or seek new counsel isn't because of Rule 1.6 (which only binds the lawyer). It's because:
            </Paragraph>
            <Paragraph>
                <List ordered />
                <Line>
                    It's explicitly prohibited - "an attorney can be disciplined for seeking an agreement from a client (or
                    other person) that he or she will not be reported to the State Bar for professional misconduct"
                </Line>
                <Line>It violates public policy by protecting lawyers from accountability</Line>
                <Line>It impairs the client's fundamental right to change counsel and report misconduct</Line>
            </Paragraph>
            <Paragraph>
                Thanks for the important correction - the attorney's duty of confidentiality runs only one direction
                (restricting the lawyer), while the privilege belongs to the client who controls it.
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:39:45.458483Z"
        >
            <Origin>019bc1e2-3270-7736-80af-7c17c1f249ee</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                You say ethically but ethics are not law so is it codified anywhere that a lawyer cannot ask a client to
                sign a confidentiality agreement so if a client did a court would ignore that if that time it was sued by
                their representatives
            </Paragraph>
        </Message>
        <Message
            at="2026-01-15T13:40:30.256100Z"
        >
            <Origin>019bc1e2-3270-7736-80af-7c18525af6ad</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                Excellent distinction. You're asking whether such agreements are <Word>
                    <Bold />
                    legally unenforceable
                </Word> (void), not just whether they violate ethics rules that could cost a lawyer their license. Let me
                search for that.
            </Paragraph>
            <Action>
                Searched the web for “"confidentiality agreement" lawyer client "void" "unenforceable" "public policy"
                report misconduct court”
            </Action>
            <Action>
                Searched the web for “agreement restrict client report attorney misconduct bar "void" "against public
                policy" unenforceable statute”
            </Action>
            <Action>
                Searched the web for “California Business Professions Code 6090.5 agreement not report misconduct
                unenforceable void”
            </Action>
            <Action>Searched the web for “"6090.5" agreement "void" "unenforceable" court California contract”</Action>
            <Action>
                Searched the web for “contract restrict right sue report attorney "void" "against public policy"
                unenforceable case law”
            </Action>
            <Paragraph>Perfect - now I can give you a much better answer. Yes, there's a critical distinction:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    1. ETHICS (affects the lawyer):
                </Word> California Business &amp; Professions Code § 6090.5 makes it "cause for suspension, disbarment, or
                other discipline" for a lawyer to "solicit, agree, or seek agreement" that "misconduct or the terms of a
                settlement of a claim for misconduct shall not be reported to the State Bar."
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    2. LAW (affects enforceability of the contract itself):
                </Word>
            </Paragraph>
            <Paragraph>
                Even more important - such agreements would likely be <Word>
                    <Bold />
                    void as against public policy
                </Word>, meaning a court would refuse to enforce them regardless of whether they were signed. Here's why:
            </Paragraph>
            <Paragraph>
                California courts have held that provisions in attorney-client agreements that interfere with fundamental
                client rights are "against public policy and void." For example, "provision in contingent fee contract
                providing that the client may not compromise the suit without the consent of his attorney is against public
                policy and void."
            </Paragraph>
            <Paragraph>
                The key principle: "In all cases where contracts are claimed to be void as against public policy, it matters
                not that any particular contract is free from any taint of actual fraud, oppression, or corruption. The law
                looks to the general tendency of such contracts. The vice is in the very nature of the contract."
            </Paragraph>
            <Paragraph>
                Contracts that restrict access to justice, legal remedies, or reporting of professional misconduct are
                generally void as against public policy because they:
            </Paragraph>
            <Paragraph>
                <List />
                <Line>Obstruct the administration of justice</Line>
                <Line>Prevent oversight of the legal profession</Line>
                <Line>Interfere with fundamental rights (to change counsel, to report misconduct, to access courts)</Line>
            </Paragraph>
            <Paragraph>
                So to directly answer your question: <Word>
                    <Bold />
                    A court would almost certainly refuse to enforce such an agreement
                </Word> - not just discipline the lawyer who sought it, but declare the contract itself void and
                unenforceable from the beginning.
            </Paragraph>
        </Message>
    </Chapter>
);
