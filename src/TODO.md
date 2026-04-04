# TODO

[x] Strict Mode - Enable strict: true in tsconfig.json. It catches way more issues than you'd expect. This is where you'll really see your bugs come out.
[ ] Type Inference - TS infers types from usage. You won't always need explicit annotations. Learn when inference is enough vs when to be explicit.
[ ] Interfaces vs Types - For objects, interfaces are often better. You'll use them heavily for your product, cart item, and transaction objects.
[ ] Union Types - Great for function parameters that accept multiple types (you have some success booleans that could be stricter).
[ ] Function Return Types - Your functions return objects with success, message fields - that's a perfect use case for defining a return type once and reusing it.
[ ] Optional Properties & Parameters - Use ? for actual optionals. You have unused params like skipCache and config that aren't real optionals.
[ ] Never Type - For impossible states. Your empty string in releaseVersion or unused variables could be cleaned up.
[ ] Type Guards - Check if (product !== undefined) in TS - the type guard makes TS smart about narrowing types afterward.
[ ] Extract Common Patterns - Your response objects ({ success, message }) appear everywhere. Extract to a single type and reuse it.
[x] Use Your IDE - Once in TS, hover over variables to see inferred types, use "Go to Definition" to navigate, and run the refactor tools. These become your best friends.
