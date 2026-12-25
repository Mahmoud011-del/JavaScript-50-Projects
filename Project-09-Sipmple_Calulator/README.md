# Simple Calculator

A responsive calculator built with **HTML, CSS, and vanilla JavaScript**. This project was created as a beginner-friendly exercise to practice DOM manipulation, event listeners, variables, loops, conditional statements, and basic arithmetic operations.

## Preview

The calculator uses a dark neumorphic interface with a green display and a responsive layout for smaller screens.

## Features

- Perform addition (`+`), subtraction (`-`), multiplication (`×`), and division (`÷`).
- Calculate the remainder using the `%` operator.
- Display the entered expression before calculating the result.
- Format numeric results to two decimal places.
- Clear the calculator using the **AC** button.
- Remove the last entered character using the **Backspace** button.
- Enter numbers using the digit buttons, including `00` and the decimal-point button.
- Responsive layout for desktop, tablet, and mobile screens.

## Technologies Used

- **HTML5** – calculator structure and buttons.
- **CSS3** – layout, styling, neumorphic effects, and responsive media queries.
- **JavaScript (Vanilla)** – DOM selection, click event listeners, input handling, and calculations.
- **Font Awesome** – calculator icons.
- **Google Fonts (Poppins)** – typography.

## Project Structure

```text
Simple-Calculator/
│
├── index.html
├── README.md
└── src/
    ├── main.css
    └── script.js
```

## How to Run

1. Download or clone the project.
2. Open the project folder in your code editor.
3. Open `index.html` in your browser.

You can also use the **Live Server** extension in Visual Studio Code to run the project locally.

> Font Awesome and Google Fonts are loaded through external CDNs, so an internet connection is required for those fonts and icons to load.

## How It Works

The JavaScript code stores the values needed for a calculation in separate variables:

- `firstNumber` – stores the first operand.
- `operator` – stores the selected arithmetic operator.
- `secondNumber` – stores the second operand.
- `result` – stores the calculation result.

The calculator listens for clicks on number and operator buttons. When the user clicks the equals button, a `switch` statement selects and performs the requested operation, then displays the result.

## Current Implementation Notes

- The `%` button currently performs the **remainder (modulo)** operation. It does not calculate a percentage of a number.
- Numeric results are formatted to two decimal places using `toFixed(2)`.
- Input validation and some calculator behaviors are still basic. For example, handling division by zero alongside result formatting, repeated operators, and invalid decimal input can be improved in a future update.

## Future Improvements

- Improve input validation for decimal numbers and repeated operators.
- Handle division by zero without a JavaScript error.
- Make Backspace update the stored calculation values as well as the display.
- Implement percentage calculations separately from the modulo operation.
- Support continuing calculations from the previous result.

---

**Purpose:** Practice and strengthen fundamental JavaScript skills through a small interactive project.
