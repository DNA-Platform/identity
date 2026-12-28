# No Comments

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** comment · chapter · code file · style · .lib · note · ruling · measurement

---

***A file of a book has no comments. The content of a comment goes in `.lib`. There is one exception: each colour of a theme has a comment (clause 1.7).*** Doug, 2026-12-07: *"Chapters are not allowed to have comments. You have to use .lib."*

## <a id="the-rule"></a>1. The rule

1.1 A chapter file, `N-name.tsx`, has no comments.

1.2 The code file beside a chapter, `N-name~code.tsx`, has no comments. The `.book.tsx`, `.cover.tsx`, `.synopsis.tsx` and `.table.tsx` of a book have no comments.

1.3 A style has no comments: no `/* */` in a `selection` or a `css` template.

1.4 The reason is that the code is published. The listing shows the files of a chapter to readers ([The Reference Manual](../../../reference/4-on-reference.tsx), section 3). A comment in a file is a second copy of the text of the chapter. Nobody maintains that copy, and a reader sees it beside the chapter.

1.5 The rule applies from the first draft of a file. The package allows a comment while a class is a sketch ([The Coding Style](../the-coding-style/03-the-coding-style.md#comments)). That allowance is for the package and does not apply to a book. This is my reading of "not allowed", and he can correct it.

1.6 An existing file with comments is not a precedent. It is a file that nobody has cleaned yet.

1.7 There is one exception, and it is his. Each colour of a theme has a comment of one or two lines that states what the colour is and where it came from. Doug, 2026-12-07, the same day as the rule, about a name for each grade of pencil: *"Just call it pencil grey and express the meaning in comments/ Add a comment for all the colors."* The fields are in [the theme's code](../../../reference/3.2-on-themes~code.tsx). The manual states the exception in [The Theme](../../../reference/3.2-on-themes.tsx) 1.9. [How the Library Looks](04-how-the-library-looks.md#the-ink-and-the-size) 5.3 states what the comment can contain. The exception applies to colours only: no other code of a book has a comment because a colour has one.

## <a id="where-a-note-goes"></a>2. Where a note goes

2.1 When this clause was written, a description of the code went in the clauses of its chapter, and a clause had the ruling that decided the code, with the name of the person and the date: [The Form](../../../reference/4-on-reference.tsx) 3.1 and 3.4. The clauses of the manual were removed on 2026-12-08, and [The Shape of the Manual](07-the-shape-of-the-manual.md#a-chapter) 2.6 overrides this clause: a note that was a clause goes in this branch library.

2.2 A ruling on how the team works goes in this book, in his words, with the date.

2.3 A measurement, a reason for a value, or an attempt that was rejected goes in the chapter of the sprint in [Projection](../projection/.cover.md) while the sprint is open. It moves to the book on its topic when the decision is final.

2.4 A diagnosed defect goes in [Solutions](../solutions/.cover.md), indexed by the symptom that was observed.

2.5 A dedication goes in the register of [Names and Dedications](06-names-and-dedications.md#the-register). When the dedication is a colour, the comment of the colour states in one line that the colour is a dedication (1.7), and the measurement stays in the register.

2.6 The book links to the file. The file never links to the book.

2.7 A note is edited into one current statement. Do not add dated amendments below it. Doug, 2026-07-30: *"Libraries should remain small and meaningful."* The practice is [Tending](../../../../.claude/library/teamspeak/06-tending.md).

## <a id="moving-a-comment"></a>3. Moving an existing comment

3.1 Move a comment. Never only delete it. Write its ruling, its reason or its number in the place that section 2 gives, and remove the comment from the file in the same change.

3.2 A comment that has no place to move to indicates that the code needs simplifying. Doug, as [The Coding Style](../the-coding-style/03-the-coding-style.md#comments) records it: *"We don't comment code so that blobs like this stand out as complex."*
