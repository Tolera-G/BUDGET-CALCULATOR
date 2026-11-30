# Budget Calculator

A simple web app that takes a monthly income and a few expenses, then shows the total spending, the money left over, and whether you are within budget.

![Budget Calculator screenshot](assets/screenshot.png)

> **Live demo:** _add your GitHub Pages link here if you deploy it_

## Features

- Enter a monthly income and four expense categories: rent, food, transport and other.
- Instantly see total expenses and the remaining balance, formatted to two decimal places.
- A colour-coded status:
  - **Within budget** (green): income is higher than expenses.
  - **Budget fully used** (amber): expenses exactly equal income.
  - **Over budget** (red): expenses are higher than income.
- Input validation with a clear message. Empty fields, text instead of numbers and negative amounts are rejected.
- Responsive layout that works on narrow screens.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript (no libraries or frameworks)

## How to run it

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/budget-calculator.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**
   (or simply open `index.html` in any modern browser).

No installation or build step is required.

## Project structure

```
budget-calculator/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── screenshot.png
├── README.md
└── .gitignore
```

## How it works

The JavaScript is organised into small functions that each do one job:

| Function | Purpose |
| --- | --- |
| `calculateTotal()` | Adds up the four expenses |
| `calculateBalance()` | Subtracts total expenses from income |
| `getStatus()` / `getStatusClass()` | Decide the status text and its colour class |
| `readAmount()` | Reads an input, trims it, converts it to a number and validates it |
| `showResults()` / `showError()` | Update the page |
| `handleCalculate()` | Runs on button click and connects everything together |

The calculation functions only take values and return results. They never touch the page, which keeps them easy to test and reuse.

## Input rules

- Every field is required.
- Values must be valid, non-negative numbers (decimals are allowed).
- An income of `0` is accepted. If all expenses are also `0`, the status is "Budget fully used".

## What I learned

- How a script runs in the browser and why it is linked with `defer`.
- Variables, data types, and why input values are always strings until converted.
- Comparing values safely with `===`, and handling `NaN` with `Number.isNaN()`.
- Writing small functions that return values instead of printing them.
- Selecting elements, listening for clicks and updating the page with `textContent` and `classList`.
- Testing edge cases: empty input, invalid text, exact equality and decimals.

## Known limits and future improvements

- One general error message is shown instead of pointing to the specific field.
- No currency symbol or custom expense categories yet.
- Results are calculated only when the button is clicked, not live as you type.

## Author

Built as Project 1 of a 30-day JavaScript learning journey.
**<Your Name>**, [GitHub](https://github.com/<your-username>)