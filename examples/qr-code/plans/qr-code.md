# Plan: Why a damaged QR code still scans

Contains answers. For the teacher.

## Scope
- Teaches: a code holds its link plus extra, calculated groups, so a reader can repair damage up to a limit
- Depth: 2, the learner can predict whether a damaged code works
- Not here: how the calculation really works, building a code, safety of links

## Important details
**corners** 1. Three corner squares: find the code and its direction, before anything is read. Without this: thinks only the amount of damage counts. (Thonky, Wikipedia)
**letters** 2. A letter is a number in eight squares. Without this: can't explain how squares hold a link. (Thonky) 3. One wrong square spoils its group; spread matters. Without this: judges by area. (Denso) 4. Printed patterns are swapped. Without this: tries to read a code by hand and concludes the lesson is wrong. (Thonky)
**repair** 5. A calculated extra gives back what's missing. (own example) 6. The reader doesn't know which groups are wrong, so each costs two. Without this: expects 22 repairs from 22 extra groups. (Denso)
**limit** 7. 22 + 22 groups, 11 repairable, in the link or the extra part. (Thonky's table, own test) 8. Beyond the limit no link instead of a partial one. Without this: expects a broken link. 9. The maker chooses the level, 7 to 30%; more extra needs more squares. 10. A logo uses the same reserve. (Wikipedia)

## Material
- Main example and picture: a real code for https://example.com, version 2, level Q, mask 0.
- Player: three numbers and their sum. To try: `assets/cover.js`.
- New case: two posters with equal stickers. A, in the middle: 8 wrong groups, scans. B, on a corner: 0 wrong groups, doesn't scan. Tempting: A, because it lost more.

## Facts
- Tests on 2026-12-31 with Vision and Core Image on macOS. Whole groups flipped: 11 read, 12 not. Each corner covered, white or black: not read. 160 random sticker patterns: all 84 with 11 or fewer read by both; of 76 with 12 or more, 4 (all with 12) read by Vision only.

## Risky claims
1. A letter is one number written with eight squares; h 104, t 116, p 112; dark is 1: Thonky, ASCII
2. One wrong square makes its whole group wrong: Denso (codeword = 8 bits, correction per byte)
3. Repairing one group costs two extra groups, because place and value are unknown: Denso
4. This code has 22 + 22 groups and repairs 11; errors in the extra part count the same: Thonky's table
5. Beyond the limit there's usually no link, not a partial one: own test
6. Levels of about 7, 15, 25 and 30%: Wikipedia, Denso
7. More extra needs more squares for the same link: Denso
8. A logo counts as damage: Wikipedia
9. The three corners are found first and give the direction; without one, scanners usually fail, and the extra groups don't help: Wikipedia, own test
10. A fixed pattern swaps about half the squares before printing: Thonky
11. Twelve single squares can be enough to pass the limit: every group has a dark square (counted)
12. New case: A has 8 wrong groups and scans, B has none and doesn't: counted and tested

## Checks
**Fact check (2026-12-31, separate agent, 12 claims):** nothing wrong for this code; it decoded the code's data independently and confirmed all counts.
- Missing exceptions: larger codes have a limit for each part, and the smallest repair a little less than half (now "at most half", folded); not every pattern swaps half the squares (reworded); a missing corner stops most apps, not all ("usually"); links in capitals can be stored in a shorter way (folded); a short link may fit a higher level at the same size ("usually").
- The reason for two extra groups is on Wikipedia, not Denso Wave (link added).

**Fresh reader, round 1:** explained every detail and solved the new case before opening the answer.
- Unclear, rewritten: "all squares in groups" disagreed with the corner that makes no group wrong; "extra group" and "reserve" weren't introduced; percent of what; orange meant two things (wrong groups are blue now); one question could mean 5 or 6.
- Could do without: the 256 patterns (cut), the changed pattern before printing (folded, the caption points to it), "a quarter of the code" (cut). Kept: the levels, because the goal is to judge other codes too; the test remarks, because they say how sure we are.

**Fresh reader, round 2 (new reader, changed steps only):** nothing blocked it; both quick checks right. Reworded: the caption about swapped squares, which level this code has. Cut: "625 squares", a remark about the calculation. Kept: the letters drawing, because the goal is to explain how squares hold a link. A third reader checked them; one phrase about swapped squares was reworded after that.
