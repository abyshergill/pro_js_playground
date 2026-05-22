
# Pro JS Playground

A lightweight, zero-backend, purely client-side JavaScript IDE built with Vanilla HTML, CSS, and JS. 

Write, test, and execute multi-file JavaScript code right in your browser. It features a professional code editor powered by Monaco (the engine behind VS Code), real-time sandboxed execution, and an adjustable split-pane layout.

✨ **[Run Live Platform Here](https://abyshergill.github.io/pro_js_playground/)** ✨

![Image Alt](./assests/main.jpg)
---

## Features

* **Zero Backend:** Runs entirely in the browser using Blob URLs and Sandboxed Iframes. Super fast and secure.
* **Multi-File Support:** Create, rename, and manage multiple tabs. Code executes sequentially (left-to-right) allowing files to share variables and functions.
* **Pro Editor Engine:** Powered by Monaco Editor, featuring full IntelliSense, autocomplete, syntax highlighting, and auto-formatting.
* **Theme Support:** Instantly toggle between Light and Dark mode. Both the UI, the editor, and the live console output adapt seamlessly.
* **Customizable Typography:** Adjust font sizes and font families (Consolas, Courier New, Fira Code) on the fly.
* **Adjustable Layout:** Click and drag the center divider to resize your workspace.
* **Hidden Scrollbars:** A clean, distraction-free UI with hidden scrollbars that still allow full mouse-wheel scrolling.
* **Console Output Capture:** Automatically intercepts `console.log` and runtime errors, displaying them cleanly in the Live Output window.

---

## How to Clone and Use Offline

Because this project has absolutely no backend, no build steps, and no `npm install` requirements, running it locally is incredibly easy.

### Prerequisites
* A web browser (Chrome, Firefox, Edge, Safari, etc.)
* An active internet connection (only required to fetch the external editor/icon libraries from their CDNs).

### Installation Steps

1. **Clone the repository:**
   Open your terminal and run:
   ```bash
   git clone https://github.com/abyshergill/pro_js_playground.git

    ```

2. **Navigate to the directory:**
    ```bash
    cd pro_js_playground

    ```


3. **Run the App:**
Simply double-click the `index.html` file to open it in your default web browser.
*Alternatively, if you are using VS Code, you can use the "Live Server" extension to open it.*

---

## 🙏 Special Thanks & External Libraries

This project was made possible by leveraging the following incredible open-source libraries and CDNs. A huge thank you to their creators and maintainers:

* **[Monaco Editor](https://microsoft.github.io/monaco-editor/)**: Provided via `cdnjs`. This brings the power of Visual Studio Code right into the browser.
* **[RequireJS](https://requirejs.org/)**: Provided via `cdnjs`. Used as the AMD module loader to properly initialize the Monaco Editor.
* **[Lucide Icons](https://lucide.dev/)**: Provided via `unpkg`. A beautiful, clean, and consistent icon toolkit used for the UI elements.

---

##  License

This project is licensed under the **MIT License**. You are free to use, modify, and distribute this software as you see fit.

> **⚠️ Important Notice Regarding External Libraries:**
> While the core HTML, CSS, and JavaScript of this project are licensed under MIT, this application relies on external libraries fetched via CDNs at runtime. Please check the respective licenses of [Monaco Editor](https://github.com/microsoft/monaco-editor/blob/main/LICENSE), [RequireJS](https://github.com/requirejs/requirejs/blob/master/LICENSE), and [Lucide Icons](https://github.com/lucide-icons/lucide/blob/main/LICENSE) if you plan to use this project in a commercial setting or distribute it further.
