// Live projects, in menu order. `bg`, `glow` and `ink` colour the whole page while the project is active.
// The preview is read from shots/<repo>.webp (16:10).
export const live = [
  { repo: "Apartment-Tour", name: "Apartment Tour", text: "Walk through my flat in 3D and scrub its renovation from 2023 to today.", bg: "#c98838", glow: "#eebb6c", ink: "#1f1207" },
  { repo: "Inventory", name: "Inventory", text: "Every film, book and board game I have been through, rated and counted.", bg: "#6d0b19", glow: "#a3172a", ink: "#ffe7c4" },
  { repo: "Euro-Tour", name: "Euro Tour", text: "A map of my road and train trips across Europe.", bg: "#d3cd98", glow: "#f1ecc6", ink: "#1f2a1a" },
  { repo: "constant-weight-codes", name: "Constant Weight Codes", text: "An open effort to beat the records in a table of mathematical codes.", bg: "#0c1420", glow: "#1d3a46", ink: "#f2dfae" },
  { repo: "Secret-Santa", name: "Secret Santa", text: "Draw names and send private links. No server, no accounts.", bg: "#e2482f", glow: "#ff7a5c", ink: "#1c0602" },
  { repo: "Super-Tic-Tac-Toe-AI", name: "Super Tic-Tac-Toe", text: "Nine boards in one, against a neural network that runs in the browser.", bg: "#1f2647", glow: "#38488a", ink: "#d3e5ff" },
  { repo: "BlackJack", name: "Shoe 21", text: "A blackjack table that knows the exact value of every move.", bg: "#0a4d33", glow: "#11704b", ink: "#ffe09a" },
  { repo: "Formula-1", name: "Formula 1", text: "Teams, drivers and their stories for the 2026 season.", bg: "#b80f17", glow: "#d3221f", ink: "#ffffff" },
  { repo: "Unmatched-Counter-Picker", name: "Unmatched Picker", text: "A draft helper for Unmatched tournaments, built on league stats.", bg: "#2a2f38", glow: "#4a5362", ink: "#ffbd94" },
  { repo: "Couch-of-Power", name: "Couch of Power", text: "The party game in a browser, plus simulations of how to win it.", bg: "#8ecdb7", glow: "#c3ecdd", ink: "#0b2921" },
  { repo: "Invest-Calculator", name: "Invest Calculator", text: "What a portfolio earned, against putting it all in one index fund.", bg: "#0a1a2a", glow: "#134259", ink: "#86f0b9" },
  { repo: "Flag-Trainer", name: "Flag Trainer", text: "Learn the flags of the world. Works offline once opened.", bg: "#f0c419", glow: "#ffe169", ink: "#14233f" },
  { repo: "Health-Labs", name: "Health Labs", text: "Lab results over time in an encrypted page. Has an open demo.", bg: "#0d2b29", glow: "#1a4f49", ink: "#a9f0d4" },
  { repo: "Zodiac-Vue", name: "Horoscope Matcher", text: "Guess which sign each horoscope was written for. In Ukrainian.", bg: "#d9d4e6", glow: "#f3f0fa", ink: "#2a1d45" },
  { repo: "Date-Planner", name: "Date Planner", text: "An invitation to a date, as a questionnaire. In Ukrainian.", bg: "#e3809b", glow: "#f9b3c4", ink: "#2b0713" },
];

// Repositories without a site: [repo, name, text].
export const code = [
  { topic: "Tools I use", items: [
    ["Switcher", "Switcher", "Fixes words typed in the wrong keyboard layout on macOS"],
    ["Stop-Doom-Scroll", "Stop Doom Scroll", "Chrome extension that removes short video feeds"],
    ["Video-Downloader", "Video Downloader", "Chrome extension that saves videos from open tabs"],
    ["Speed-Controller", "Speed Controller", "Chrome extension for playback speed per tab or site"],
    ["Transcriber", "Transcriber", "Fast local transcription of long recordings"],
    ["Ask-the-Menu", "Ask the Menu", "Reads restaurant menus and suggests what to eat"],
    ["Git-Art", "Git Art", "Draws on the GitHub contribution graph"],
  ]},
  { topic: "Games and odds", items: [
    ["Bot-2048", "Bot 2048", "Plays 2048 on a phone through iPhone Mirroring"],
    ["Tournament-Simulator", "Tournament Simulator", "Swiss, single and double elimination, visualised"],
    ["Snakes-and-Ladders", "Snakes and Ladders", "Expected number of moves to finish"],
    ["Warhammer-40k-Test", "Warhammer 40k Test", "How a faction quiz weighs its answers"],
  ]},
  { topic: "Proofs and algorithms", items: [
    ["Path-Ratio-Conjecture", "Path Ratio Conjecture", "A Lean 4 proof about the layouts of trees"],
    ["twin-prime-video-lean", "Twin Prime Video", "Lean 4 check of where a claimed proof breaks"],
    ["TSP", "Travelling Salesman", "One problem, several algorithms"],
    ["OGKG-Closeness-of-Sets", "Closeness of Sets", "How near two sets of points are"],
  ]},
  { topic: "Theses", items: [
    ["Fuzzy-Games-with-Fuzzy-Strategies-Master-Thesis", "Fuzzy Games, Fuzzy Strategies", "Master's thesis, 2024"],
    ["Fuzzy-Games-Coursework", "Fuzzy Matrix Games", "Coursework, 2023"],
    ["Distributed-Nash-Equilibrium-Bachelor-Thesis", "Distributed Nash Equilibrium", "Bachelor's thesis, 2022"],
    ["Nash-Equilibrium-Coursework", "Nash Equilibrium Search", "Coursework, 2021"],
  ]},
  { topic: "Small apps", items: [
    ["Hotel", "Hotel", "Room booking web app"],
    ["NoviSign-Test-Task", "Slideshow API", "Test task: images and slideshows"],
    ["Strimco-Test-Task", "Best Football XI", "Test task: top squad under club and country limits"],
    ["My-Projects", "Early Experiments", "Sorting, converters and other first programs"],
  ]},
  { topic: "University", items: [
    ["Modern-Programming-Technologies-LAB", "Fraud Detection", "Call stream, analyser and dashboard"],
    ["Uncertainty-and-grouping-of-information", "Grouping of Information", "Microservices in containers"],
    ["Image-Processing", "Image Processing", "MATLAB labs"],
    ["Modern-Methods-of-Computer-Modeling", "Computer Modelling", "Clustering, particle swarm, genetic algorithms"],
    ["Math-Modeling", "Math Modelling", "Linear systems by pseudo-inverse"],
    ["Numerical-Analysis", "Numerical Analysis", "C++ labs"],
    ["Numerical-Methods-of-Math-Physics", "Mathematical Physics", "Numerical methods labs"],
    ["Ecologic-and-Economic-Processes", "Ecology and Economics", "Process modelling"],
    ["Computer-Algebra", "Computer Algebra", "Labs"],
    ["Data-Bases", "Databases", "Hotel database with queries"],
    ["System-Programming", "System Programming", "Java labs"],
    ["Programming", "Programming", "C++ and OOP labs"],
    ["Architecture-of-Computer-Systems", "Computer Architecture", "C++ labs"],
  ]},
];
