# Library App

A responsive and interactive web application designed to track and manage personal reading collections. This project emphasizes object-oriented JavaScript design patterns, dynamic DOM manipulation, modal dialog states, and clean CSS grid layouts.

Part of [The Odin Project](https://www.theodinproject.com/) (JavaScript Course).

## 📷 Preview

![Project Preview](img/template.png)

| **Live Demo:** [View Live Site](https://janf1997-sys.github.io/odin-library/) |

## 🛠️ Features & Learning Goals

- **Object-Oriented Architecture:**
  - Book object constructors / ES6 classes encapsulation.

  - Prototype inheritance or class methods for toggling read status without mutating state directly.

- **Dynamic DOM Manipulation & State Handling:**
  - Modular rendering logic syncing an in-memory array (`myLibrary`) with the browser DOM.

  - Event delegation and `data-attribute` binding to link rendered cards with their corresponding objects.

  - Non-destructive removal of items and real-time status updates.

- **Modern Form Controls & Modals:**
  - Clean UI leveraging native `<dialog>` element / overlay modal for book creation.

  - Form data extraction and validation preventing empty or invalid submissions.

- **Responsive Layout & Typography:**
  - Responsive Flexbox card layout with auto-wrapping across various viewports.

  - Self-hosted custom web fonts (`fonts/`) for performant rendering with zero third-party tracking.

## 📁 Project Structure

```
odin-library/
├── fonts/
├── index.html
├── README.md
├── script.js
└── style.css

```

## 🚀 Tech Stack

- **HTML5:** Semantic markup, form controls, native `<dialog>` element.

- **CSS3:** Modern CSS Grid, Flexbox, custom properties (CSS variables), responsive design.

- **JavaScript (ES6+):** Object constructors/classes, prototypes, array methods, DOM event handling.

- **Tooling:** VS Code, Git/GitHub.

## ⚙️ Local Development

1. **Clone the repository:**

   ```
   git clone https://github.com/janf1997-sys/odin-library.git
   cd odin-library

   ```

2. **Run locally:**
   - Open the directory in VS Code.

   - Start with **Live Server** (`Go Live`) directly from the project root, or simply open `index.html` in any modern web browser.
