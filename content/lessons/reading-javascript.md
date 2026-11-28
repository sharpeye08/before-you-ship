---
title: "The AI wrote your code. Can you read it?"
slug: reading-javascript
order: 9
level: 1
levelName: Foundations
concepts: [Variables, Strings, Arrays, Objects, Functions, "===", Arrow functions, async/await, Template literals, req and res]
readTime: 15 min
quiz:
  - question: "The AI wrote `const scores = [10, 25, 40];`. What is `scores[1]`?"
    options:
      - text: "10"
      - text: "25"
        correct: true
      - text: "40"
      - text: "An error, because there is no item number 1"
    explanation: "Counting starts at 0. So `scores[0]` is 10, `scores[1]` is 25 and `scores[2]` is 40."

  - question: "The variable `age` holds the number `13`. The code checks `if (age === \"13\")`. Does the code inside the `if` run?"
    options:
      - text: "Yes, because 13 and \"13\" look the same"
      - text: "Yes, because `===` puts \"13\" into `age`"
      - text: "No, because `===` says a number and a string are never exactly the same"
        correct: true
      - text: "No, because `if` only works with `true` and `false`"
    explanation: "`13` is a number. `\"13\"` is a string. `===` only says `true` when both values are the same kind too, so the answer is `false` and the code inside the `if` is skipped."

  - question: "`const name = \"Leo\";` What does the template literal `` `Hi ${name}!` `` give?"
    options:
      - text: "Hi Leo!"
        correct: true
      - text: "Hi ${name}!"
      - text: "Hi name!"
      - text: "An error, because of the dollar sign"
    explanation: "In backticks, `${...}` means \"put this value here\". So `${name}` becomes Leo. With normal quotes, you would see the characters `${name}` as they are."

  - question: "The AI wrote `const messages = db.getMessages();` but `getMessages` is slow work that talks to the database. There is no `await`. What is the problem?"
    options:
      - text: "There is no problem. JavaScript always waits for the database."
      - text: "`const` can't hold a list of messages"
      - text: "The database deletes the messages"
      - text: "The code doesn't wait. `messages` holds a promise, a note that says \"the answer comes later\", not the messages."
        correct: true
    explanation: "Without `await`, the next lines run at once with a promise instead of the messages. `await` makes the code wait until the answer arrives."

  - question: "In `app.post(\"/api/messages\", async (req, res) => { ... })`, where does the code find the message text that the user typed?"
    options:
      - text: "In `res.body.text`"
      - text: "In `app.text`"
      - text: "In `req.body.text`"
        correct: true
      - text: "In the address `\"/api/messages\"`"
    explanation: "`req` is the request: everything the browser sent. `req.body` is the data that came with it, and `.text` is its `text` property. `res` is the answer that you send back."

  - question: "A route has `if (!text) { res.status(400).json({ error: \"Empty\" }); }` and then the line that saves the message. There is no `return`. What happens when someone sends an empty message?"
    options:
      - text: "The route stops after the 400 answer, so it works fine"
      - text: "The code continues: it saves the empty message and then tries to answer a second time"
        correct: true
      - text: "The browser refuses to send empty messages"
      - text: "`!text` is always false, so nothing happens"
    explanation: "Only `return` stops a function. Without it, the code after the `if` still runs. It saves the empty message, and the second answer causes an error on the server."
---

# The AI wrote your code. Can you read it?

> **Before you start**
> This lesson uses words from earlier lessons.
> - **Endpoint:** one address on your server that does one job, like `POST /api/messages`. *([The hidden conversation behind every button you tap](/lessons/what-is-an-api))*
> - **JSON:** a text format for data, like `{ "author": "Mia" }`. *([The hidden conversation behind every button you tap](/lessons/what-is-an-api))*
> - **Status code:** a number in the response that says how it went, like `200` (OK) or `404` (not found). *([Every website is a conversation. Here's how it goes](/lessons/http-requests-and-responses))*
> - **Console:** the developer tools tab where you can type JavaScript. *([A player scored 999,999 points by editing the page. How?](/lessons/frontend-and-backend))*
> - **Class wall:** the small app that you built with an AI, where classmates post messages. *([Your first app in an afternoon, with an AI doing the typing](/lessons/your-first-app-with-ai))*

## The AI says "Done!". Is it?

A first version of your class wall often forgets every message after a reload. So you ask your AI to save the messages on the server. It changes a few files and says "Done!".

Does it save empty messages too? You can't tell if you can't read the code. Here's one part that it wrote. This part runs on the server:

```js
app.post("/api/messages", async (req, res) => {
  const text = req.body.text;
  if (!text) {
    return res.status(400).json({ error: "The message is empty" });
  }
  await db.saveMessage(req.body.author, text);
  res.json({ ok: true });
});
```

It's normal if this looks like a mess of symbols. By the end of this lesson, you can read every symbol in it.

Your AI does the typing. But you can read a recipe and notice "no salt?" without being a chef. Reading code lets you spot mistakes and ask better questions.

This code is **JavaScript**, the language that makes web pages do things. A program called **Node.js** lets JavaScript run on servers too.

> **In short:** you don't need to write code, but you need to read it. A few symbols appear again and again.

---

## Names for values: `const` and `let`

Code works with **values**: pieces of data like a name or a score. A name for a value is called a **variable**.

```js
const author = "Mia";
let lives = 3;
lives = 2;
```

In plain English:

1. **Line 1:** make a variable `author` that holds `"Mia"`. `const` means it always holds this value.
2. **Line 2:** make a variable `lives` that holds `3`. `let` means the value can change.
3. **Line 3:** change `lives` to `2`.

The `;` ends one instruction, like a full stop.

> **In short:** a variable is a name for a value. A `const` can't get a new value. A `let` can.

---

## Strings, numbers and template literals

Text in code is called a **string**. It goes in quotes: `"Mia"` or `'Mia'`. Numbers have no quotes: `3`, `120`. And `true` and `false` are yes-or-no values.

Watch the quotes. `5` is a number, but `"5"` is a string. To JavaScript, they are different values.

Code often builds text from values:

```js
const note = `${author} posted a message`; // "Mia posted a message"
```

These quotes are backticks `` ` ``. A string in backticks is called a **template literal**. Inside it, `${...}` means "put this value here". With normal quotes, `${author}` stays as those exact characters.

Everything after `//` is a comment: a note for humans that the computer skips. In this lesson, comments show what a line gives back.

> **In short:** text in quotes is a string. In a template literal (backticks), `${...}` puts a value into the text.

---

## Lists: arrays and `[0]`

A list in code is called an **array**. It goes in square brackets:

```js
const players = ["Leo", "Mia", "Sam"];
players[0];      // "Leo"
players[2];      // "Sam"
players.length;  // 3
```

To get one item, put its position in square brackets. This position is called the **index**. Counting starts at 0, not 1. So `[0]` is the first item.

![The array players holds Leo, Mia and Sam at indexes 0, 1 and 2. The length is 3, so the last item is at index 2.](/diagrams/reading-javascript-2.svg)

`.length` is the number of items, so the last item is at `length - 1`. An index with no item, like `players[3]`, gives `undefined`: JavaScript's word for "nothing here". AI code often uses `[0]` to take the first result from a list.

> **In short:** an array is a list in `[ ]`. `[0]` is the first item, because counting starts at 0.

---

## Objects and the dot

To keep details about one thing together, code uses an **object**:

```js
const player = { name: "Mia", score: 120 };
player.score;  // 120
```

An object goes in curly brackets `{ }`. Each detail has a name and a value, like `score: 120`. Each detail is called a **property**. JSON looks the same because it was copied from JavaScript objects.

Read the dot as "'s": `player.score` is "player's score". Dots can make a chain. `req.body.text` means: in `req`, find `body`, then in `body`, find `text`.

> **In short:** an object groups details in `{ }`. The dot reads one detail: `player.score` is "player's score".

---

## `=` and `===` are different

| Symbol | Meaning | Example |
|---|---|---|
| `=` | "Put this value in" | `lives = 2` |
| `===` | "Are these exactly the same?" | `lives === 2` |

One `=` is called **assignment**: it puts a value into a variable. Three `===` is called **strict equality**: it compares two values and answers `true` or `false`.

It's strict: the values must also be the same kind.

```js
5 === 5;          // true
"5" === 5;        // false: a string and a number
"Mia" === "mia";  // false: capital letters matter
```

You may also see `==`. It changes the values into the same kind first, so `"5" == 5` is `true`. That can hide mistakes, so `===` is the safer choice.

> **In short:** `=` puts a value in. `===` asks "exactly the same?"

---

## Decisions: `if` and `!`

```js
if (lives === 0) {
  gameOver = true;
}
```

In plain English: if `lives` is exactly 0, run the lines inside the curly brackets. If not, skip them. The question in the round brackets is called the **condition**.

The `!` sign means "not". It turns `true` into `false`, and `false` into `true`. Some other values also count as "no": `0`, an empty string `""`, `undefined` and `null` (another word for "nothing"). Almost all other values count as "yes". So `if (!text)` asks: "Is the text empty or missing?"

Two signs, `!!`, mean "not not". They turn any value into a plain `true` or `false`. So `!!user` is `true` when there's a user.

> **In short:** `if` runs lines only when its condition is true. `!text` means "no text". `!!` turns a value into `true` or `false`.

---

## Functions, arrows and callbacks

A **function** is a set of steps with a name. To use it is to *call* it, with round brackets:

```js
const double = (n) => n * 2;
double(21); // 42
```

In plain English: `double` takes one input, `n`, and gives back `n` times 2. Line 2 calls it with `21`. In code, `*` means "times".

The arrow `=>` makes this an **arrow function**. Read it as "gives". If the function has more steps, they go in curly brackets `{ }`. Then the word `return` gives back the answer and stops the function. You'll also see the older form, `function double(n) { return n * 2; }`. It does the same job.

Code can also hand a function to other code, which calls it later. This is called a **callback**. Think of a repair shop: "Call me when my phone is fixed." You don't wait at the counter. In [Take a web page apart and see what's inside](/lessons/what-a-web-page-is-made-of), `addEventListener("click", () => { ... })` hands over a callback. The browser calls it on each click.

> **In short:** a function is named steps, called with `( )`. `=>` makes an arrow function. A callback is a function that other code calls later.

---

## Waiting for slow work: `async` and `await`

Some work is slow, like saving to a **database**: the program that keeps your app's data. The lesson after this one, [Your app forgot everyone's messages overnight. Why?](/lessons/what-is-a-database), explains databases. JavaScript doesn't stop and wait by itself. The code must say when it needs the answer first.

```js
async function countMessages() {
  const messages = await db.getMessages();
  return messages.length;
}
```

In plain English:

1. **Line 1:** `async` marks a function that waits for slow work.
2. **Line 2:** ask the database for the messages. `await` means "wait here until they arrive".
3. **Line 3:** give back how many messages there are.

`db.getMessages` is a made-up name. `await` only works inside a function marked `async`.

> **In short:** `await` means "wait for this slow work, then continue". It works inside an `async` function.

---

## Express: `app`, `req` and `res`

Most server code in this course uses **Express**, a package for building web servers with Node.js. A package is code that other people wrote, which your app can use.

```js
app.get("/api/messages", (req, res) => {
  res.json(["Hi!", "Who has the homework?"]);
});
```

`app` is your server. Read line 1 as: "When a `GET` request arrives at `/api/messages`, call this function." The function is a callback, and it's called the **handler**. Express gives it two values:

| Code | Meaning |
|---|---|
| `req` | The request: everything the browser sent |
| `req.body.text` | The `text` property of the data the browser sent |
| `req.params.id` | For an address like `/api/messages/:id`, the part in place of `:id`, like `42` |
| `res` | The response: the answer that you send back |
| `res.json({ ok: true })` | Send this object back as JSON |
| `res.status(400).json(...)` | Set the status code to 400, then send JSON |

`400` means "Bad Request": the request was wrong. If the code sets no status code, the answer has `200` (OK). The names `req` and `res` are a habit that the Express documentation uses, so you'll see them almost everywhere.

An endpoint together with its handler is called a **route**.

> **In short:** `app.get` and `app.post` connect an endpoint to a handler. Together, they make a route. `req` is what came in. `res` is what you send back.

---

## Now read the whole route

Here's the code from the start again:

```js
app.post("/api/messages", async (req, res) => {
  const text = req.body.text;
  if (!text) {
    return res.status(400).json({ error: "The message is empty" });
  }
  await db.saveMessage(req.body.author, text);
  res.json({ ok: true });
});
```

![The first line of a route in five parts: app.post, the address, async, req and res, and the handler that Express calls for each request.](/diagrams/reading-javascript-1.svg)

1. **Line 1:** when a `POST` request arrives at `/api/messages`, call this handler. It's `async`, because it waits for the database.
2. **Line 2:** put the text that the browser sent into a variable `text`.
3. **Lines 3–4:** if there's no text, answer with status code 400 and an error in JSON. `return` stops the handler here.
4. **Line 6:** save the message with its author and text, and wait until the database is done.
5. **Line 7:** answer `{ "ok": true }`, with status code `200`.

> **In short:** a route reads `req`, does its work with `await`, and answers with `res`.

---

## How it goes wrong: four tiny mistakes

Each of these mistakes is one or two characters.

**One `=` instead of three.** `if (role = "admin")` doesn't compare. It puts `"admin"` into `role`. A string that isn't empty counts as "yes", so everyone gets in. It should be `===`.

**Counting from 1.** Code that wants the first result but uses `[1]` skips one. `[1]` is the second item.

**A missing `await`.** In `const messages = db.getMessages();` the code doesn't wait. `messages` holds a **promise**: a note that says "the answer comes later". It's like a receipt at a food counter. You can't eat the receipt, so the next lines break or show nothing.

**A missing `return`.**

```js
if (!text) {
  res.status(400).json({ error: "The message is empty" });
}
await db.saveMessage(req.body.author, text);
```

Without `return`, the handler continues after the error answer. It saves the empty message and tries to answer a second time. Node.js stops that with the error `Cannot set headers after they are sent to the client`. Headers are the extra labels on a response.

> **In short:** watch for `=` in an `if`, `[1]` for the first item, slow work without `await`, and an error answer without `return`.

---

## What good looks like: how to read code you don't understand

1. **Read the names first.** Names like `text`, `author` and `saveMessage` tell the story before you look at symbols.
2. **Find the start and the end.** What starts it, like `app.post`? What does it send back? Look at every `res.`.
3. **Follow each `if`.** What happens when it's true? And when it isn't?
4. **Check for `await`** before slow work, like database calls.
5. **Mark every line you don't understand.** These are your questions.
6. **Ask your AI to explain it line by line,** in plain English. Then ask "what if" questions: "What if the text is empty?"

Your AI can be wrong too. If its answer doesn't match what the app does, trust the test.

> **Go deeper:** [The AI wrote 500 lines. How do you know they're safe?](/lessons/reading-code-you-didnt-write) (Level 3) shows how to review bigger pieces of code.

> **In short:** read the names, find the start and the end, follow each `if`, and ask about every line you don't understand.

---

## Try it yourself

Open the Console in Chrome: **Ctrl+Shift+J** on Windows, or **Cmd+Option+J** on Mac. Type each line and press Enter. It only runs in your own tab. When you make a variable, the Console shows `undefined`. That's normal.

```js
const pets = ["cat", "dog", "fish"];
pets[0]
pets[3]
"5" === 5
`I have ${pets.length} pets`
pets = []
```

You should see cat, then `undefined`, then `false`, then the text I have 3 pets. The last line gives a red `TypeError: Assignment to constant variable`, because a `const` can't get a new value.

Now try `"5" == 5`, `!!""` and `!!"hi"`. Can you explain each answer? If the Console says a name "has already been declared", reload the page.

---

## Takeaways

**Key terms**

- **Variable:** a name for a value. `const` can't get a new value, `let` can.
- **String:** text in quotes. A **template literal** uses backticks and `${...}`.
- **Array:** a list in `[ ]`. The first item is at index `0`.
- **Object:** details in `{ }`, read with a dot, like `player.score`.
- **Strict equality (`===`):** "exactly the same, and the same kind?"
- **Function:** named steps. An **arrow function** uses `=>`.
- **Callback:** a function that other code calls later.
- **`async` and `await`:** wait for slow work to finish.
- **`req` and `res`:** the request that came in, and the response you send back.

**Red flags in AI-written code**

- One `=` inside an `if`.
- `[1]` where the code wants the first item.
- A database call without `await`.
- An error answer, like `res.status(400)`, with no `return`.

**Ask your AI**

- *"Explain this code line by line, in plain English. I'm a beginner: [paste the code]"*
- *"In this route, what happens when the request has no text? Which lines run?"*
- *"Does this code have an `=` inside an `if`, a missing `await` or a missing `return`?"*

---

<details>
<summary><strong>Going deeper</strong> (optional, for readers who want more detail)</summary>

**More symbols that you'll meet soon.**

- `const { text } = req.body;` is called **destructuring**. It means the same as `const text = req.body.text;`. It's a short way to take properties out of an object.
- `{ ...req.body }` is called **spread syntax**. It copies every property of `req.body` into a new object. [Can strangers read your whole database? Check in 5 minutes](/lessons/never-trust-the-browser) shows why that can be dangerous.
- `players.find((p) => p.name === "Mia")` gives the first item for which the callback answers `true`. If no item matches, it gives `undefined`.

**Why `req.body` can be `undefined`.** Express doesn't read the request's body by default. The app must turn that on, usually with the line `app.use(express.json());`. If your AI's code reads `req.body` and gets `undefined`, check for that line.

**`const` and objects.** A `const` object can still get new property values, like `player.score = 130`. Only the whole variable can't be replaced.

**What happens when slow work fails.** A database can be down. Then the `await` line fails with an error. Code catches errors like this with `try { ... } catch (err) { ... }`. [Your error page showed your database details to everyone](/lessons/handling-errors) explains how to handle them well.

**`async` functions always give back a promise.** Even if the function returns a plain number, the caller gets a promise for that number. That's why the caller needs `await` too.

</details>

## References

- [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const): MDN Web Docs. A `const` can't be reassigned, it gives a `TypeError` if code tries, and the properties of a `const` object can still change.
- [Template literals (Template strings)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals): MDN Web Docs. Template literals use backticks, and `${expression}` puts a value into the string.
- [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array): MDN Web Docs. Arrays are zero-indexed: the first item is at index 0 and the last at `length - 1`.
- [Strict equality (===)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality): MDN Web Docs. `===` treats values of different types as different, so `"3" === 3` is `false`, while `==` converts types first.
- [Logical NOT (!)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT): MDN Web Docs. What `!` does, the values that count as false, and `!!` to turn any value into a boolean.
- [Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions): MDN Web Docs. The short `=>` form of a function, and when it needs curly brackets and `return`.
- [Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function): MDN Web Docs. A callback is a function passed into another function, which then calls it.
- [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await): MDN Web Docs. `await` pauses an `async` function until a promise settles, and works only inside `async` functions or at the top level of a module.
- [Basic routing](https://expressjs.com/en/starter/basic-routing.html): Express. Routes have the shape `app.METHOD(PATH, HANDLER)`, and the handler runs when a request matches the route.
- [Request](https://expressjs.com/en/5x/api/request/): Express 5.x API Reference. `req` is the request by convention, `req.body` is `undefined` until the app uses `express.json()`, and what `req.params` holds.
- [Response](https://expressjs.com/en/5x/api/response/): Express 5.x API Reference. `res` is the response by convention, `res.status()` sets the status code and can be chained, and `res.json()` sends JSON.
- [Errors: ERR_HTTP_HEADERS_SENT](https://nodejs.org/api/errors.html#err_http_headers_sent): Node.js documentation. The error when code adds headers after they were already sent. The message text is defined in Node's source file `lib/internal/errors.js`.
