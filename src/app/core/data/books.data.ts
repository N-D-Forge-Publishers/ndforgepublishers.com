import { Book } from '../models/book.model';

/**
 * THE CATALOG
 * ------------
 * This array is the entire book list for the site. To publish a new title,
 * copy one of the objects below, change every field, and give it a unique
 * `slug`. It will automatically appear:
 *   - on the Home page catalog grid
 *   - at its own page, /books/<slug>
 * Set `featured: true` to also show it in the Home page's top row.
 * No other file needs to change.
 */
export const BOOKS: Book[] = [
  {
    slug: 'understanding-angular',
    title: 'Understanding Angular: A Complete Guide to the Angular Framework',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-08-17',
    price: '$10.00',
    synopsis:
      'A deep, first-principles tour of modern Angular — Signals, standalone components, control flow, @defer, and the Ivy engine underneath.',
    description:
      "Angular has evolved dramatically. With standalone components, fine-grained Signals, modern control flow (@if, @for, @switch), and deferred loading (@defer), the framework is leaner, faster, and more expressive than ever. But when applications scale, memory leaks emerge, or performance drops, surface-level syntax isn't enough. Understanding Angular dissects the framework's memory models, compilation passes, reactive dependency graphs, and view reconciliation from first principles: the Ivy runtime's TView, LView, and TNode structures; Signals versus Zone.js change detection; custom attribute and structural directives (including building your own *ngFor); ViewContainerRef, TemplateRef, and multi-slot content projection; modern signal queries; and production hardening with OnPush and runOutsideAngular. Written for intermediate-to-advanced Angular developers, frontend architects, and TypeScript engineers.",
    asin: 'B0HFKMFZ18',
    pages: 1056,
    formats: ['Kindle', 'Paperback'],
    featured: true,
    image: 'angular',
    amazonUrl: 'https://www.amazon.com/dp/B0HFKMFZ18',
  },
  {
    slug: 'understanding-react',
    title: 'Understanding React: A Clear, Practical Guide to Building Modern Web Applications',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-08-07',
    price: '$5.00',
    synopsis:
      'Build real intuition for how React works — components, state and props, Hooks, and data flow — and start thinking like a senior React engineer.',
    description:
      "React powers the world's most responsive websites and applications, but learning it often feels like navigating a maze of setup tools, complex state models, and abstract patterns. Understanding React cuts through the noise with a clear blueprint of how React actually works under the hood. Rather than snippets to copy, it builds your core intuition: the component mindset, state and props and unidirectional data flow, a deep dive into Hooks well beyond useState and useEffect, connecting to external APIs and handling asynchronous data, rendering performance, and clean, production-ready patterns. For developers stepping into front-end frameworks for the first time and intermediate coders looking to solidify their mental model.",
    asin: 'B0H1LHJRQK',
    pages: 754,
    formats: ['Kindle', 'Paperback'],
    featured: true,
    image: 'react',
    amazonUrl: 'https://www.amazon.com/dp/B0H1LHJRQK',
  },
  {
    slug: 'understanding-javascript',
    title: 'Understanding JavaScript',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-12-09',
    price: '$5.00',
    synopsis:
      'Master the mechanics of JavaScript by following the ECMAScript specification step by step — values, scope, closures, the event loop, and more.',
    description:
      'JavaScript powers the modern web, but truly understanding how it works beneath the surface is what separates developers who copy and paste from developers who know exactly what their code will do. Understanding JavaScript takes you inside the language by following the ECMAScript specification step by step, with clear diagrams and examples you can run and verify yourself: values and memory (and why "primitives on the stack" is a myth), scope, hoisting, the temporal dead zone, closures, currying, and memoization, callbacks, promises, async/await, and the event loop, prototypes, private class fields, and coercion puzzles like [] + [], and the DOM, events, and professional tooling. Every chapter opens with learning objectives and closes with a summary and exercises. Written for self-taught developers, computer science students, and experienced engineers who want solid fundamentals.',
    asin: 'B0HVBV8BFW',
    pages: 1040,
    formats: ['Kindle'],
    featured: true,
    image: 'javascript',
    amazonUrl: 'https://www.amazon.com/dp/B0HVBV8BFW',
  },
  {
    slug: 'understanding-javascript-volume-1',
    title: 'Understanding JavaScript: Volume 1 (Parts I–III, Chapters 1–29)',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-12-09',
    price: '$17.00',
    synopsis:
      'The first print volume of Understanding JavaScript, covering Parts I–III and chapters 1–29.',
    description:
      'Volume 1 of the print edition of Understanding JavaScript, covering Parts I–III (chapters 1–29). The book takes you inside the language by following the ECMAScript specification step by step, with clear diagrams and runnable examples: values and memory, references, copying, and equality; scope, hoisting, the temporal dead zone, closures, currying, memoization, and pure functions; and the mechanics behind typeof, delete, destructuring, prototypes, and private class fields. Every chapter opens with learning objectives and closes with a summary and exercises, from quick checks to debugging challenges.',
    isbn: '979-8150471467',
    pages: 541,
    formats: ['Hardcover', 'Paperback'],
    image: 'javascript',
    amazonUrl: 'https://www.amazon.com/dp/B0HVCW54GZ',
  },
  {
    slug: 'understanding-javascript-volume-2',
    title: 'Understanding JavaScript: Volume 2 (Chapters 30–54, Glossary and Index)',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-12-09',
    price: '$15.81',
    synopsis:
      'The second print volume of Understanding JavaScript, covering chapters 30–54 plus the glossary and index.',
    description:
      'Volume 2 of the print edition of Understanding JavaScript, covering chapters 30–54 with the full glossary and index. Following the ECMAScript specification step by step, it continues into asynchronous JavaScript — callbacks, promises, async/await, and how the event loop schedules tasks and microtasks — and on to the browser: the DOM, events, and the tools and practices professionals rely on. Every chapter opens with learning objectives and closes with a summary and exercises, from quick checks to debugging challenges.',
    isbn: '979-8150472020',
    pages: 499,
    formats: ['Hardcover', 'Paperback'],
    image: 'javascript',
    amazonUrl: 'https://www.amazon.com/dp/B0HVD1TD5Z',
  },
  {
    slug: 'array-methods-in-javascript',
    title: 'Array Methods in JavaScript: Mastering Data Transformations, Custom Implementations, and Clean Code',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-07-10',
    price: '$9.00',
    synopsis:
      'Part of the Array Series: a structural deep dive into 30+ array methods, rebuilding each one from scratch to show how JavaScript engines really work.',
    description:
      "Most developers use map, filter, and reduce daily without understanding their memory footprint, computational complexity, or internal execution strategy. Array Methods in JavaScript is not an API reference — it is a structural deep dive into the ECMAScript specification. You'll build your own implementation of every major array method to reveal how engines like V8 and SpiderMonkey process data: granular analysis of over 30 methods, from push, pop, and shift to reduce, reduceRight, and flatMap; a clear ledger of which methods mutate in place and which don't; architectural case studies, including how Angular uses internal array pipelines; and the modern change-by-copy methods toSorted, toReversed, toSpliced, and with. For software engineers and systems designers who want authoritative control over their language.",
    asin: 'B0H8DFNTBX',
    pages: 394,
    formats: ['Kindle'],
    image: 'array_methods',
    amazonUrl: 'https://www.amazon.com/dp/B0H8DFNTBX',
  },
  {
    slug: 'mathematics-of-neural-network-back-propagation',
    title: 'Mathematics of Neural Network Back-propagation',
    author: 'Nnamdi Chidume',
    genre: 'Non Fiction',
    year: 2026,
    datePublished: '2026-11-17',
    price: '$9.00',
    synopsis:
      'A gentle, step-by-step textbook that follows one small neural network through every calculation — if you can use a calculator, you can check every line.',
    description:
      'This book explains how a neural network calculates an answer and how it learns from its mistakes, using nothing more than multiplication, addition, and a few rules explained along the way. Part I builds the mathematical foundation: functions, linear algebra (scalars, vectors, matrices, and the affine transformation inside every layer), differential calculus, and the chain rule. Part II puts those tools to work on a single small network with two inputs, two hidden layers, and one output — following it forward to a prediction, running back-propagation by hand, adding activation functions and biases, and finally giving the network a memory to show how learning reaches back through time. Every chapter uses the same network and starting numbers, and nothing is hidden behind "it can be shown that". Written from five one-page hand-drawn notes, with every number recomputed and checked, and a plain-language glossary at the end.',
    asin: 'B0HS2CR19V',
    pages: 323,
    formats: ['Kindle', 'Paperback'],
    featured: true,
    image: 'neural_network',
    amazonUrl: 'https://www.amazon.com/dp/B0HS2CR19V',
  },
  // {
  //   slug: 'the-quiet-furnace',
  //   title: 'The Quiet Furnace',
  //   author: 'Mira Ashworth',
  //   genre: 'Literary Fiction',
  //   year: 2025,
  //   price: '$24.00',
  //   synopsis:
  //     'A foundry town empties out over one long winter, and the family that owns it has to decide what, if anything, is worth keeping.',
  //   description:
  //     'When the last furnace at Kesler Iron goes cold, three generations of the Kesler family are forced back under one roof for the first time in a decade. Told across a single winter and narrated in turns by a daughter who left, a father who stayed, and a grandmother who remembers when the town had a reason to exist, The Quiet Furnace is a patient, unsentimental novel about what a place owes the people who built it — and what they owe it back.',
  //   isbn: '978-1-64872-101-4',
  //   pages: 328,
  //   formats: ['Hardcover', 'Paperback', 'E-book'],
  //   featured: true,
  // },
  // {
  //   slug: 'salt-and-iron',
  //   title: 'Salt and Iron',
  //   author: 'Callum Reyes',
  //   genre: 'Historical Fiction',
  //   year: 2024,
  //   price: '$27.50',
  //   synopsis:
  //     'A blacksmith and a salt merchant build an unlikely partnership on a contested 17th-century coastline.',
  //   description:
  //     'Along a stretch of coast claimed by three competing crowns, a blacksmith exiled for his politics and a salt merchant hiding a debt she cannot repay strike a bargain that will either save both their households or ruin them completely. Drawing on years of archival research, Salt and Iron reconstructs the working life of a period rarely written about from the trades up rather than the throne down.',
  //   isbn: '978-1-64872-102-1',
  //   pages: 412,
  //   formats: ['Hardcover', 'Paperback', 'E-book', 'Audiobook'],
  //   featured: true,
  // },
  // {
  //   slug: 'autumn-ledger',
  //   title: 'Autumn Ledger',
  //   author: 'Priya Natarajan',
  //   genre: 'Poetry',
  //   year: 2025,
  //   price: '$18.00',
  //   synopsis:
  //     "A debut collection that keeps accounts — of harvests, of debts, of a mother's hands — in short, exact lines.",
  //   description:
  //     "Autumn Ledger arrives in four sections, each structured like an entry in a household book: what came in, what went out, what was owed, what was forgiven. Natarajan writes in short, unadorned lines that build, poem by poem, into a record of a family's working year. Widely circulated in journals before this debut, her work has been praised for its restraint and its precision.",
  //   isbn: '978-1-64872-103-8',
  //   pages: 96,
  //   formats: ['Paperback', 'E-book'],
  //   featured: true,
  // },
  // {
  //   slug: 'the-long-apprenticeship',
  //   title: 'The Long Apprenticeship',
  //   author: 'Daniel Okafor',
  //   genre: 'Memoir',
  //   year: 2023,
  //   price: '$26.00',
  //   synopsis:
  //     'Fifteen years learning a trade from a master who almost never spoke — and what silence taught him anyway.',
  //   description:
  //     'Daniel Okafor spent his twenties and thirties apprenticed to a furniture maker who believed a tool explained more than a sentence ever could. The Long Apprenticeship is his account of that education: the failures, the years of repetition, and the slow realization that patience was the actual subject being taught. It is a memoir about work, mentorship, and the kind of knowledge that only comes from doing something badly for a very long time.',
  //   isbn: '978-1-64872-104-5',
  //   pages: 256,
  //   formats: ['Hardcover', 'E-book', 'Audiobook'],
  // },
  // {
  //   slug: 'nine-doors-north',
  //   title: 'Nine Doors North',
  //   author: 'Elin Vasko',
  //   genre: 'Thriller',
  //   year: 2025,
  //   price: '$22.00',
  //   synopsis:
  //     "A locksmith who never asks questions finally asks one — and every door she's ever opened becomes a liability.",
  //   description:
  //     "For nine years, Ren Kovacs has made a good, quiet living opening doors for people who pay her not to ask why. When a routine job turns up a body, the questions she's spent a career avoiding become impossible to put off. Nine Doors North moves between nine break-ins, each one narrowing the list of people Ren can still trust — including, increasingly, herself.",
  //   isbn: '978-1-64872-105-2',
  //   pages: 344,
  //   formats: ['Hardcover', 'Paperback', 'E-book', 'Audiobook'],
  //   featured: true,
  // },
  // {
  //   slug: 'the-cartographers-debt',
  //   title: "The Cartographer's Debt",
  //   author: 'Soo-Min Park',
  //   genre: 'Literary Fiction',
  //   year: 2022,
  //   price: '$25.00',
  //   synopsis:
  //     'A mapmaker is commissioned to survey a border that both governments deny exists.',
  //   description:
  //     "Hired by two governments who each insist the other doesn't know the job is happening, a mapmaker spends a season surveying a mountain border that appears on no official document. The Cartographer's Debt is a spare, exact novel about the lines we draw to make land — and each other — legible, and what gets lost in the act of drawing them.",
  //   isbn: '978-1-64872-106-9',
  //   pages: 288,
  //   formats: ['Paperback', 'E-book'],
  // },
  // {
  //   slug: 'under-a-working-sky',
  //   title: 'Under a Working Sky',
  //   author: 'Thomas Grieve',
  //   genre: 'Essays',
  //   year: 2024,
  //   price: '$23.50',
  //   synopsis:
  //     'Twelve essays on trades, tools, and the disappearing vocabulary of physical work.',
  //   description:
  //     'From a shift on a fishing boat to a week shadowing a glassblower, Under a Working Sky collects twelve essays written from inside jobs that are rarely written about with any care. Grieve is less interested in nostalgia than in precision: what a trade actually requires, in the body and in the head, and what is lost when that knowledge has nowhere left to be passed on.',
  //   isbn: '978-1-64872-107-6',
  //   pages: 232,
  //   formats: ['Paperback', 'E-book'],
  // },
  // {
  //   slug: 'the-tempering',
  //   title: 'The Tempering',
  //   author: 'Adaeze Chukwu',
  //   genre: 'Literary Fiction',
  //   year: 2023,
  //   price: '$24.50',
  //   synopsis:
  //     "Three former classmates, one inherited workshop, and a year to decide who it actually belongs to.",
  //   description:
  //     "When a metalworking studio is left jointly to three people who haven't spoken since school, the terms of the will require them to run it together for a year before selling. The Tempering follows that year in alternating voices, as old resentments are worked over like the studio's own materials — heated, hammered, and, slowly, reshaped into something none of them expected to keep.",
  //   isbn: '978-1-64872-108-3',
  //   pages: 302,
  //   formats: ['Hardcover', 'Paperback', 'E-book'],
  // },
];
