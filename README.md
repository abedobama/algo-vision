### README.md

# 🔮 Algo-Vision — Algorithm Visualiser

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![GitHub Pages](https://img.shields.io/badge/demo-live-green.svg)](https://abedobama.github.io/algo-vision)


An interactive web application for visualizing sorting, searching, pathfinding algorithms and data structures with smooth animations and a clean dark UI.

> **100% free and open source.** No sign-ups, no paywalls, no frameworks to install. Just open and learn.

## 🌐 Live Demo

👉 **[Try it live here](https://abedobama.github.io/algo-vision)**


---

## ✨ Features

- 🎯 **6 Sorting Algorithms** — Bubble, Selection, Insertion, Merge, Quick, Heap
- 🔍 **2 Searching Algorithms** — Linear Search, Binary Search
- 🗺️ **3 Pathfinding Algorithms** — Dijkstra's, BFS, DFS
- 📦 **4 Data Structures** — Stack, Queue, Linked List, Binary Search Tree
- ⚡ Speed control & array size customization
- ▶️ Start, pause, and reset controls
- 📊 Real-time operation counters
- 📐 Complexity info panels (Big O)
- 🎨 Clean dark theme with smooth animations
- 📱 Fully responsive (mobile, tablet, desktop)
- 🧱 Interactive pathfinding grid with maze generation
- 🌳 BST traversal visualizations (Inorder, Preorder, Postorder, Level Order)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic markup & structure |
| CSS3 | Custom properties, Grid, Flexbox, animations |
| JavaScript (ES6+) | Algorithms, DOM manipulation, async animation |
| [Anime.js](https://animejs.com/) | Smooth animation library (via CDN) |



---

## 📊 Algorithms Implemented

### Sorting Algorithms
| Algorithm | Best | Average | Worst | Space |
|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) |

### Searching Algorithms
| Algorithm | Best | Average | Worst | Space |
|---|---|---|---|---|
| Linear Search | O(1) | O(n) | O(n) | O(1) |
| Binary Search | O(1) | O(log n) | O(log n) | O(1) |

### Pathfinding Algorithms
| Algorithm | Time | Space | Shortest Path? |
|---|---|---|---|
| Dijkstra's | O(V²) | O(V) | ✅ Yes |
| BFS | O(V + E) | O(V) | ✅ Yes (unweighted) |
| DFS | O(V + E) | O(V) | ❌ No |

### Data Structures
| Structure | Key Operations | Time |
|---|---|---|
| Stack | Push, Pop, Peek | O(1) |
| Queue | Enqueue, Dequeue | O(1) |
| Linked List | Insert, Delete, Search | O(1) – O(n) |
| Binary Search Tree | Insert, Delete, Search | O(log n) avg |

---

## 🚀 Installation & Setup

### Option 1: Just open it
```bash
git clone https://github.com/yourusername/algo-vision.git
cd algo-vision
open index.html
```
That's it. No `npm install`, no build step. Just open the HTML file.

### Option 2: Use a local server (recommended)
```bash
git clone https://github.com/yourusername/algo-vision.git
cd algo-vision

# Using Python
python3 -m http.server 8000

# OR using Node.js
npx live-server

# OR using VS Code
# Install "Live Server" extension → Right-click index.html → "Open with Live Server"
```

Then visit `http://localhost:8000` in your browser.

---

## 🌍 Deploy to GitHub Pages (Free Hosting)

Want your own live demo? Follow these steps:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Algo Vision"
   git branch -M main
   git remote add origin https://github.com/yourusername/algo-vision.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
    - Go to your repo on GitHub
    - Click **Settings** → **Pages** (left sidebar)
    - Under **Source**, select **Deploy from a branch**
    - Select **main** branch and **/ (root)** folder
    - Click **Save**

3. **Wait 1-2 minutes**, then visit:
   ```
   https://yourusername.github.io/algo-vision
   ```

✅ Your app is now live and free for anyone in the world to use!

---

## 📁 Project Structure

```
algo-vision/
├── index.html                          # Main HTML file
├── css/
│   └── styles.css                      # Complete stylesheet
├── js/
│   ├── app.js                          # Main router & navigation
│   ├── sorting/
│   │   ├── sortingAlgorithms.js        # 6 sorting algorithm implementations
│   │   └── sortingVisualiser.js        # Sorting UI controller
│   ├── searching/
│   │   ├── searchingAlgorithms.js      # Linear & Binary search
│   │   └── searchingVisualiser.js      # Searching UI controller
│   ├── pathfinding/
│   │   ├── pathfindingAlgorithms.js    # Dijkstra, BFS, DFS + maze gen
│   │   └── pathfindingVisualiser.js    # Grid UI controller
│   └── datastructures/
│       ├── dsImplementations.js        # Stack, Queue, LinkedList, BST
│       └── dsVisualiser.js             # Data structures UI controller
├── screenshots/                        # Screenshots for README
│   ├── sorting.png
│   ├── searching.png
│   ├── pathfinding.png
│   └── ds.png
├── LICENSE                             # MIT License
└── README.md                           # This file
```

---

## 🤝 Contributing

Contributions are welcome! Here are some ideas:

- [ ] Add A* pathfinding algorithm
- [ ] Add counting sort / radix sort
- [ ] Add graph data structure visualiser
- [ ] Add algorithm comparison mode (side-by-side)
- [ ] Add code view panel showing pseudocode
- [ ] Add sound effects for operations
- [ ] Add dark/light theme toggle
- [ ] Add more maze generation algorithms
- [ ] Improve mobile touch experience

### How to contribute:
1. Fork this repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request



---

## ⭐ Support

If you found this project helpful or interesting:

- ⭐ **Star this repo** — it helps others find it
- 🐛 **Report bugs** via [Issues](https://github.com/abedobama/algo-vision/issues)
- 💡 **Suggest features** via [Issues](https://github.com/abedobama/algo-vision/issues)
- 📤 **Share it** with friends who are learning algorithms

---

<p align="center">
  Built with ❤️ for the developer community
  <br>
  <a href="https://abedobama.github.io/algo-vision">Live Demo</a> •
  <a href="https://github.com/abedobama/algo-vision/issues">Report Bug</a> •
  <a href="https://github.com/abedobama/algo-vision/issues">Request Feature</a>
</p>
```

---

Also create this **LICENSE** file in your project root:

### LICENSE

```
MIT License

Copyright (c) 2026 Abednego Obama

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.



