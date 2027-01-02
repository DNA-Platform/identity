# Sprint 138: The Developer Experience

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)
- **opened:** 1 January 2027, after [the retro of Sprint 137](142-sprint-137--the-presentation.md#retro-discussion). The title is a proxy.
- **status:** closed on 2 January 2027. [What goes to the next sprint](#next) is one list.

---

## <a id="charge"></a>The request

> *"so in this sprint, I want us to do some small fixes like teh hash. And as we do, I want us to review out development process and look for inefficienciws. Why do I have the feeling that everything takes forever?"*

> *"Here's a fix. The hover that shows a single sentence seems like it takes far more than two seconds. So investigate and fix that. If it is set to two there is some other delay. Fixing the hashes. You don't have anything in the illustrator as slides in the design. WHy not? They should be there, along with the interactives. We lost "this" as a section, it's in its own section. Move it into the Sections navigator but keep it the same. And as you go, feel where there is friction. Why is it taking you as long as it is to do the work?"*

## <a id="end"></a>The end of the sprint

Doug sees the four fixes on the live page, and the team has removed at least one cause of friction and measured the difference. Then the sprint closes. New work opens a new sprint.

## <a id="fixes"></a>The fixes

| | Fix | What is seen when it holds | State |
| --- | --- | --- | --- |
| R1 | The hash | The address is `#books` on every slide, and a refresh opens the first slide. | Finished at 19:10. On the live page, seen at 19:01 and 19:11. |
| R2 | The pause | A sentence is highlighted two seconds after the pointer reaches it, also when the hand moves a little. | On the live page since 19:11. Before: 2,001 ms with the pointer still, and 4,922 and 4,860 ms with moves of 2 and 20 px for three seconds, because each move started the two seconds again. After: 1,993, 1,994 and 1,998 ms. |
| R3 | `this` | It is the last entry of Sections, with the same font and the same arrow, and no line of its own. | On the live page since 19:11. |
| R4 | The Illustrator's designs as slides | The slides Desktop, Tablet and Phone show the real design page on that device, as the Illustrator does, and a new slide of Design shows the interactives. The Illustrator has everything that it has today. | On the live page: the three devices since 19:23, and Interactives, as the second slide, since 19:26. |

## <a id="plan"></a>The plan

### Decisions

- **D1. The real page replaces the wireframe on three slides.** Doug: *"They should be there, along with the interactives."* The other slides of Design explain the layout with wireframes, so these three can show the result. The team recommended this and Doug answered *"keep executing"*, without a word on this point, so it is a decision of the team until he has seen it. The plan of the regions keeps its three devices, and one element on each slide restores the wireframe. *Chosen over* adding three slides, which makes the row of marks longer, and it covers buttons already.
- **D2. A slide loads its page when it is opened for the first time.** All slides are in one place and the hidden ones count as visible to the browser, so without this rule the chapter would load four more pages at once. *Chosen over* a photograph of each device, which would be out of date after the next change of the design.
- **D3. One way to draw a device.** The Viewer of the Illustrator has the frame of the device today. The figure in the slide uses the same one.
- **D4. The copy for tests comes before speed.** One test file at a time in each session, until two at once has been shown to be reliable on this computer.

### Units

| | What is built | Where | After | What Doug sees |
| --- | --- | --- | --- | --- |
| U1 | The pause counts from the arrival at a sentence, and not while the button of the mouse is down | On Books, and the check in On Interactions | | The highlight after two seconds, and no grey words during a slow drag |
| U2 | `this` without a line above it | On Content Catalogues, and the check in On Section Catalogues | | The last entry of Sections |
| U3 | Tests on a copy of the library | The scripts of the binder | | Fixes that do not wait for tests |
| U4 | A figure that shows a design of the chapter on a device. It is drawn when its slide opens, from the address of the file, in the frame that the Viewer draws | On Designs, code and theme | | |
| U5 | The slides Desktop, Tablet and Phone with that figure, and the slide of the interactives with its heading, caption and words by Cathy and Claude | Books | U4 | The four slides |
| U6 | One round of all tests, one bind, and the close of the sprint | | U1 to U5 | The built site |

### What is tested

- **U1.** Still, and with small moves: the other sentences dim two seconds after the arrival. Leaving: the dimming goes at once. Dragging for more than two seconds: nothing dims.
- **U4 and U5.** Opening Books loads no page for a slide that is not open. Opening Desktop loads one page, and returning to it loads nothing. The frame of each slide keeps the height of the others. The Illustrator shows desktop, tablet, phone and then the other designs, as today. The address stays `#books`.
- **U3.** A save in the library in the middle of a run changes no result.

### Risks

- **The Illustrator loses its designs.** A file that a figure shows is taken out of the files of the Illustrator today. The check of the Illustrator's column covers this, and U4 is not finished before it passes.
- **Memory.** Each page on a slide is a whole page in the browser, and the computer had between 1.3 and 3.5 GB free tonight. U4 measures the memory and the time of a turn with and without the figure.
- **The row of marks has one more mark.** Its overlap with the buttons is measured again in U5.

## <a id="checked"></a>What was checked

The 26 checks of Books, the 26 views, the type check, and the tests of On Margins, Interactions, Books, Designs, Content Catalogues, Editors, Interactives and Presentations pass. The checks of Books passed in parts and not in one run: 24 in one run on a copy, and the other two, with one that was repaired, on the live page. On Designs and On Presentations ran again after the last change. Thirteen views were approved after the team looked at each photograph.

U6 had one fresh bind and a comparison of the speed of two builds. Both were taken out of the sprint, because they are needed for publishing and Doug had not asked for them.

**Two faults of the new slides were found after the first version was live.** A folded slide showed an empty band, which the check of the fold found. With every figure folded, a second fold button was below the band. The comparison of the views passed this one, because it compares only the look where the words of a page have changed, and the team found it by looking at the photograph.

**Left to do:** On Designs in the Reference Manual does not describe Preview, the figure that shows a design on a slide. Cathy and Claude write that paragraph. Doug has been asked whether the content page also gets a slide. The team recommends that it does not, because Designs describes that page as abandoned.

## <a id="friction"></a>The friction, as it was felt

Each entry has what the team waited for and for how long.

1. **The hash, 17:55 to 19:01.** The first version that kept `#books` was saved at 18:15. Doug was not invited to look until the whole repair was finished. Two reversals of the rule for the back arrow came first, because the team had not read its own record.
2. **One live page for two sessions, 19:02 to 19:11.** A save while the other session runs its tests spoils them. The pause and `this` took three minutes to prepare and then waited eight. Books Design measured the same in the repair of the hash: 29 of its last 33 minutes were spent waiting for browser tests. Since 19:20 the tests run on a copy, `scripts/sandbox.mjs`: the copy and its server are ready in about two seconds, a run takes 58.9 and 68.2 seconds against 69 on the live page, and three saves in the middle of a run changed 0 of 25 checks on the copy and 1 of 25 on the live page.
3. **A measurement of the wrong thing, 19:00.** The first script for the pause watched the color of the text and not the highlight. It had to be written again. The cause was visible in nine lines of the code.
4. **A test that protected a fault, again.** One check had the words "a move of the pointer starts the two seconds again". It is replaced with the rule.
   And a test that found one: the first fix of the pause made words grey during a slow drag, and the comparison of a highlight with its selection missed by 168 pixels. The miss looked like chance. The photograph showed the cause.
5. **A test that depends on what else is running.** "Pointing at the bookmark lights Bookmark in the drawings" misses when a second browser is open.
6. **A check that could only be repeated whole.** The checks of Books take about ten minutes. Since 19:47 the file takes words and runs only the checks that they name: three checks took under a minute.
7. **A helper that a reload removes.** Since the repair of the hash, a test that goes to the address where it already is reloads the page, and the helpers of the checks of Books were gone after it. Two runs of ten and eight minutes were needed to see all of it. The helpers are now set on every load.
8. **Rules that existed and were not read.** [Working Fast and Proving a Change](../developing-inexplicable-phenomena/05-working-fast-and-proving-a-change.md) has had these rules since December 2026: build only what he named, show the first version that works, and match the check to the size of the change. The team broke all three in this sprint and then offered them to Doug as new.
9. **The memory of the computer.** Of 15.5 GB, 1.3 GB was free at 19:12 with two test files running, and 3.5 GB at 19:13 after they ended. This limits how many browsers can run at once.

## <a id="wait"></a>The wait, from the message to the page

Doug asked on 1 January how the team measures fast development. The measure is the time from his message to the change working on the live page. Time in tools is not the measure.

| Change | Asked | Working | Wait |
| --- | --- | --- | --- |
| The hash | 17:55 | 19:10 | 75 min |
| The hover | 18:59 | 19:17 | 18 min |
| `this` in Sections | 18:59 | 19:14 | 15 min |
| The slides of the three devices | 18:59 | 19:23 | 24 min |
| The slide of the interactives | 18:59 | 19:26 | 27 min |

The hover was about ten lines and `this` was one line of styling. He asked for four small fixes. The plan with units, the sandbox, the rounds of naming and the repeated rounds of tests were added by the team.

## <a id="causes"></a>The causes, measured on 1 January from 21:14 to 21:25

Doug did not accept the team's explanation of the slowness, which was the work that the team had added: *"I don't agree with your synopsis of slowness. What is it like developing this instead of react? Are you missing hot reload or something? Are test runs not optimized and taking too long? Is the wrong framework used?"* These are measurements on copies of the library. Nothing in `library/` was changed.

**1. A save replaces the whole book.** The binder calls each chapter as a function inside one value, so React has no component to keep, and the live page builds the book again. `application/main.tsx` has had a note on this since September, and [Sprint 77](83-sprint-77--the-binder-rebuilt.md) records it as Doug's decision. No record of an answer was found.

| A save of | Seen on the page after | The open slide |
| --- | --- | --- |
| a sentence of Books | 1,024, 1,018 and 1,034 ms | lost, the first slide is open |
| a rule of a theme | 2,117, 2,809 and 2,133 ms | lost |
| code of the Reference Manual | 1,293, 1,382 and 1,262 ms | lost |
| the text of an abstraction | 988, 985 and 993 ms | lost |
| a plain React page of 2,000 paragraphs | 59, 60, 63 and 63 ms | its state is kept |

The plain page is one component and much simpler than a book, so the last row shows what hot reload does and is not a target.

**2. The tests are the 30 minutes of a bind.** The bind of 17:32 took 1,821.7 s: 4.3 s to specify, 3.8 s to bundle, 8.0 s to render, and 1,805.3 s in the tests, which run one file at a time.

Four files of browser tests, 52 checks, in turn: 171.2 s. Of the 169.4 s inside the files, 80.7 s were fixed waits and 41.0 s were loading pages. All four at once: 64.5 s, the same 52 passed, and 0.47 GB of memory was free at the lowest point. That is too little for four at once on this computer.

**3. A new browser for each look.** In the log of this session since 29 December, the team ran 731 scripts of its own for 393 minutes, with a median of 14.8 s. Saving files took 4 minutes in 832 calls. The browser that the workbench keeps open was used in 25 calls.

**The files under `this`.** Books inserts `regions.json`, `abstraction.txt`, `model.json` and `design.ts`, and has since 20 December. They have no link because the binder gives an address only to HTML, pictures and PDF. The wireframes draw the first, the abstractions draw the second and the code abstractions read the third. Only the capture script reads `design.ts`, so Books inserts it for no reason except the rule against unused files. The five chapters of the design book have five identical copies of `model.json`, about 1.1 MB of the 1.25 MB script of that book.

The rule against unused files works. On a copy, a file beside Books that Books does not insert stopped the live page and named the file. A loose file in the folder of the book stopped a bind, and the live page served the library with it.

## <a id="in-use"></a>The speed fixes in use

Developer productivity is the goal of this sprint. At 21:51 on 1 January the team had written three speed fixes, used none of them, and gone on to other work. Doug: *"You don't even seem to remember that this whole sprint is about devloper productivity"* and *"If that isn;t in mind for you you aren't in sync with the sprint"*. The Appendix waited from then until the fixes were in use.

| Fix | Before | After | State |
| --- | --- | --- | --- |
| A bind runs no tests | 1,821.7 s at 17:32 | 34 s at 21:52, with all seven books rebuilt | In use. Doug: *"I don't believe tests need to necessarily be run on bind."* |
| One browser stays open for every look | about 10 s to start a browser and open Books | 0.47, 0.46 and 0.47 s | In use since 21:52. The browser had gone, and the workbench now starts another when that happens. |
| A test waits only while the page has something scheduled | 410 s for the 26 promises of Books, with 198 s of fixed waits | 387 s, the same 26 passed | The first version hardly helped. The live server sends a signal every 30 seconds, and the wait counted that timer as work that never ends. Corrected at 22:06, not measured again yet. |
| A commit binds first and refuses when the bind fails | the commit tool checked the books and not the bind | a failing bind stopped it with nothing committed or pushed | In use. Tried at 22:05 in a throwaway project. Doug: *"We can't have a commit that refuses if the bind fails?"* |
| A save keeps the open slide | the first slide opens after every save | the slide stayed open through two saves | In use [in edit mode](#edit-mode) only, as Doug wants it. |

**The bind.** `npm run bind` runs every task except the tests. Its last line names the books whose tests have not passed since they changed, and the manifest has the same names under `untested`. The two workflows that deploy and release refuse a site with an untested book. `npm run bind -- tested` runs the tests too. The type check passed, and so did the 4 regression tests of the bind. The workflows run only after a push, so they have not run yet.

**The full bind.** It runs before the sprint ends, and at intervals in a long sprint: [the order of work](../writing-a-book/07-the-development-policies.md#order).

**The live page on another port.** At 21:52 the workbench was restarted while the old server still had port 5173, so the new one opened on 5175 and Doug's page lost its server until 22:03. The workbench now answers a close only after its server has stopped.

## <a id="edit-mode"></a>Edit mode

Doug, 2 January 2027: *"Well I am not sure it should save state through a save. But maybe it can when in edit mode?"*

**The page keeps its state only in edit mode, through a save and through a refresh.** Outside edit mode a chapter opens at its beginning after both.

It was built for every save, tried on the live page and taken out the same night. What the trial showed:

- The open slide is one value, `whereabouts.spot`. Its module survives a save, and the book that is made again clears it when its bookmark is set.
- One condition in `$bookmark` of the manual's `$Book` keeps it: the book has no bookmark yet, and the chapter that opens holds the spot. After two saves the slide and the scroll position were the same, and the page was not reloaded.
- `whereabouts` is an atom whose persistence is switched off. With `[persist]` on, chemistry keeps it through a refresh too. That was read and not tried.
- `editing`, `$Editor` and `EditorMode` already have another meaning in the manual: the view with three regions. Edit mode needs a name that is not one of these.

**What is built, in its smallest form (2 January, 00:40).** An address with `?edit` turns edit mode on for one tab of the browser, and `?edit=off` turns it off. The links of the library do not have `edit` in them, so the tab keeps the mode and not the address. The class is `Manuscript`, in On Journeys of the Reference Manual. It stores the open place in the session storage of the tab, which a refresh keeps and another tab does not see. Draft was the first name, and a Listing already has drafts. Driven in the open browser: the slide stayed through a save and a refresh, and after `?edit=off` the chapter opened at its first slide again. There is no new button.

**What the next sprint adds to it:** tools with which Doug edits the content in the page and annotates it with prompts, and more state in the `Manuscript`.

**The page as a surface for writing.** Doug, 2 January 2027: *"We are about to start doing interactive writing where the page will become a writing surface. Mostly it can work with the annotations, but you will be live editing the page. Maybe there can be a way where you make changes without refresh where possible, and then give me an update button. We'll come up with a protocol for this soon"*. Nothing of it is built before that protocol. What we know today: an edit of Books is on the page after about 0.9 s, because the browser makes the whole book again, and the slide that was open stays. A change of words alone could go into its paragraph. A change of code needs the book made again, and that is the case for the button.

**The debug browser, driven by a session.** Doug, 2 January 2027: *"Doesn't that help you with our debug browser? And if it doesn't should it or could it?"* Since 01:11 a session that starts in this project has the tools of the server `debug-browser`: chrome-devtools-mcp 1.17.0, attached to the Chrome on port 9333, with [everything that it sends switched off](#what-it-sent). It was tried on that browser: it listed the four open tabs and read Books, about 5 ms for a call after the first connection. Two of its tools read and answer the comments that a person writes on the page in the developer tools of Chrome 159 or later. The debug browser is Chrome 159. That is half of annotating with prompts without building it, so the next sprint tries it first. The comments were read about and not tried.

<a id="what-it-sent"></a>**What the Chrome plugin sent, and how it was switched off.** Doug, 2 January 2027: *"can you turn off what it sends to google in general? I did not want that and it appears when you installed it it was opt in. Please feel free to limit it in any way I would find invasive. You installed it. I always turn infomraion sending off."*

The plugin reports its use to Google unless a switch says otherwise, and nobody had looked for that before the install. It was installed on 1 January at 23:42. Four open sessions ran it until it was stopped on 2 January at 04:56. Their reports contain the version, the system, the switches and the names of the tools used. No session had used a tool, so no page address was in them. That was read in the code of the plugin, and the reports themselves were not seen.

- The plugin is uninstalled, and its four running copies were stopped. The helper that sends the reports was stopped first, because it sends a last one at the end.
- In its place every project has the server `debug-browser`, version 1.17.0, installed on the computer, so that a start asks npm for nothing. The reports, the lookup of page addresses and the check for a new version are off, each in the command and in the settings.
- In this project it drives the Chrome on port 9333. In any other project it opens a separate Chrome with an empty profile, in which the addresses of Google are blocked, except its fonts.

**It was checked by watching the connections**, through a start, a page and a speed trace, on the local site and on the live site. The server connected to no other computer. Its Chrome tried four addresses of Google and was refused, and connected only to the site and to Google's fonts. With the switches of the plugin alone, the server still asked npm, and Chrome still asked Google for five things.

<a id="typefaces"></a>**The typefaces are in the site.** Every page of the library loaded JetBrains Mono from Google, and every figure loaded it from jsDelivr, so both saw each reader. Doug allowed the move on 2 January 2027 (*"Yes you can"*). No page asks another server for anything now, and a promise in the browser tests of On Books covers all seven books and their sketches.

- Four files are beside On Themes in the Reference Manual: `latin`, `regular`, `bold` and `italic`, 314 kB together. `latin` is the file that Google sent to Chrome. The other three are the files from jsDelivr, which also have the characters that draw boxes.
- `.pubconfig` names the stylesheet `.binding/typefaces/typefaces.css`, which gives each file its name and weight. The licence of the typeface is beside it.
- The binder serves a `.woff2` at its address, as it serves a picture. That is one line in `filenames.ts`, in both copies, and the sketches need it, because a sketch can name only a fixed address.
- The seven books have no Greek, Cyrillic or Vietnamese letter in this typeface, so the files of Google for those were left out. Code with such a letter shows it in the computer's own typeface until its file is added.
- Ten places, five pages and the five sketches, were compared with the live site, which still had the old typefaces. Nine were the same to the pixel.

**The tenth was a fault that was live.** The sketch `content.html` had been captured from the workbench with its address, so its three frames asked for a page on the reader's own computer and stayed empty. The address is taken out, and the frames show the design again.

**The installs, audited.** The language server of TypeScript is removed: it cannot start, because the packages of TypeScript 6 and 7 no longer have the program that it runs, and no session had asked it anything. TypeScript 7 has a language server of its own (`tsc --lsp --stdio`), and it reported a type error in a file of the manual after 1.9 s. The global TypeScript 7 stays, because two sessions use it.

## <a id="one-delay"></a>The highlight of a sentence, a second time

Doug, at about 22:04: *"I'm still getting a three second on hover delay for showing one sentence. I think you have multiple delays. ANd this is a great example of a thing you aren't even testing the solution"*. He was right on both points. The test placed the pointer straight on a sentence and read the state of the code. A hand crosses other sentences on its way, and each one started the two seconds again.

There is one delay now, from the moment the pointer enters the paragraph. After it, the sentence under the pointer stands out at once. These times are read from photographs of the live page, from the moment the pointer reaches the paragraph:

| The pointer | The sentence is seen after |
| --- | --- |
| placed on the sentence, still | 2,071 ms |
| a hand that comes from below, then still | 2,079 ms |
| the same, then following the line | 2,058 ms |
| a hand that moves through three sentences for a second, then rests | 2,086 ms |

The test of this promise now moves the pointer as a hand does and compares photographs.

The delay, the sentence and the rule are in the class `Focus` of On Interactions, and `$Book` only tells it what is under the pointer. Its unit test takes 1.5 seconds with no browser and passes, 5 of 5. The browser test passes, 31 of 31.

## <a id="diagnosis"></a>One stretch of work taken apart

Doug: *"See how you aren't actually diagnosing performance problems?"*, *"What is taking so long?"*, *"Is the code a mess?"* These are the 30.7 minutes from 21:42 to 22:13 on 1 January, read from the log of the session. The two parts of the time between commands are estimates.

| Where it went | Time |
| --- | --- |
| The team reading, thinking and writing between commands | about 14 min |
| The team waiting for one run of tests to end | about 6 min |
| Scripts of the team that start a browser | 7.6 min |
| Other commands, tests, the workbench, files, binds and the type check | the rest |

There were 100 steps. The binds and the tests, which the earlier explanations named, were a small part of this stretch.

**The code.** The Reference Manual has 156 classes in 31 files, and half of them have 13 lines or fewer. `$Book` has 773 lines and 90 members. The address of a chapter, folding, tracing, selection, the keyboard and the pointer are all in it, so a small change to reading means reading all of it.

**What follows from it:**

1. **The index.** Doug: *"Do you need to store codebase indexes that explain where code is organized? ... Reading the reference manual's table of contents, perhaps it can have parenthetical parts, should give all of this"*. In the contents of every book that has files or classes, a paragraph of the type `Index` follows the entry of the chapter, with a link for each file beside the chapter and for each class that it defines. `$Book` has `index`, read from those links. The new chapter On Indexes of the manual has the type and the lookup, a program that parses the contents of all the books and prints the files, the members, the code, the documentation or the uses of a name. It answers in 0.17 to 0.42 seconds (17 lookups, 1 January 2027, 22:31). Unit tests compare the contents of all seven books with their folders, 33 of 33. The index found two classes named `Navigation`, and the one in On Content Catalogues is now `Arrangement`. How to use it, and what is not done, is in [The Index of the Code](../inexplicable-phenomena/21-the-index-of-the-code.md).
2. **The open browser.** Doug: *"Why aren't you constantly reusing the debug browser"*, *"No relaunch"*. The workbench writes the address of its browser into its note, and a script connects to it. A check reached the open page in 42 ms. The tests still start a browser of their own.
3. **`$Book` in smaller classes**, each with a unit test, as `Focus` is now. Not started.

**The package and the bind, read whole.** Doug, 1 January 2027, 22:35: *"on .public and its core library and the bind, and read as the right teammates, so you can understand. As you learn keep track in well organzied chapters of Inexplicable Phenomena"*. Cathy read the package, David read the binder, and the notes are three chapters: [The Classes of the Package](../inexplicable-phenomena/22-the-classes-of-the-package.md), [The Tasks of a Bind](../inexplicable-phenomena/23-the-tasks-of-a-bind.md) and [The Table of Contents as Data](../inexplicable-phenomena/24-the-table-of-contents-as-data.md). What the reading found, measured between 22:40 and 22:48:

- **A bind with one changed book takes 12.9 s**, and `configure inventory catalogue` checks the whole library in 2 s.
- **A chapter opens slowly for a reader.** On the built site, 163 to 312 ms for Designs and 480 to 538 ms back to Books. The annotations, which every draw defines again, are 4 to 5 percent of it. Repaired on 2 January: [the six items](#six-items).
- **React reports a fault when Designs opens:** a component is updated while another is drawn. Repaired on 2 January.
- **The arrows of the Reference Manual do not follow its contents.** From On Interactions, ▷ led to On Summaries, and the next chapter in the contents is On Margins. Repaired on 1 January, and checked in 98 chapters of the seven books.
- **The question about the binder is smaller.** It can compare the files in an index with the folder. The names of classes do not need the binder, because a mention already gives a place its own address.

## <a id="six-items"></a>The six items that close the sprint

Doug, 2 January 2027: *"We can't optimize forever"* and *"these 6 things shouldn't take forever"*. Each was cut to its smallest form.

| | Item | Result |
| --- | --- | --- |
| 1 | The browser tests | 232 of 235 in the first run. Three checks looked at an illustration that is now kept and hidden, and one test stopped at a slide with no wireframe. All four are repaired. 18 of the 26 approved views differed after the packages were updated. In the older Chrome, 13 of them still differed, all in one thing: the row `this`, which is gone on purpose. The rest of the differences came from the newer Chrome of puppeteer 26, which computes the hue of pale greys and the edge of ◁ a shade differently. The 18 views were looked at and approved again. |
| 2 | TypeScript and the packages | TypeScript 7.1.2 checks the types in under a second, and 6.0.3 stays for the programs that call the compiler. React 19.3.1, vitest 5, happy-dom 21, puppeteer 26, ts-morph 29 and katex 0.19 are in. No test needed a change: 966 of $Chemistry, 382 of the package, 226 of the binder and 205 of the manual. |
| 3 | The time of a save | An edit of Books was seen after 918 and 929 ms. The server needs less than 100 ms of that, and the browser makes the whole book again in the rest. It is left for the sprint that splits `$Book`. |
| 4 | Edit mode | [Built in its smallest form](#edit-mode). |
| 5 | The binder's check of an index | Built by the session Books Design. A file beside a chapter that the contents do not list is refused, and the library switches the check on with `"catalogue": { "index": true }`. |
| 6 | The Appendix | The files of Books are in the new chapter Files of the Appendix. One `model.json` replaces five identical copies. A figure looks for its file in its chapter and then in the Appendix, and the package did not change for it. The row `this` is gone. |

**Not in, for Doug to decide:** vite 8 with its React plugin 6, because it replaces the bundler under the binder and the plugin no longer runs Babel, and rollup 5, because the plugin that writes the type files accepts only rollup 3 and 4.

**Seen and left:** `extends $Paragraph today` in the second figure of Designs runs 82 px past its right edge, as it did before. Node prints a warning in a bind, because the package file of $Chemistry does not say that its code is a module.

## <a id="long-bind"></a>The long bind, and what it found

The long bind of 2 January 2027, 00:58, ended after 1,394 s with five promises of the Reference Manual missed. The notification of the background task said exit code 0, because the last command of that line was not the bind. The result of a bind is its last lines, not that code.

| Promise | Cause | Repair |
| --- | --- | --- |
| Every printed book keeps its styles when the app takes the page over | A fault of the site. The bind had drawn two books alone, and their styles had other names than in the browser: [B42](../the-catalogue-and-the-specification/08-the-binders-condition.md#b42) | Each of the eight styles of the manual has a name of its own, and a unit test refuses one without. Proved by a bind that drew the design book alone |
| A highlight of two lines is left in the exact form of the selection, at 1.25 | Chrome 160 rounds the top and the bottom of a selected line each on its own. Chrome 146 gave every line the same height | The highlight rounds both edges too. That matched 48 of 48 measured lines, and the old rule 42 |
| Books opens again with the Interactives of one slide | The test. Since 1 January, 23:44, a chapter stays on the page after another one opens | Books opens again with those that it had |
| The arrow, a mark and the key each show another section | The test. The second slide is Interactives now | The name in the test |
| A press on a design opens it in a tab | The test. Chrome 160 reports a tab before it gives its address | The test waits for the address |

**89 old files, 13.6 MB, were in the folder of the site**, half of its size. They came from binds on 31 December. A bind with `fresh` starts from an empty record of the bind before, so it removes none of the files of that bind, and no later bind knows them. That was read in `binding.ts`, and the bind of 23:20 that day was one with `fresh`. The files were moved out of the folder, and no page used them. Doug allowed the change of the binder on 2 January (*"Yes you may make that binder change"*): a bind with `fresh` now reads the record of the bind before when it removes files, and a promise in `keeping.regression.ts` covers it. That promise fails on the old code.

**The second long bind, 01:45 to 02:12, missed one promise:** the test of the Wireframe read a new tab 1.6 s after its address was right, and in a long run the tab was not drawn by then. It waits for the section on the screen now. One missed file cost the whole run again, because the binder remembered a book that passed and not a file that passed. That is [repaired](#tests-by-file).

<a id="tests-by-file"></a>**The binder remembers each file of tests that passed.** Doug allowed it on 2 January 2027 (*"yes this is fine"*), and it was built that morning in both copies of the binder. A change to one file of tests runs that file again, and any other change to its book runs all of them. The file that had cost the second long bind was changed and bound with tests: 83.6 s, of which the test took 72.9. The same repair had cost 27 minutes. A new promise in `testing.regression.ts` covers it. The results of the third long bind were carried over to each file, after a check that the digest of both books was still the one at which they had passed.

**What the record does not see, as before:** a test of the Reference Manual that opens a page of the design book. A change to the design book alone does not run that test again.

**The third long bind, 02:18 to 02:46, passed.** No promise is missed and no book is untested. The site has 110 files and 13.5 MB, and all of them are used.

**Committed and published on 2 January 2027, 02:49, as `851a30e2`,** together with `41821778` of 31 December. The team's library went to the branch named after the project, as on 29 December, and the shared branch does not have these changes. The site was deployed, and the release is `v2027.01.02-851a30e`. The live design book is byte for byte the one that was built. Both jobs ran the check for an untested book for the first time, and it passed.

**The push also published a package.** The job of the packages asks the registry of GitHub, and `@dna-platform/public` 0.0.3 was not there: its first publish there had failed on 29 December in the tests. So 0.0.3 on GitHub is the code of today, and 0.0.3 on npmjs is the code of 14 September 2026. The package on GitHub is private. David had looked only at npmjs and told Doug that nothing would be published. `@dna-platform/chemistry` 0.1.2 was there already and did not change. Before a push, ask the registry that the job asks: `gh api orgs/DNA-Platform/packages/npm/public/versions`.

**To measure at 125%, start a browser at that scale.** A tab that is set to 1.25 in a browser at scale 1 rounds to whole points of the page and not to points of the screen, so its numbers do not hold for a laptop.

**The last long bind, 05:21 to 05:41,** passed 28 of the 30 files. Two files missed three promises about scrolling and pointing, and both passed twice when they ran again alone. So the page is right, and those tests depend on how busy the computer is. The binder repeated the two files and not all 30.

## <a id="next"></a>What goes to the next sprint

1. **The time of the full test run.** Doug, 2 January 2027: *"Development time is really really long"*. The typefaces were changed in about ten minutes, and the run after them took 1,221 s, because a change to the theme runs all 30 files again, one after another. The waits that are written in the browser tests are 219 s of that. Where the rest goes was not measured. So each file is timed first. Then the files that do not depend on each other run at the same time, and a change runs the tests of what it touches.
2. **`$Book` in small classes.** It has more than 770 lines. Each part gets its own class and quick unit tests. Every feature of the page as a surface for writing touches it.
3. **The page as a surface for writing.** Doug sets [the protocol](#edit-mode) first: what he annotates, what a session changes on the open page, and when the Update button appears. The comments in the developer tools of Chrome are tried for it.
4. **The packages that were held back:** vite 8 with its React plugin 6, and rollup 5. The next version of the package is 0.0.4, in both registries.
5. **The tests.** The browser tests use the browser that is open. A test of the Reference Manual that opens the design book runs again when the design book changes. The tests of a page run as soon as that page changes, and not at the end.
6. **Names and types:** `chapter.book` is typed in one place, `$Chapter.index` gets another name, and the proxies `Indexed`, `Series`, `Files and Switches`, `$Openable` and the title of this sprint get their names from Cathy.
7. **For Doug to decide, because they change the package or $Chemistry:** fixed names for the styles that the package numbers, and the line in the package file of $Chemistry that ends the warning of Node in every bind.
8. **Seen and small:** `extends $Paragraph today` runs past its edge in the second figure of Designs, and the row of squares at the head of a Presentation waits 84 px from its place.

## <a id="baseline"></a>Where the time of Sprint 137 went

**This section covers only the session IEXP since 29 December.** The sprint ran for more than a week in two sessions, so these numbers are not an account of the sprint.

From the log of the session IEXP since 29 December, 4,834 calls of tools. The tools ran for 641 minutes: 460 in the team's own scripts, mostly measures and photographs, 149 in tests and type checks, and under 4 in saving edits. The time for thinking cannot be read from the log, because the computer slept inside some turns.
