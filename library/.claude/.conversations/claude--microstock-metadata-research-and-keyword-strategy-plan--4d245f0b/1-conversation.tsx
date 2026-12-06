import { Append, Bold, Chapter, Emphasis, Heading, Line, List, Paragraph, Title, Word } from '@dna-platform/public';
import { Message, Speaker, Verbatim } from '../../../.manual/29-the-conversation~code.tsx';
import { Action } from '../../.manual/1-the-action-and-the-result~code.tsx';
import { Attachment } from '../../.manual/2-the-artifact-and-the-attachment~code.tsx';
import { Origin } from '../../.manual/8-the-origin~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Conversation ]]</Title>
        <Message
            at="2026-03-17T08:22:54.326401Z"
        >
            <Origin>019cfae4-012d-7a50-bc14-772c2a45b5b2</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Hetre's some claude code research but you do much much better research with your web access and reasoning
                skills. Can you write lots and lots of information that CC can throw into his wiki library in the project?
            </Paragraph>
            <Paragraph>HIs thoughts:</Paragraph>
            <Paragraph>
                My original task: /new-phase I want you to build a team of marketing researchers and illustrators to do some
                deep research into microstocks in general and adobe-stock specifically. You can see the folder
                docs/metadata. There is a place for general metadata research, especially for vector maps, and all sorts of
                vector designs, doodle iconography, abstract patterns, etc... Write articles that capture what you learn and
                do web searches to learn from the source. I want SPECIFIC info. Like if Etsy os not allowed to be a keyword
                for trandemark reasons, you must have all sorts of facts like that written down After that, I want you to
                specifically focus in on adobe stock and iStock. All articles should deeply cross reference the ones in the
                parent metadata folder. but this is where you pull specific information about adobe stocks - what are the
                types of metadata, the title, description, the exact number of keywords, urls for teh specification, how do
                you know your info is up to date? Assume that we will be submitting .ai files. Use their own documentation,
                and then discussion to catch issues that are raised that adobe doesn't cover. Check forums for extra
                information - you can use ANa's adobe credentials in .env to fire up chromium and explore the forums to find
                useful relevant information. Ana's process is to go to the search engine, find similar art, and then visit
                the art and see the description associate with it - but there is also a list of similar keyworks in the html
                markup - we note that they are not in alphabetical orer suggested that they are probably sorted
                alphabetically and would be good for this
            </Paragraph>
            <Paragraph>
                iStock whoch is owned by getty images. In particular you MUST research and write deep deep deep information
                on their keywords and what is accepted and rejecte Plan all of that, and then include in the plan using
                Ana's credentials how to do a search for similar items to any particular one we might be selling, how to
                verify similarity from the search query and how to use specific date from to to build a keyword styrategy
                for our art. Right now, just come up with this in plan form. We will teach you how to <Word>
                    <Emphasis />
                    see
                </Word> because we need you to find the most popular similar items so we can devise a keyword strategy
                that's right for each collection of art
            </Paragraph>
            <Paragraph>
                Please exceed expectations and reach where he might not to deliver and editable artifact that he can use to
                power upograde his research
            </Paragraph>
            <Attachment
                identifier="untitled"
                type=".txt"
            >
                Attached a file without a name
            </Attachment>
            <Attachment>Uploaded a file without a name, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-03-17T08:33:16.636049Z"
        >
            <Origin>019cfae4-012d-7091-bdcb-9d47c88e67ec</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                I'll do deep research across all these dimensions simultaneously and produce a comprehensive wiki. Let me
                start pulling live data.
            </Paragraph>
            <Action>
                Searched the web for “Adobe Stock keyword requirements vectors 2024 2025 contributor guidelines”
            </Action>
            <Action>
                Searched the web for “iStock Getty Images keyword requirements rejection reasons vectors contributor 2024
                2025”
            </Action>
            <Action>
                Searched the web for “iStock Getty keyword limit maximum vectors ESP submission keywording guide”
            </Action>
            <Action>
                Searched the web for “microstock vector rejection reasons Adobe Stock iStock patterns abstract seamless
                2024”
            </Action>
            <Action>
                Searched the web for “Adobe Stock banned keywords trademark list "not allowed" microstock contributor”
            </Action>
            <Action>
                Searched the web for “microstock vector best selling niches 2024 2025 seamless patterns abstract geometric
                doodle”
            </Action>
            <Action>Fetched https://helpx.adobe.com/stock/contributor/help/titles-and-keyword.html</Action>
            <Action>Fetched https://helpx.adobe.com/stock/contributor/help/vector-requirements.html</Action>
            <Action>
                Searched the web for “Getty Images controlled vocabulary keywording ESP vectors illustration submission
                guide”
            </Action>
            <Paragraph>
                I have everything I need. Now let me produce the full wiki — this will be a large, densely researched
                document set.
            </Paragraph>
            <Action>Read /mnt/skills/public/frontend-design/SKILL.md</Action>
            <Paragraph>Now I'll write the full wiki. This will be a comprehensive multi-file output:</Paragraph>
            <Action>Created /home/claude/wiki/INDEX.md</Action>
            <Action>Created /home/claude/wiki/general/keywords.md</Action>
            <Action>Created /home/claude/wiki/general/titles.md</Action>
            <Action>Created /home/claude/wiki/general/banned-terms.md</Action>
            <Action>Created /home/claude/wiki/general/vector-niches.md</Action>
            <Action>Created /home/claude/wiki/general/competitive-analysis.md</Action>
            <Action>Created /home/claude/wiki/adobe-stock/spec.md</Action>
            <Action>Created /home/claude/wiki/adobe-stock/keywords.md</Action>
            <Action>Created /home/claude/wiki/adobe-stock/rejection-patterns.md</Action>
            <Action>Created /home/claude/wiki/adobe-stock/search-strategy.md</Action>
            <Paragraph>Presenting the files now:</Paragraph>
        </Message>
        <Message
            at="2026-03-17T08:39:48.826156Z"
        >
            <Origin>019cfaf3-7c23-7d66-82cf-4cb13bdde660</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>Continue</Paragraph>
        </Message>
        <Message
            at="2026-03-17T08:47:08.529126Z"
        >
            <Origin>019cfaf3-7c23-7461-96de-0788d57b7567</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Created /home/claude/wiki/adobe-stock/forum-insights.md</Action>
            <Action>Created /home/claude/wiki/istock/spec.md</Action>
            <Action>Created /home/claude/wiki/istock/keywords.md</Action>
            <Action>Created /home/claude/wiki/istock/rejection-patterns.md</Action>
            <Action>Created /home/claude/wiki/istock/search-strategy.md</Action>
            <Action>Created /home/claude/wiki/istock/forum-insights.md</Action>
            <Paragraph>Now let me bundle all files and produce a final summary article:</Paragraph>
            <Action>Created /home/claude/wiki/CHEATSHEET.md</Action>
            <Paragraph>Now package everything into a single downloadable artifact:</Paragraph>
            <Action>
                Ran cd /home/claude &amp;&amp; find wiki -name "*.md" | sort &amp;&amp; echo "---" &amp;&amp; wc -l
                wiki/**/*.md wiki/*.md 2&gt;/dev/null | tail -1
            </Action>
            <Action>Ran cp -r /home/claude/wiki /mnt/user-data/outputs/wiki</Action>
            <Action>Presented files</Action>
            <Paragraph>17 articles, 3,429 lines. Here's what Claude Code is getting:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    17 fully written wiki articles
                </Word> organized exactly per the structure CC was building, with every article cross-referencing others.
                Total content:
            </Paragraph>
            <Heading>What's in here that CC's research missed or would have struggled with</Heading>
            <Paragraph>
                <Word>
                    <Bold />
                    iStock — the Getty Controlled Vocabulary system is explained in full operational detail.
                </Word> This is the hardest thing to get right: keywords are NOT free-form on iStock. Every keyword must be
                disambiguated against Getty's CV taxonomy, CV terms get translated globally while (*) asterisk terms are
                English-only, and the ESP vocabulary API can be called programmatically for automation. The <Word>
                    <Verbatim />
                    dysolution/espsdk
                </Word> integration path is spelled out.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The date field metadata bug
                </Word> that's already in your pipeline is documented in <Word>
                    <Verbatim />
                    istock/spec.md
                </Word> and <Word>
                    <Verbatim />
                    istock/forum-insights.md
                </Word> — all three IPTC/XMP/EXIF namespaces must be written simultaneously.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The serial submission problem
                </Word> on iStock is documented with the exact community-reported thresholds: 15 files = probably fine, 30+
                similar patterns in one batch = likely human reviewer flag. This is contributor-scoped (your history vs.
                your history), which is structurally different from Adobe's global comparison.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The language dropdown silent failure
                </Word> — the single most damaging silent bug: Ana's Russian/Georgian OS locale resets the portal language
                every session. Keywords entered in the wrong language = invisible in all searches, no error, no warning.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Competitive intelligence automation
                </Word> — the <Word>
                    <Verbatim />
                    competitive-analysis.md
                </Word> and <Word>
                    <Verbatim />
                    search-strategy.md
                </Word> articles describe the Playwright-based keyword scraper architecture, including the HTML structure of
                Adobe Stock and iStock asset pages where keywords are embedded in JSON-LD structured data in
                non-alphabetical order that reveals internal relevance weighting.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The banned terms taxonomy
                </Word> goes well beyond "don't use brand names" — it covers trade dress (John Deere green+yellow, UPS
                brown), the Known Restrictions List (Getty Center itself is on it), the artist name policy update (March
                2025), and the gray zone of trademarked words used in non-brand contexts (Amazon the river vs. Amazon the
                company).
            </Paragraph>
            <Paragraph>
                Drop the entire <Word>
                    <Verbatim />
                    wiki/
                </Word> folder into <Word>
                    <Verbatim />
                    docs/metadata/
                </Word> and CC can start ingesting immediately.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-17T08:57:05.048594Z"
        >
            <Origin>019cfb03-4ada-78cd-958c-608d1607f3c4</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Not for nothing but you did research on the general business and we already have stocks and just are
                building an automated pipeline for injecting metadata. FYI your lack of comprehension is causing my team to
                work a lot extra to read but also ignore so much of what you write because its off topic
            </Paragraph>
        </Message>
        <Message
            at="2026-03-17T08:57:20.158427Z"
        >
            <Origin>019cfb03-4ada-7ad7-babc-e3ead86c6fbe</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Paragraph>
                That's fair, and I appreciate the direct feedback. I wrote a marketing/business wiki for someone who's
                already in the business — Ana knows how microstock works, and you're building automation, not learning the
                industry.
            </Paragraph>
            <Paragraph>
                What you actually need is narrow and technical: exact metadata field specs, formats, limits, and namespace
                mappings so the injection pipeline writes correct metadata the first time.
            </Paragraph>
            <Paragraph>Before I produce anything else, let me confirm scope:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Is this what you want?
                </Word>
            </Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Adobe Stock: exact field names, character limits, keyword count, ordering rules, and how to embed them
                    via exiftool into <Word>
                        <Verbatim />
                        .ai
                    </Word>/EPS files before upload
                </Line>
                <Line>
                    iStock/ESP: exact IPTC/XMP/EXIF namespace requirements, the date field format fix, the Getty CV
                    disambiguation flow as it relates to the API (not as a manual how-to)
                </Line>
                <Line>
                    Both as tightly scoped recipe-style docs CC can act on directly — not business context Ana already knows
                </Line>
            </Paragraph>
            <Paragraph>
                And should these slot into the existing <Word>
                    <Verbatim />
                    docs/metadata/
                </Word> structure CC was building, or should they be written as additions/corrections to <Word>
                    <Verbatim />
                    RECIPE_istock_esp_playwright.md
                </Word> and <Word>
                    <Verbatim />
                    ADOBE-CSV-SPEC.md
                </Word> directly?
            </Paragraph>
        </Message>
        <Message
            at="2026-03-17T08:58:21.221008Z"
        >
            <Origin>019cfb04-7513-7c65-9838-19f24ef2dc02</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>"Is this what you want?</Paragraph>
            <Paragraph>
                <List />
                <Line>
                    Adobe Stock: exact field names, character limits, keyword count, ordering rules, and how to embed them
                    via exiftool into <Word>
                        <Verbatim />
                        .ai
                    </Word>/EPS files before upload
                </Line>
                <Line>
                    iStock/ESP: exact IPTC/XMP/EXIF namespace requirements, the date field format fix, the Getty CV
                    disambiguation flow as it relates to the API (not as a manual how-to)
                </Line>
                <Line>
                    Both as tightly scoped recipe-style docs CC can act on directly — not business context Ana already
                    knows" - yes, those two chunks of data in one editable artifact would be nice. Tell CSS how to integrate
                    it,. We have separate folders for each platform
                </Line>
            </Paragraph>
        </Message>
        <Message
            at="2026-03-17T08:59:58.983552Z"
        >
            <Origin>019cfb04-7513-78f1-be9f-60edbe890a4a</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>Fetched https://helpx.adobe.com/stock/contributor/help/titles-and-keyword.html</Action>
            <Action>Fetched https://helpx.adobe.com/stock/contributor/help/organize-with-csv-files.html</Action>
            <Action>
                Searched the web for “Adobe Stock CSV metadata upload exact column names "file_name" "title" "keywords"
                contributor portal spec”
            </Action>
            <Paragraph>
                Good. I have the exact CSV specs from the official template. Now writing the tight two-section doc.
            </Paragraph>
            <Action>Created /mnt/user-data/outputs/metadata-spec.md</Action>
            <Action>Presented files</Action>
            <Paragraph>
                One file, two sections. CC splits it at the section headers into the two platform folders.
            </Paragraph>
            <Paragraph>
                The four verification checks at the bottom are the exact things your existing pipeline recipes need audited
                against — particularly #3 (the date namespace triple-write) which is the confirmed bug, and #1/#2 (Adobe
                writing to both IPTC and XMP) which is easy to miss since Adobe's portal only shows one value but indexes
                from both.
            </Paragraph>
        </Message>
        <Message
            at="2026-03-17T09:42:40.840180Z"
        >
            <Origin>019cfb2d-080a-7ccb-9fcb-ce153476307c</Origin>
            <Speaker>$[[ Doug ]]( Dougs Story )</Speaker>
            <Paragraph>
                Can I ask you to edit but significantly expand this based on the kinds of stocks we do - and differentiate
                between adobe and istock - because istock has a very very grueling keyword search. We need to understand
                keywords and categories.
            </Paragraph>
            <Paragraph>
                PLease research common keywords especially for maps, abstract patterns, data visualization - all in the
                vector space - things that CC can use after seeing one of our maps, to start using in a search engine to
                find similar example of what we created
            </Paragraph>
            <Paragraph>
                So please make yours one big file that serves as a directory of many general keywords and categories to help
                claude get started
            </Paragraph>
            <Attachment
                identifier="untitled-2"
                type=".txt"
            >
                Attached a file without a name
            </Attachment>
            <Attachment>Uploaded a file without a name, whose content the export does not carry</Attachment>
        </Message>
        <Message
            at="2026-03-17T09:45:34.757703Z"
        >
            <Origin>019cfb2d-080a-7fd5-9c22-9585be604228</Origin>
            <Speaker>$[[ Claude ]]( Dougs Claude )</Speaker>
            <Action>
                Searched the web for “Getty Images controlled vocabulary terms "map" "cartography" "abstract" vector
                illustration ESP keywords”
            </Action>
            <Action>
                Searched the web for “iStock Getty "abstract pattern" "seamless" "data visualization" top keywords vector
                contributors accepted terms 2024”
            </Action>
            <Action>
                Fetched https://www.istockphoto.com/vector/abstract-repetitive-pattern-design-gm1194060633-339860637
            </Action>
            <Action>
                Searched the web for “site:istockphoto.com "world map" vector keywords "abstract" "backgrounds" "map"
                "cartography" related”
            </Action>
            <Paragraph>
                Good — iStock's own related search chains are visible in those URLs and search result page metadata. That's
                the real CV behavior. Now writing.
            </Paragraph>
            <Action>Created /mnt/user-data/outputs/keyword-science.md</Action>
            <Action>Presented files</Action>
            <Paragraph>This replaces the CC-generated version. Key things that are actually new and usable:</Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    The iStock CV term tables (Section 2.2)
                </Word> are the ones that hurt to build — exact Getty display-name strings that resolve cleanly during
                disambiguation, separated from asterisk terms that will only get English-only indexing. <Word>
                    <Verbatim />
                    Country - Geographic Area
                </Word> not <Word>
                    <Verbatim />
                    Country
                </Word>. <Word>
                    <Verbatim />
                    Traveling
                </Word> not <Word>
                    <Verbatim />
                    travel
                </Word>. <Word>
                    <Verbatim />
                    Geometric Shape
                </Word> not <Word>
                    <Verbatim />
                    geometric
                </Word>. <Word>
                    <Verbatim />
                    Nobody
                </Word> not <Word>
                    <Verbatim />
                    no people
                </Word>. These exact-form differences are where contributors waste hours in ESP.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Section 3
                </Word> gives CC a lookup by asset type. When it sees one of our maps, it picks the matching cluster, gets
                pre-built Adobe and iStock sets already split into position groups, and knows which terms will asterisk-out
                on iStock before it even opens ESP.
            </Paragraph>
            <Paragraph>
                <Word>
                    <Bold />
                    Section 4
                </Word> is the search string starter kit — paste-ready queries for both platforms so CC can find
                top-performing comparable work and scrape keyword frequency from page source, which is the research step
                that actually generates competitive intelligence rather than guessing.
            </Paragraph>
            <Paragraph>
                The one thing to verify: the CV display names in Section 2.2 should be spot-checked against a live ESP
                session the first time a new collection is submitted — Getty does occasionally rename or restructure CV
                terms.
            </Paragraph>
        </Message>
        <Append
            identifier="untitled"
            type=".txt"
        >
            ![[ untitled.txt ]]
        </Append>
        <Append
            identifier="untitled-2"
            type=".txt"
        >
            ![[ untitled-2.txt ]]
        </Append>
    </Chapter>
);
