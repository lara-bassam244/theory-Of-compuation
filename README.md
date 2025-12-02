# Theory of Computation Visualizer — NFA → DFA & DAFSA Builder

A visual and interactive tool that helps users explore core concepts of automata theory.
This application lets users draw their own NFA, automatically convert it to a DFA, and also generate a minimized DAFSA from a list of input words.

# 🚀 Features
1. NFA → DFA Conversion (Interactive Editor)
- Users can draw their own NFA using a drag-and-drop interface powered by ReactFlow.

- The tool automatically converts the NFA to an equivalent DFA and displays it visually.

- Useful for students learning formal languages, computation theory, and automata transformations.

2. DAFSA Builder (Dictionary Automaton)

- Users can input a JSON list of words or a comma-separated string.

- The app generates the minimal DAFSA (Deterministic Acyclic Finite State Automaton).

- Visualization helps users understand how automata compress common prefixes.

# 🧩 Technologies Used
- React.js: Core UI library

- ReactFlow: Interactive graph editor used to draw NFA and display DFA/DAFSA

- Custom automata algorithms: For NFA → DFA conversion and DAFSA minimization logic

- some CSS

# 🎯 What Users Can Do

✏️ Draw an NFA manually: Add states, transitions, accepting states, and alphabet symbols visually.

🔄 Convert NFA → DFA with one click: The tool automatically computes the equivalent DFA and renders it instantly.

📥 Input dictionary words: Enter a JSON array or string of words and can enter a test string to see if this string belongs to the language.

🧮 Generate a minimized DAFSA: The application builds and displays the smallest possible automaton for the given input.

👀 Visualize everything: All automata (NFA, DFA, DAFSA) appear as clean node-edge graphs.

# 📸 Screenshots

<img width="1837" height="915" alt="image" src="https://github.com/user-attachments/assets/4b858704-1ac5-4403-8793-07f99c5f7820" />

<img width="1792" height="846" alt="image" src="https://github.com/user-attachments/assets/cceb1d15-8589-41ca-9e8c-5a3f9412e615" />


<img width="1872" height="927" alt="image" src="https://github.com/user-attachments/assets/717838af-e336-4509-bf72-bd54d1926494" />
