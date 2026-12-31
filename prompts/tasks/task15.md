# Prompt task 15 — Travel booking details

## Scenario

You get a short message about a travel booking: a train, bus, flight, cab, or ride. It gives a booking reference, the cities, and the number of seats.

## Fields to extract

- Booking reference
- From city
- To city
- Number of seats

## Output format (exact)

Print four lines:

```
BOOKING: <code>
FROM: <city>
TO: <city>
SEATS: <number>
```

Rules:

- `BOOKING`: the booking reference code or ticket number as written, in capital letters. Examples: `BK-4471`, `IX-104`, `5541`.
- `FROM`: the city where the trip starts, as written. It is the city before `to`.
- `TO`: the city where the trip ends, as written, without a full stop. It is the city after `to`.
- `SEATS`: the number of seats as a whole number. `1 seat` → `1`, `3 passengers` → `3`.
- Words like `Booking`, `Ref:`, `Journey`, `Your flight`, `Your ride`, and brackets around the reference are not part of the code.
- Print only the four lines. No explanation.

## Sample cases

### Sample 1

INPUT:
```
Booking BK-4471: train from Pune to Mumbai on 12 Jan, 2 seats.
```

EXPECTED OUTPUT:
```
BOOKING: BK-4471
FROM: Pune
TO: Mumbai
SEATS: 2
```

### Sample 2

INPUT:
```
Your flight (ref AI-88) travels from Delhi to Chennai. Passengers: 3.
```

EXPECTED OUTPUT:
```
BOOKING: AI-88
FROM: Delhi
TO: Chennai
SEATS: 3
```

### Sample 3

INPUT:
```
Bus booking TB-3001 from Kochi to Bengaluru, 1 seat.
```

EXPECTED OUTPUT:
```
BOOKING: TB-3001
FROM: Kochi
TO: Bengaluru
SEATS: 1
```

## Hidden cases

There are 10 hidden cases in `../cases/task15.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task15.md`. Use `{{input}}` for the booking message.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 15 --samples
python3 run_eval.py 15
```
