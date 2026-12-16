// Projects with a site: newest year first, then by how much I use them.
// The preview is read from shots/<repo>.webp (16:10).
export const live = [
  { year: 2026, repo: "Apartment-Tour", name: "Apartment Tour", text: "Walk through my flat in 3D and scrub its renovation from 2023 to today." },
  { year: 2026, repo: "Inventory", name: "Inventory", text: "Every film, book and board game I have been through, rated and counted." },
  { year: 2026, repo: "Euro-Tour", name: "Euro Tour", text: "A map of my road and train trips across Europe." },
  { year: 2026, repo: "constant-weight-codes", name: "Constant Weight Codes", text: "An open effort to beat the records in a table of mathematical codes." },
  { year: 2026, repo: "Health-Labs", name: "Health Labs", text: "Lab results over time in an encrypted page. Has an open demo." },
  { year: 2026, repo: "Secret-Santa", name: "Secret Santa", text: "Draw names and send private links. No server, no accounts." },
  { year: 2026, repo: "Invest-Calculator", name: "Invest Calculator", text: "What a portfolio earned, against putting it all in one index fund." },
  { year: 2026, repo: "BlackJack", name: "Shoe 21", text: "A blackjack table that knows the exact value of every move." },
  { year: 2026, repo: "Unmatched-Counter-Picker", name: "Unmatched Picker", text: "A draft helper for Unmatched tournaments, built on league stats." },
  { year: 2026, repo: "Couch-of-Power", name: "Couch of Power", text: "The party game in a browser, plus simulations of how to win it." },
  { year: 2026, repo: "Super-Tic-Tac-Toe-AI", name: "Super Tic-Tac-Toe", text: "Nine boards in one, against a neural network that runs in the browser." },
  { year: 2025, repo: "Zodiac-Vue", name: "Horoscope Matcher", text: "Guess which sign each horoscope was written for. In Ukrainian." },
  { year: 2024, repo: "Flag-Trainer", name: "Flag Trainer", text: "Learn the flags of the world. Works offline once opened." },
];

// Repositories without a site: [year, repo, name, text].
export const code = [
  { topic: "Tools I use", items: [
    [2026, "Switcher", "Switcher", "Fixes words typed in the wrong keyboard layout on macOS"],
    [2026, "Stop-Doom-Scroll", "Stop Doom Scroll", "Chrome extension that removes short video feeds"],
    [2026, "Video-Downloader", "Video Downloader", "Chrome extension that saves videos from open tabs"],
    [2026, "Speed-Controller", "Speed Controller", "Chrome extension for playback speed per tab or site"],
    [2026, "Transcriber", "Transcriber", "Fast local transcription of long recordings"],
    [2026, "Ask-the-Menu", "Ask the Menu", "Reads restaurant menus and suggests what to eat"],
    [2025, "Git-Art", "Git Art", "Draws on the GitHub contribution graph"],
  ]},
  { topic: "Games and odds", items: [
    [2026, "Bot-2048", "Bot 2048", "Plays 2048 on a phone through iPhone Mirroring"],
    [2026, "Warhammer-40k-Test", "Warhammer 40k Test", "How a faction quiz weighs its answers"],
    [2025, "Tournament-Simulator", "Tournament Simulator", "Swiss, single and double elimination, visualised"],
    [2025, "Snakes-and-Ladders", "Snakes and Ladders", "Expected number of moves to finish"],
  ]},
  { topic: "Proofs and algorithms", items: [
    [2026, "Path-Ratio-Conjecture", "Path Ratio Conjecture", "A Lean 4 proof about the layouts of trees"],
    [2026, "twin-prime-video-lean", "Twin Prime Video", "Lean 4 check of where a claimed proof breaks"],
    [2023, "TSP", "Travelling Salesman", "One problem, several algorithms"],
    [2023, "OGKG-Closeness-of-Sets", "Closeness of Sets", "How near two sets of points are"],
  ]},
  { topic: "Theses", items: [
    [2024, "Fuzzy-Games-with-Fuzzy-Strategies-Master-Thesis", "Fuzzy Games, Fuzzy Strategies", "Master's thesis"],
    [2023, "Fuzzy-Games-Coursework", "Fuzzy Matrix Games", "Coursework"],
    [2022, "Distributed-Nash-Equilibrium-Bachelor-Thesis", "Distributed Nash Equilibrium", "Bachelor's thesis"],
    [2021, "Nash-Equilibrium-Coursework", "Nash Equilibrium Search", "Coursework"],
  ]},
  { topic: "Small apps", items: [
    [2024, "NoviSign-Test-Task", "Slideshow API", "Test task: images and slideshows"],
    [2024, "Strimco-Test-Task", "Best Football XI", "Test task: top squad under club and country limits"],
    [2023, "Hotel", "Hotel", "Room booking web app"],
    [2021, "My-Projects", "Early Experiments", "Sorting, converters and other first programs"],
  ]},
  { topic: "University", items: [
    [2023, "Uncertainty-and-grouping-of-information", "Grouping of Information", "Microservices in containers"],
    [2022, "Modern-Programming-Technologies-LAB", "Fraud Detection", "Call stream, analyser and dashboard"],
    [2022, "Image-Processing", "Image Processing", "MATLAB labs"],
    [2021, "Modern-Methods-of-Computer-Modeling", "Computer Modelling", "Clustering, particle swarm, genetic algorithms"],
    [2021, "Math-Modeling", "Math Modelling", "Linear systems by pseudo-inverse"],
    [2021, "Numerical-Analysis", "Numerical Analysis", "C++ labs"],
    [2021, "Numerical-Methods-of-Math-Physics", "Mathematical Physics", "Numerical methods labs"],
    [2021, "Ecologic-and-Economic-Processes", "Ecology and Economics", "Process modelling"],
    [2021, "System-Programming", "System Programming", "Java labs"],
    [2021, "Programming", "Programming", "C++ and OOP labs"],
    [2020, "Computer-Algebra", "Computer Algebra", "Labs"],
    [2020, "Data-Bases", "Databases", "Hotel database with queries"],
    [2019, "Architecture-of-Computer-Systems", "Computer Architecture", "C++ labs"],
  ]},
];
