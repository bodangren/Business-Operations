# Lesson 7 Project Rehearsal

Open the Lesson 7 workbook for your group or download [Unit04_L07_Start.xlsx](unit04-lesson07-student.xlsx). All groups use the same records in this lesson. Keep the five sheet names. The CleanPOS table starts empty. Write the decision and its evidence on Recommendation.

## 1. Data

Compare A14:E14 with the rows above it. Row 14 repeats row 8. Both show Weekend 3, 91 orders, the same day text, 108 prepared units, and 3 wasted units. Keep all nine records in RawPOS.

## 2. Analysis

1. After you confirm the duplicate, copy Data!A6:E13. This range contains the eight unique records and all five fields.
2. Click Analysis!A6. On the Home tab, open the Paste menu and select Paste Values. Keep the headers in row 5.
3. Check that CleanPOS contains Weekends 1–8 once each. Keep the first eight RawPOS rows in weekend order.
4. Replace the pasted Day text with the formula below.

**C6**. Read and clean the source day label. Fill the formula through C13. All eight labels should read Saturday.

```excel
=PROPER(TRIM(INDEX(RawPOS[Day text],CleanPOS[[#This Row],[Weekend]])))
```

**B16**. Count the numeric weekend entries in RawPOS. The result is 9.

```excel
=COUNT(RawPOS[Weekend])
```

**B17**. Count the numeric weekend entries in CleanPOS. The result is 8.

```excel
=COUNT(CleanPOS[Weekend])
```

**B18**. Find the mean order count after you check for eight numeric order values. The result is 98 orders.

```excel
=IF(COUNT(CleanPOS[Orders])=CleanCount,AVERAGE(CleanPOS[Orders]),NA())
```

**B19**. Find the median order count after the same check. The result is 98 orders.

```excel
=IF(COUNT(CleanPOS[Orders])=CleanCount,MEDIAN(CleanPOS[Orders]),NA())
```

**B20**. Find the sample standard deviation after the same check. The result is about 10.09 orders.

```excel
=IF(COUNT(CleanPOS[Orders])=CleanCount,STDEV.S(CleanPOS[Orders]),NA())
```

**B21**. Check that all quantities are numeric and the total prepared units are positive. Divide total waste by total prepared units. Show the result as a percentage. For the rehearsal, 27 ÷ 912 is about 2.96%.

```excel
=IF(OR(COUNT(CleanPOS[Units wasted])<>CleanCount,COUNT(CleanPOS[Units prepared])<>CleanCount,SUM(CleanPOS[Units prepared])<=0),NA(),SUM(CleanPOS[Units wasted])/SUM(CleanPOS[Units prepared]))
```

## 3. Forecasting

Check that B5 contains 9 and B10 contains 3%. Use the selector in B6. Start with Base.

COUNTIF checks the number of matches in Plans[Scenario]. It must return 1. SUMIF uses the selected name to read the demand factor, prepared units, or wasted units. If the model shows an input warning, check the source and the plan inputs before you report a result.

**B7**. Forecast Weekend 9 from the eight past weekends. The result is about 116.43 orders.

```excel
=IF(OR(COUNT(CleanPOS[Orders])<>8,COUNT(CleanPOS[Weekend])<>8,COUNT(NextWeekend)<>1),NA(),FORECAST.LINEAR(NextWeekend,CleanPOS[Orders],CleanPOS[Weekend]))
```

**B8**. Multiply the trend forecast by the selected demand factor. Base gives about 116.43 orders.

```excel
=IF(OR(COUNTIF(Plans[Scenario],ScenarioChoice)<>1,COUNT(Plans[Demand factor])<>3,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Demand factor])<=0),NA(),TrendOrders*SUMIF(Plans[Scenario],ScenarioChoice,Plans[Demand factor]))
```

**B9**. Divide selected wasted units by selected prepared units. Base gives 3 ÷ 120 = 2.50%. Format this cell as a percentage.

```excel
=IF(OR(COUNTIF(Plans[Scenario],ScenarioChoice)<>1,COUNT(Plans[Plan prepared])<>3,COUNT(Plans[Plan waste])<>3,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])<=0,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])<0,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])>SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])),NA(),SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])/SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared]))
```

**B11**. Compare the planned waste rate with the 3% target. Base gives At target.

```excel
=IF(ISERROR(PlanWasteRate),"Check inputs",IF(PlanWasteRate<=WasteTarget,"At target","Above target"))
```

**B12**. Compare the available units with scenario demand rounded up. Base has 117 units for 117 forecast orders and gives Enough units.

```excel
=IF(OR(ISERROR(ScenarioOrders),ISERROR(PlanWasteRate)),"Check inputs",IF(SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])-SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])>=ROUNDUP(ScenarioOrders,0),"Enough units","Shortage risk"))
```

## 4. Dashboard

**A6**. Read the first weekend number.

```excel
=INDEX(CleanPOS[Weekend],1)
```

**B6**. Read the first order count and check that it is numeric.

```excel
=IF(ISNUMBER(INDEX(CleanPOS[Orders],1)),INDEX(CleanPOS[Orders],1),NA())
```

Use the same formulas through row 13. Change the position in INDEX from 1 through 8. Select A5:B13 with its headers and insert a line chart. Use the Weekend values as the horizontal labels and the Orders values as one series. Add a title and check for Weekends 1–8.

In E6, enter `=HistoricalWaste`. In E7, enter `=PlanWasteRate`. In E8, enter `=WasteTarget`. Format E6:E8 as percentages. Select D5:E8 with its headers. Insert a column chart. Add a title and verify the percentage axis and the Historical, Plan, and Target labels.

Keep both chart ranges fixed. Weekend 9 is the forecast period. Change the selector and confirm that the Plan bar follows E7. The order line and the Historical and Target bars stay the same.

## 5. Recommendation

Test Low, Base, and High in Forecasting B6. Record each plan's waste rate, waste check, and service check in B13. For the rehearsal, compare your results with this table.

| Plan | Units needed | Units available | Planned waste | Waste check | Service check |
| --- | ---: | ---: | ---: | --- | --- |
| Low | 105 | 106 | 1.85% | At target | Enough units |
| Base | 117 | 117 | 2.50% | At target | Enough units |
| High | 129 | 127 | 3.79% | Above target | Shortage risk |

- **B5**. State the plan and period. For example, test Base for Weekend 9 if demand is close to the trend forecast.
- **B7**. Give the numbers for both checks. Base plans for 2.50% waste and has 117 units for 117 forecast orders.
- **B9**. State one limit. For example, Weekend 9 is outside the observed period. An event could increase demand and cause a shortage.
- **B11**. Trace a number. Select Base to trace the Plan bar through Dashboard E7 to Forecasting B9. B9 reads Base inputs G7 and F7 in Plans. To trace the trend instead, start at Forecasting B7 and follow the eight CleanPOS rows to the matching RawPOS records.
- **B13**. Check all three entries. Set the selector to the plan you cite.

If no plan passes both checks in the project, explain the trade-off. State what input you would change and test the plan again.

## Peer audit and handoff

Check a partner's record counts, chart labels, and three plan results. Practice the presentation. Say which plan you would test and for which weekend. Show the forecast orders, the planned waste rate, and the available units. Trace one chart value to its source. Explain one uncertainty. Give one strength, one point to explain, and one change to make.

In Lesson 8, open the workbook for your assigned group. State the business question and one risk. Identify your group's duplicate and complete Analysis. Use the same workbook in Lessons 9 and 10. Replace the rehearsal figures with your group's results. In Lesson 9, rehearse for 4–5 minutes and record one change from peer feedback. In Lesson 10, present the revised decision from the same workbook.
