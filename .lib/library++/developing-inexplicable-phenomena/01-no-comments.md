# No Comments

- **author:** [Arthur](../../../../.claude/library/..teamsmanship/..team/arthur/arthur-or-the-shape-of-everything/.cover.md)
- **coauthor:** [Libby](../../../../.claude/library/..teamsmanship/..team/libby/libby-and-the-tended-garden/.cover.md)

**keywords:** comment · chapter · code file · style · .lib · note · ruling · measurement

---

***A file of a book carries no comment. What the comment would have said goes in `.lib`. One exception stands: each colour of a theme carries a comment, 1.7.*** Doug, 2026-12-07: *"Chapters are not allowed to have comments. You have to use .lib."*

## <a id="the-rule"></a>1. The rule

1.1 No comment stands in a chapter file, `N-name.tsx`.

1.2 None stands in the code file beside it, `N-name~code.tsx`, or in the `.book.tsx`, `.cover.tsx`, `.synopsis.tsx` or `.table.tsx` of a book.

1.3 None stands inside a style: no `/* */` in a `selection` or a `css` template.

1.4 The reason is that the code is published. The listing shows the files of a chapter to readers ([The Reference Manual](../../../reference/12-the-reference-manual.tsx), section 3), so a comment there is a second, unmaintained copy of what the chapter says, printed beside it.

1.5 The rule has no sketching stage. The package lets a comment stand while a class is sketched ([The Coding Style](../the-coding-style/03-the-coding-style.md#comments)). That allowance is the package's and is not carried into a book. This is my reading of "not allowed", and his to correct.

1.6 A commented file already standing is not a precedent. It is a file that has not been cleaned.

1.7 One exception stands, and it is his. Each colour of a theme carries a comment of one or two lines saying what the colour is and where it came from. Doug, 2026-12-07, the same day as the rule, offered a name for each grade of pencil: *"Just call it pencil grey and express the meaning in comments/ Add a comment for all the colors."* The fields are in [the theme's code](../../../reference/7-the-theme~code.tsx), the manual states it at [The Theme](../../../reference/7-the-theme.tsx) 1.9, and what the comment may hold is [How the Library Looks](04-how-the-library-looks.md#the-ink-and-the-size) 5.3. The exception is the colours' and does not spread: nothing else in the code of a book is commented because a colour is.

## <a id="where-a-note-goes"></a>2. Where a note goes

2.1 What the code is goes in the clauses of its chapter. A clause carries the ruling that made it so, with whose words and the day: [The Form](../../../reference/13-the-form.tsx) 3.1 and 3.4.

2.2 A ruling on how the team works goes in this book, in his words, dated.

2.3 A measurement, a reason for a value, or a thing tried and struck goes in the chapter of the sprint in [Projection](../projection/.cover.md) while the sprint is open, and moves to the topical book when it settles.

2.4 A defect diagnosed goes in [Solutions](../solutions/.cover.md), indexed by what was observed.

2.5 A dedication goes in the register of [Names and Dedications](06-names-and-dedications.md#the-register). Where the dedication is a colour, its comment says in a line that it is one, 1.7, and the measurement stays in the register.

2.6 The book links to the file. The file never links to the book.

2.7 A note is edited into one current statement. Dated amendments are not stacked on it. Doug, 2026-07-30: *"Libraries should remain small and meaningful."* The practice is [Tending](../../../../.claude/library/teamspeak/06-tending.md).

## <a id="moving-a-comment"></a>3. Moving a comment that stands

3.1 A comment is moved, never only deleted. Its ruling, its reason or its number is written where section 2 puts it, and the comment leaves the file in the same change.

3.2 A comment with nowhere to move says the code needs simplifying. Doug, as [The Coding Style](../the-coding-style/03-the-coding-style.md#comments) records it: *"We don't comment code so that blobs like this stand out as complex."*
