# Lesson 6 Workbook tutorial

Open the workbook for your group. If you need a new copy, open [Unit04_L06_Start.xlsx](unit04-lesson06-student.xlsx). Keep the completed Analysis sheet.

## Forecasting

Set B6 to Base. B5 is the named cell NextWeekend. B6 is the named cell ScenarioChoice.

Use COUNTIF to count names in Plans[Scenario]. Continue when there is one match. SUMIF uses the same name and reads the matching value from its third argument.

- =COUNTIF(Plans[Scenario],ScenarioChoice) gives 1.
- =SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared]) gives 120 units.
- =SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste]) gives 3 units.
- =SUMIF(Plans[Scenario],ScenarioChoice,Plans[Demand factor]) gives 1.00.

### B7

Forecast orders for Weekend 9 from eight numeric weekends and order counts. The result is about 116.43 orders.

```excel
=IF(OR(COUNT(CleanPOS[Orders])<>8,COUNT(CleanPOS[Weekend])<>8,COUNT(NextWeekend)<>1),NA(),FORECAST.LINEAR(NextWeekend,CleanPOS[Orders],CleanPOS[Weekend]))
```

### B8

Multiply the trend forecast by the selected demand factor. Base gives about 116.43 orders.

```excel
=IF(OR(COUNTIF(Plans[Scenario],ScenarioChoice)<>1,COUNT(Plans[Demand factor])<>3,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Demand factor])<=0),NA(),TrendOrders*SUMIF(Plans[Scenario],ScenarioChoice,Plans[Demand factor]))
```

### B9

Divide wasted units by prepared units. Format the result as a percentage. Base gives 2.50%. Check missing or invalid inputs before you use the rate.

```excel
=IF(OR(COUNTIF(Plans[Scenario],ScenarioChoice)<>1,COUNT(Plans[Plan prepared])<>3,COUNT(Plans[Plan waste])<>3,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])<=0,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])<0,SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])>SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])),NA(),SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])/SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared]))
```

### B11

Compare the planned waste rate with the target in B10. Base gives At target.

```excel
=IF(ISERROR(PlanWasteRate),"Check inputs",IF(PlanWasteRate<=WasteTarget,"At target","Above target"))
```

### B12

Subtract waste from prepared units. Compare the available units with demand rounded up. Base gives Enough units.

```excel
=IF(OR(ISERROR(ScenarioOrders),ISERROR(PlanWasteRate)),"Check inputs",IF(SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan prepared])-SUMIF(Plans[Scenario],ScenarioChoice,Plans[Plan waste])>=ROUNDUP(ScenarioOrders,0),"Enough units","Shortage risk"))
```

## Dashboard

1. On Dashboard, use A6 for =INDEX(CleanPOS[Weekend],1). Use B6 for =IF(ISNUMBER(INDEX(CleanPOS[Orders],1)),INDEX(CleanPOS[Orders],1),NA()). Repeat through row 13. Change the row number inside each INDEX from 1 through 8.
2. Select A5:B13, including the headers. Insert a line chart. Label the axes Weekend and Orders. Check for Weekends 1–8.
3. Enter =HistoricalWaste in E6, =PlanWasteRate in E7, and =WasteTarget in E8. Format E6:E8 as percentages.
4. Select D5:E8, including the headers. Insert a column chart. Check for the Historical, Plan, and Target labels and a percentage axis.

## Final checks

| Scenario | Demand rounded up | Units available | Plan waste rate | Waste check | Service check |
| --- | ---: | ---: | ---: | --- | --- |
| Low | 105 | 106 | 1.85% | At target | Enough units |
| Base | 117 | 117 | 2.50% | At target | Enough units |
| High | 129 | 127 | 3.79% | Above target | Shortage risk |

Change the selector through all three plans. Check that the Plan bar follows E7. The order line and the Historical and Target bars stay the same.

Keep the eight history rows and the fixed chart ranges for this exercise. Weekend 9 is the forecast period.
