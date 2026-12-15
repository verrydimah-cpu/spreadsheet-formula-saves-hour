import { mkdirSync, writeFileSync } from "node:fs";

const entry = `GOOGLE SHEETS — Find missing invoice numbers in seconds
Paste in C2 (invoice numbers in A2:A):
=LET(x,UNIQUE(FILTER(A2:A,A2:A<>"")),s,SEQUENCE(MAX(x)-MIN(x)+1,1,MIN(x)),IFNA(FILTER(s,MAP(s,LAMBDA(v,ISNA(MATCH(v,x,0))))),"no gaps"))
How: builds MIN..MAX, keeps numbers MATCH can't find.
Example (spills from C2)
A: invoice # | C: result
1001 | 1003
1002 | 1005
1004 | 1006
1007 |
1007 |
(blank) |
When: at month-end, audit thousands of invoice/check numbers for gaps before closing the books—no sorting and eyeballing every row.
Error checklist
• Start at A2, below the header; typing under C2 blocks the spill (#REF!).
• Store IDs as whole numbers, not text: "01003" will not match 1003, and decimals create phantom gaps.
• One typo such as 10007 for 1007 makes SEQUENCE scan ~9,000 numbers and report thousands of false gaps—sanity-check MIN/MAX first.
• Blanks and duplicates are safe (FILTER/UNIQUE remove them); "no gaps" means the full MIN-to-MAX run is present.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
