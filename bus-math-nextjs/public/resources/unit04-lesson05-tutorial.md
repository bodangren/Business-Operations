# Lesson 5 workbook steps

Open the workbook for your assigned group. Use the [Lesson 5 student starter](unit04-lesson05-student.xlsx) for individual practice.

## Verify the records on Data

Compare the final raw row with the matching weekend. Check the day label, orders, units prepared, and units wasted. Leave the raw table intact. On Analysis, confirm that the supplied eight numeric rows contain one row per weekend in order.

## Build the Day column on Analysis

Enter the formula below in C6. Fill it through C13.

```excel
=PROPER(TRIM(INDEX(RawPOS[Day text],CleanPOS[[#This Row],[Weekend]])))
```

The reference to the current row gives the weekend number. INDEX reads that position in the source Day text column. TRIM removes extra ordinary spaces. PROPER standardizes the capitalization. Check that the first and last labels match their raw records after cleanup.

## Complete the summary on Analysis

Check for eight numeric order entries with `=COUNT(CleanPOS[Orders])`. Check that the total prepared quantity is greater than zero before you divide.

| Cell | Measure | Formula |
| --- | --- | --- |
| B16 | Raw records | `=COUNT(RawPOS[Weekend])` |
| B17 | Clean records | `=COUNT(CleanPOS[Weekend])` |
| B18 | Mean orders | `=AVERAGE(CleanPOS[Orders])` |
| B19 | Median orders | `=MEDIAN(CleanPOS[Orders])` |
| B20 | Sample standard deviation | `=STDEV.S(CleanPOS[Orders])` |
| B21 | Historical waste rate | `=SUM(CleanPOS[Units wasted])/SUM(CleanPOS[Units prepared])` |

Format B21 as a percentage. Check that Data has nine raw rows, Analysis has eight clean rows, and each Day value is Saturday. Submit the completed Analysis and one sentence that identifies the duplicate and the evidence for excluding it.
