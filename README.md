# hw05-delivery

პროგრამა ითვლის მიტანის საფასურს. წესები: მიტანა უფასოა წევრებისთვის ან 50-იანი და მეტი შეკვეთისთვის, სხვა შემთხვევაში საფასური = 3 + 0.5 ყოველ კილომეტრზე.

ნაგულისხმევი მონაცემებით (`orderTotal = 42`, `distanceKm = 6`, `isMember = false`) `node delivery.js` ბეჭდავს:

```
Order 42, 6 km: delivery costs 6.00 (6 km at 0.5 per km plus 3 base fee). Total: 48.00.
```

## სატესტო შემთხვევები

| # | შემთხვევა | orderTotal | distanceKm | isMember | შედეგი |
|---|---|---|---|---|---|
| 1 | წევრი | 20 | 10 | true | `Order 20, 10 km: delivery is free because you are a member.` |
| 2 | დიდი შეკვეთა | 60 | 8 | false | `Order 60, 8 km: delivery is free because your order is 50 or more.` |
| 3 | პატარა შეკვეთა შორს | 15 | 12 | false | `Order 15, 12 km: delivery costs 9.00 (12 km at 0.5 per km plus 3 base fee). Total: 24.00.` |

ხელით შემოწმება მესამე შემთხვევაზე: 3 + 0.5 × 12 = 9. პროგრამამაც 9.00 დაბეჭდა.

## შეცდომა, რომელსაც წავაწყდი

**ტიპი:** `ReferenceError`

გამოთვლაში ცვლადის სახელი არასწორად დავწერე (`distanceKn` `distanceKm`-ის ნაცვლად):

```
const standardFee = baseFee + feePerKm * distanceKn;
                                         ^

ReferenceError: distanceKn is not defined
```

**როგორ გავასწორე:** Node-მა ზუსტად მაჩვენა ხაზი და სახელი. შევადარე `// data` ნაწილში გამოცხადებულ სახელს (`distanceKm`) და ბოლო ასო გავასწორე.
