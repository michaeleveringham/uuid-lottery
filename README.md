# uuid-lottery

Gamble with your UUIDs!

## About

Tired of UUIDs just being too darn unique? Fret no longer! With `uuid-lottery`,
you have a 0.01% chance of getting a non-unique UUID every time you generate one!

<small>Well... after you've generated *one*...</small>

## Installation

`npm i uuid-lottery`

## Usage

**Don't.**

#### "Psh, let me gamble!"

```typescript
import { uuidGamble } from "uuid-lottery";

console.log("Rollin' the dice...!");
const ids: string[] = [];
while (true) {
    const newId = uuidGamble();
    if (ids.includes(newId)) {
        console.log(`Duplicate UUIDD!!! (Generated ${ids.length}): ${newId}`);
        break;
    }
    ids.push(newId);
}
```

And you'll be getting non-random UUIDs before you know it! Examples:

```
Rollin' the dice...!
Duplicate UUIDD!!! (Generated 1379): bd62bf88-ada1-43ca-8bc7-ae1628058dd4
```

Oh that was a fast one, roll again!

```
Rollin' the dice...!
Duplicate UUIDD!!! (Generated 29200): 6025cc0f-c96d-4982-8ba3-2ad55b5d404d
```

Wow, what a ride!

## Testing!

Nah.

## Contributions

You're welcome to add to the degeneracy.
