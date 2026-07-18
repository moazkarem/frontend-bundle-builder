# Bundle Builder

A React-based multi-step bundle builder prototype built as a frontend take-home assignment.

The application allows users to build a custom security system through a guided workflow while displaying a live order summary that stays synchronized with every selection.

## Features

- Multi-step accordion bundle builder
- Live review panel
- Product variant selection
- Independent quantity management for each variant
- Synchronized quantity controls between builder and review panel
- Dynamic pricing and total calculation
- Selected products grouped by category
- Local persistence using Local Storage
- Responsive design
- Data-driven UI powered by JSON

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

## Project Structure

```
src
├── components
├── data
├── hooks
├── types
├── assets
└── utils
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Functionality

### Bundle Builder

- Four-step accordion workflow
- Expand/collapse behavior
- Selected item counter
- Next step navigation

### Product Cards

- Product image
- Discount badge
- Product information
- Variant selector
- Quantity stepper
- Dynamic pricing
- Selected state

### Review Panel

- Live synchronization
- Quantity editing
- Grouped products
- Shipping section
- Total calculation
- Savings display
- Checkout action

### Variant Behavior

Each product variant maintains its own quantity.

Example:

- White Camera → Qty: 2
- Black Camera → Qty: 1

Switching between variants does not overwrite the quantity of another variant.



## Design

The implementation follows the provided Figma design as closely as possible while maintaining responsive behavior across different screen sizes.

## Notes

- Product data is rendered from a local JSON source.
- Components are designed to be reusable and maintainable.
- Shared UI components are used to minimize duplication.
- State is managed using React hooks.

## Author

**Moaz Karem**
Frontend Developer

GitHub: https://github.com/moazkarem