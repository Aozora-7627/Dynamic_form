# Dynamic Form & Live State Inspector

An interactive, single-page **Dynamic Web Form** built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript (ES6+)** for a Web Technologies course assignment. It demonstrates real-time DOM manipulation, conditional field rendering, dynamic input array management, and live JSON state synchronization.

## demo/preview

<img width="872" height="441" alt="Screenshot 2026-11-14 140136" src="https://github.com/user-attachments/assets/997b5445-2530-4ea1-8ede-3d76ae3b2105" />


## Features

- **Conditional Field Visibility:** Dynamically reveals or hides the **Company Name** input field (and updates its `required` validation state) when selecting **Employed Professional** under *Occupation Type*.
- **Dynamic Add & Remove Input Rows:** Allows users to append new **Skills / Technologies** fields on the fly using `document.createElement()` and delete rows cleanly while enforcing at least one active input.
- **Live DOM & JSON State Inspector:** Tracks active DOM nodes (conditional visibility, skill row count, and total active inputs) and updates a formatted JSON payload on every keystroke or selection change.
- **Formatted Submission Output:** Intercepts form submission via `event.preventDefault()` to render a structured summary card with extracted values and skill badges without reloading the page.
- **Quick Demo Utilities:** Includes **Auto-Fill Sample** and **Reset Form** buttons for instant testing and demonstration.

## Tech Stack

- **HTML5:** Semantic `<header>`, `<main>`, and `<section>` structure with native form validation
- **CSS3 & Tailwind CSS:** Responsive two-column grid layout, custom dark-mode palette, and smooth reveal animations
- **JavaScript (ES6+):** DOM node creation/removal, event listeners (`onchange`, `oninput`, `onsubmit`), and JSON serialization

## Project Structure

```text
dynamic-form-demo/
├── dynamic_form_demo.html   # Complete self-contained application (HTML, CSS, and JS)
└── README.md                # Project documentation
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/dynamic-form-demo.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd dynamic-form-demo
   ```
3. **Run the application:**
   Open `dynamic_form_demo.html` directly in any modern web browser (no build tools or server setup required).

## Core Concepts Demonstrated

- **Event-Driven UI Updates:** Using `onchange` and `oninput` handlers to keep UI state and data models synchronized.
- **Programmatic DOM Manipulation:** Creating and removing input groups dynamically without duplicating static HTML markup.
- **Batch Input Extraction:** Querying dynamic node lists (`document.querySelectorAll`) and mapping values into clean arrays for JSON serialization.
