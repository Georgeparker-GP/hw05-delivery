# hw05-delivery

Calculates the delivery fee for an order.
Rules: delivery is free for members or for orders of 50 GEL or more, otherwise it costs 3 GEL + 0.5 GEL for every kilometer.

## Test cases

| Case | orderTotal | distanceKm | isMember | Output |
|------|------------|------------|----------|--------|
| Member | 30 | 8 | true | Order 30 GEL, 8 km, member: true -> delivery 0 GEL, total 30 GEL. |
| Big order | 65 | 10 | false | Order 65 GEL, 10 km, member: false -> delivery 0 GEL, total 65 GEL. |
| Small order, far | 42 | 6 | false | Order 42 GEL, 6 km, member: false -> delivery 6 GEL, total 48 GEL. |

## Mistake I made

**Type:** wrong answer (no error message).

I changed the data to 30 / 8 / true and ran `node delivery.js`, but it still printed the old result (42 GEL). The file was not saved: there was a white dot on the tab. Node runs the saved version of the file.

**Fix:** I pressed Ctrl+S before running the program, and the correct result appeared.
