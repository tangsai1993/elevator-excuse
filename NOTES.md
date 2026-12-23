# Design notes — Elevator Excuse

The excuse works because the elevator, not a passenger, is speaking.
Everyone has jabbed a close-door button; turning that impatience into
a debt — "like it owes him money" — gives the machine a motive, and
"today I collected" lands the stop between floors as payback rather
than a breakdown. Naming the man in 5B makes it feel like a specific
grudge instead of a generic malfunction, which is where the laugh is.

Alternatives considered: blaming a heavy grocery bag or a stuck cable
(both explain a stop without a personality), and an elevator that
refuses to move until someone says please (cute, but the debt image is
sharper and the punchline shorter).

Implementation: pure Node `main.ts`, no dependencies. The line lives
in a small `entry` object; a helper resolves `MAKEFUN_OUTPUT_DIR`
(falling back to the current directory) before writing `entry.txt`
and printing the same line.
