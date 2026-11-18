# Business Requirements Document (BRD)

## Project 07/50 — Temperature Converter

**Document Version:** 1.0
**Project Type:** Frontend Web Application
**Project Level:** Beginner
**Primary Technology:** HTML5, CSS3, JavaScript (Vanilla JS)
**Status:** Ready for Development

---

## 1. Project Overview

### 1.1 Project Description

Temperature Converter is a web-based application that allows users to convert temperature values between three different temperature units:

- Celsius (°C)
- Fahrenheit (°F)
- Kelvin (K)

The application provides a simple and user-friendly interface where users can enter a temperature, select the original unit, select the target unit, and receive the converted result.

### 1.2 Project Purpose

The purpose of this project is to provide an easy and accurate temperature conversion tool while practicing fundamental JavaScript concepts and DOM manipulation.

## 2. Project Objectives

The main objectives are:

1. Allow users to convert temperatures between Celsius, Fahrenheit, and Kelvin.
2. Perform accurate mathematical calculations.
3. Provide a simple and responsive user interface.
4. Validate user input and prevent invalid temperature values.
5. Display conversion results clearly.
6. Practice JavaScript fundamentals through a practical project.

## 3. Target Users

- Students.
- Teachers.
- People who need quick temperature conversions.
- General users interested in converting temperature units.

## 4. Functional Requirements

### FR-01: Temperature Input

The system shall allow users to enter a numerical temperature value.

**Requirements:**

- Accept positive and negative decimal numbers where physically valid.
- Reject empty input.
- Reject non-numeric values.

### FR-02: Source Temperature Selection

The system shall provide a dropdown menu containing:

- Celsius (°C)
- Fahrenheit (°F)
- Kelvin (K)

### FR-03: Target Temperature Selection

The system shall provide another dropdown menu containing the same three temperature units.

### FR-04: Temperature Conversion

The system shall convert the entered temperature from the selected source unit to the selected target unit.

The application must support all six conversion combinations:

| From       | To         |
| ---------- | ---------- |
| Celsius    | Fahrenheit |
| Fahrenheit | Celsius    |
| Celsius    | Kelvin     |
| Kelvin     | Celsius    |
| Fahrenheit | Kelvin     |
| Kelvin     | Fahrenheit |

### FR-05: Conversion Button

The system shall provide a Convert button.

When clicked, the application shall:

1. Read the entered temperature.
2. Read the selected source unit.
3. Read the selected target unit.
4. Validate the input.
5. Perform the appropriate conversion.
6. Display the result.

### FR-06: Result Display

The application shall display:

- Converted numerical value.
- Target temperature unit.
- A clear result section.

The result should be displayed with a maximum of two decimal places.

### FR-07: Same Unit Conversion

If the user selects the same source and target units, the application shall return the original temperature without changing its value.

## 5. Business Rules

The following mathematical formulas must be implemented.

**Celsius to Fahrenheit**
F = (C × 9/5) + 32

**Fahrenheit to Celsius**
C = (F − 32) × 5/9

**Celsius to Kelvin**
K = C + 273.15

**Kelvin to Celsius**
C = K − 273.15

**Fahrenheit to Kelvin**
K = (F − 32) × 5/9 + 273.15

**Kelvin to Fahrenheit**
F = (K − 273.15) × 9/5 + 32

## 6. Input Validation & Error Handling

The application must handle the following cases:

| Scenario                        | Expected Behavior         |
| ------------------------------- | ------------------------- |
| Empty input                     | Display an error message  |
| Invalid input                   | Display an error message  |
| Temperature below absolute zero | Reject the input          |
| Valid positive temperature      | Perform conversion        |
| Valid negative temperature      | Perform conversion        |
| Decimal temperature             | Perform conversion        |
| Same source and target units    | Return the original value |

**Important Business Rule:**

The lowest physically valid temperatures are:

- Celsius: -273.15°C
- Fahrenheit: -459.67°F
- Kelvin: 0 K

Values below these limits must not be accepted.

## 7. Non-Functional Requirements

### NFR-01: Usability

The interface should be simple and easy to understand.

### NFR-02: Performance

Conversions should happen immediately after clicking the Convert button.

### NFR-03: Responsiveness

The application should work on:

- Desktop computers.
- Tablets.
- Mobile phones.

### NFR-04: Accuracy

The application must use the correct mathematical conversion formulas.

### NFR-05: Compatibility

The application should work on modern browsers, including Chrome, Firefox, and Edge.

## 8. UI/UX Requirements

The interface should contain:

1. Application title: Temperature Converter.
2. Short description.
3. Temperature input field.
4. Source unit dropdown.
5. Target unit dropdown.
6. Convert button.
7. Result display section.
8. Error message area.

### Design Guidelines

- Modern and clean interface.
- Centered calculator card.
- Consistent spacing.
- Clear typography.
- Proper input and button styling.
- Responsive layout.
- Visually distinguishable result and error messages.

## 9. Project Scope

### In Scope

- HTML structure.
- CSS styling.
- JavaScript conversion logic.
- Three temperature units.
- Six conversion combinations.
- Input validation.
- Error handling.
- Responsive design.

### Out of Scope

- Backend development.
- Database integration.
- User authentication.
- Conversion history.
- External APIs.
- User accounts.
- Advanced analytics.

## 10. Technical Requirements

### HTML

- Semantic HTML elements.
- Input elements.
- Select elements.
- Button element.
- Result display element.

### CSS

- Flexbox or Grid.
- Responsive design.
- Modern styling.
- Hover and focus states.

### JavaScript

The developer should use and understand:

- Variables (`let`, `const`).
- DOM Selection (`querySelector`).
- Event Handling (`addEventListener`).
- Input Values (`value`).
- Number Conversion (`Number()`).
- Conditional Statements (`if / else if / else`).
- Arithmetic Operators.
- DOM Manipulation (`textContent`).
- Number Formatting (`toFixed()`).

## 11. Acceptance Criteria

The project will be considered complete when all the following conditions are satisfied:

- [ ] Users can enter a temperature.
- [ ] Users can select the source unit.
- [ ] Users can select the target unit.
- [ ] All six conversion combinations work correctly.
- [ ] The Convert button performs the conversion.
- [ ] Results display correctly.
- [ ] Empty inputs are handled.
- [ ] Invalid temperatures are rejected.
- [ ] Decimal values are supported.
- [ ] Same-unit conversions work correctly.
- [ ] The interface is responsive.
- [ ] No JavaScript errors appear during normal usage.

## 12. Project Deliverables

The developer must deliver:

1. `index.html` — Application structure.
2. `style.css` — Application styling.
3. `script.js` — Conversion logic and validation.
4. `README.md` — Project description and instructions.
5. GitHub repository containing the completed project.

## 13. Project Success Definition

The project is successful when users can accurately convert temperatures between Celsius, Fahrenheit, and Kelvin through a simple, responsive, and error-free interface.

**Project Tagline:** Convert Temperatures. Simply & Accurately.

**End of Document**
