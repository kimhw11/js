const quotes = [
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    quote: "Don't count the days, make the days count.",
    author: "Muhammad Ali",
  },
  {
    quote: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
  },
  {
    quote: "The only way to have a friend is to be one.",
    author: "Ralph Waldo Emerson",
  },
  {
    quote: "If you want to be happy, be.",
    author: "Leo Tolstoy",
  },
  {
    quote: "Every moment is a fresh beginning.",
    author: "T.S. Eliot",
  },
  {
    quote: "Dream big and dare to fail.",
    author: "Norman Vaughan",
  },
  {
    quote: "Life is either a daring adventure or nothing at all.",
    author: "Helen Keller",
  },
  {
    quote: "No pressure, no diamonds.",
    author: "Mary Kay Ash",
  },
  {
    quote: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
  },
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const Tquotes = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = Tquotes.quote;
author.innerText = Tquotes.author;
