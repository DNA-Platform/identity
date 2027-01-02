# The Tasks of a Bind

- **author:** [David](../../../../.claude/library/..teamsmanship/..team/david/the-devops-journal/.cover.md)
- **coauthor:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md), [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** bind · task · fresh · tested · catalogue · specify · bundle · render · proof · digest · stale · save · workbench

---

***A bind runs eleven tasks in order and stops at the first that fails. With one changed book it takes about 13 seconds, and with every book changed about 28.***

The program is `library/.public/.binding/binding.ts`, a copy of `library/.public/package/.binding`. A change goes into both.

## The commands

Run them in `library/.public/.binding`, with `NODE_OPTIONS=--max-old-space-size=10240`.

| Command | What runs |
| --- | --- |
| `npm run bind` | Every task except the tests. |
| `npm run bind -- tested` | The tests too: each file of tests that has not passed since it, its imports or its book changed. A change to one file of tests runs that file alone. Before a deployment, before a sprint ends, and at least once a day in a long sprint. |
| `npm run bind -- design` | `specify` and `test` read only that book. Any other book that changed keeps its last page. |
| `npm run bind -- fresh` | Every task, with nothing reused. |
| `npm run bind -- configure inventory catalogue` | Only the tasks named. These three check the whole library in 2 seconds and build nothing. |

## The tasks

The times are of a bind on 1 January 2027 in which one file of the Reference Manual had changed.

| Task | What it does | What it refuses | Time |
| --- | --- | --- | --- |
| `configure` | Reads `.pubconfig`. | A field that no task reads. | 0.0 s |
| `inventory` | Finds the books, their chapters and the files beside each chapter. | A file that belongs to no chapter. | 0.0 s |
| `catalogue` | Reads the names, the references and the annotations of every chapter, and gives each name its address. | 24 faults of a library: a reference to nothing, a chapter missing from the contents, a file beside a chapter that is neither inserted nor imported, an index that does not agree with the folder, two names with one address. | 0.1 s |
| `assemble` | Writes a module for each book, which calls its chapters in the order of their file names. | | 0.0 s |
| `resolve` | Writes the addresses for the app. | A root book that does not exist. | 0.0 s |
| `specify` | Builds each changed book and runs every `@specify` rule. | A writing that breaks a rule of its class. | 5.2 s |
| `bundle` | Builds the script of each changed book. | | 1.8 s |
| `render` | Draws the page of each changed book. | A book that throws an error. | 5.5 s |
| `proof` | Reads every built page as a browser does. | A link to nothing, an id used twice, markup that the browser would rearrange. | 0.2 s |
| `record` | Writes the record for the next bind and removes files that no source writes any more. | | 0.0 s |
| `test` | Runs the tests beside the chapters. Only with `tested`. | A test that fails. | about 27 min for all 30 files, and 73 s for the file of the Wireframe alone |

If `proof` refuses a page, the other pages are recorded, and the next bind draws that page alone. If a test fails, the site is already written.

## What makes a book change

A book is read, built and drawn again when one of these files changes:

- its own chapters, and the files beside them;
- any file that its code imports, directly or through another file;
- the built files of the package and of $Chemistry.

Every book imports the Reference Manual, so a change to a class there binds all seven books. A change to a file that nothing imports, such as a test or a script, binds one. Three more things have a wider effect:

- A change to `application/main.tsx`, or to `draw.ts`, `page.ts`, `arrival.ts`, `dom.ts` or `opened.ts`, draws every page again.
- A change to `bundling.ts` or `vite.config.ts` builds every script again.
- A new address draws every page that links to it.

## A save, compared with a bind

The workbench runs the same binder in Vite. A save draws the new book on the open page in place: after 1.0 s for a sentence, 1.3 s for code of the Reference Manual, and 2.1 to 2.8 s for a rule of a theme.

| Checked at a save | Checked only at a bind or by its own command |
| --- | --- |
| The syntax of the file | Types: `npx tsc --noEmit`, with TypeScript 7, 1 to 2 s |
| Every reference in the saved chapter | `@specify` rules |
| Every file that the chapter inserts | Ids used twice, and the built pages |
| At the save of a cover, a synopsis or a table: all the faults of `catalogue` | The tests |

- **A file left beside a chapter and not used is refused only at the next save of a cover, a synopsis or a table, or at the next bind.**
- **A save makes a new book**, and React draws all of it again. That is why the open slide is lost. The place to keep it is `application/main.tsx`, which is part of the package, so it waits for Doug's yes.

## What the binder reads

The binder takes its facts from two places: the names of files, and the double brackets of the notation.

- **It never reads an element.** Doug, 25 September 2026: *"You don't need the compiler to check for anything. You can't! They might subclass them. That's why they are in special files."*
- **It never reads a file beside a chapter.** Doug, 14 October 2026: *"No resource file should be interpreted. Why would it be? All we do is show the code"*, and *"You read chapters for references. That's it."*

A new check in the binder has to follow both. [The check of an index](24-the-table-of-contents-as-data.md#the-check-of-an-index) is an example.

## The older chapters

[The Binder, As Built](../the-catalogue-and-the-specification/07-the-binder.md) has the design, the reasons and the measurements since Sprint 77. [How a Library Is Developed](../writing-a-book/01-02-how-a-library-is-developed.md) has the workbench. [Serving the Library](01-serving-the-library.md) has the ports.
