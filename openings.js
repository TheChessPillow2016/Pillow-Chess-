const OPENINGS = {
  // === ALL 20 LEGAL 1ST MOVES ===
  "a3": "Anderssen's Opening",
  "a4": "Ware Opening",
  "b3": "Nimzowitsch-Larsen Attack",
  "b4": "Polish Opening (Orangutan)",
  "c3": "Saragossa Opening",
  "c4": "English Opening",
  "d3": "Mieses Opening",
  "d4": "Queen's Pawn Opening",
  "e3": "Van't Kruijs Opening",
  "e4": "King's Pawn Opening",
  "f3": "Barnes Opening",
  "f4": "Bird's Opening",
  "g3": "King's Fianchetto Opening",
  "g4": "Grob Opening",
  "h3": "Clemenz Opening",
  "h4": "Desprez Opening",
  "Na3": "Sodium Attack",
  "Nc3": "Van Geet (Dunst) Opening",
  "Nf3": "Réti Opening",
  "Nh3": "Amar Opening",

  // === 1. e4 LINES ===
  "e4 e5": "Open Game",
  "e4 e5 Nf3": "King's Knight Opening",
  "e4 e5 Nf3 Nc6 Bb5": "Ruy Lopez",
  "e4 e5 Nf3 Nc6 Bc4": "Italian Game",
  "e4 e5 Nf3 Nc6 Bc4 Bc5": "Giuoco Piano",
  "e4 e5 Nf3 Nc6 Bc4 Nf6": "Two Knights Defense",
  "e4 e5 Nf3 Nc6 d4": "Scotch Game",
  "e4 e5 Nf3 Nf6": "Petrov's Defense",
  "e4 e5 Nf3 d6": "Philidor Defense",
  "e4 e5 Bc4": "Bishop's Opening",
  "e4 e5 Nc3": "Vienna Game",
  "e4 e5 f4": "King's Gambit",
  "e4 c5": "Sicilian Defense",
  "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3": "Sicilian Defense (Open)",
  "e4 e6": "French Defense",
  "e4 e6 d4 d5": "French Defense (Main Line)",
  "e4 c6": "Caro-Kann Defense",
  "e4 c6 d4 d5": "Caro-Kann Defense (Main Line)",
  "e4 d5": "Scandinavian Defense",
  "e4 Nf6": "Alekhine's Defense",
  "e4 d6": "Pirc Defense",
  "e4 g6": "Modern Defense",
  "e4 b6": "Owen's Defense",

  // === 1. d4 LINES ===
  "d4 d5": "Closed Game",
  "d4 d5 c4": "Queen's Gambit",
  "d4 d5 c4 dxc4": "Queen's Gambit Accepted",
  "d4 d5 c4 e6": "Queen's Gambit Declined",
  "d4 d5 c4 c6": "Slav Defense",
  "d4 d5 Bf4": "London System",
  "d4 Nf6": "Indian Defense",
  "d4 Nf6 c4 g6": "King's Indian Defense",
  "d4 Nf6 c4 e6": "Nimzo / Queen's Indian Complex",
  "d4 Nf6 c4 c5": "Benoni Defense",
  "d4 Nf6 Bg5": "Trompowsky Attack",
  "d4 f5": "Dutch Defense"
};

const OPENING_BOOK = {
  // White's 1st move options (weighted toward strong/fun openings so bots don't play Fool's Mate!)
  "": ["e4", "d4", "c4", "Nf3", "b3", "g3", "f4", "Nc3", "b4"],

  // Replies to 1. e4
  "e4": ["e5", "c5", "e6", "c6", "d5", "Nf6", "d6", "g6"],
  "e4 e5": ["Nf3", "Bc4", "Nc3", "f4"],
  "e4 e5 Nf3": ["Nc6", "Nf6", "d6"],
  "e4 e5 Nf3 Nc6": ["Bb5", "Bc4", "d4", "Nc3"],
  "e4 c5": ["Nf3", "Nc3", "c3", "d4"],
  "e4 c5 Nf3": ["d6", "Nc6", "e6"],
  "e4 e6": ["d4", "Nf3", "Nc3"],
  "e4 e6 d4": ["d5"],
  "e4 c6": ["d4", "Nc3", "Nf3"],
  "e4 c6 d4": ["d5"],
  "e4 d5": ["exd5"],

  // Replies to 1. d4
  "d4": ["d5", "Nf6", "e6", "f5"],
  "d4 d5": ["c4", "Nf3", "Bf4"],
  "d4 d5 c4": ["e6", "c6", "dxc4"],
  "d4 Nf6": ["c4", "Nf3", "Bf4", "Bg5"],
  "d4 Nf6 c4": ["g6", "e6", "c5", "e5"],

  // Replies to the other 18 first moves
  "c4": ["e5", "c5", "Nf6", "e6"],
  "Nf3": ["d5", "Nf6", "c5"],
  "b3": ["e5", "d5", "Nf6"],
  "b4": ["e5", "d5", "Nf6"],
  "g3": ["d5", "e5", "Nf6"],
  "g4": ["d5", "e5"],
  "f4": ["d5", "e5", "Nf6"],
  "Nc3": ["d5", "e5", "c5"],
  "c3": ["d5", "e5"],
  "d3": ["d5", "e5"],
  "e3": ["d5", "e5"],
  "a3": ["d5", "e5"],
  "a4": ["d5", "e5"],
  "h3": ["d5", "e5"],
  "h4": ["d5", "e5"],
  "f3": ["e5", "d5"],
  "Na3": ["e5", "d5"],
  "Nh3": ["d5", "e5"]
};

function getOpeningName(chessInstance) {
  const moves = chessInstance.history();
  for (let i = moves.length; i > 0; i--) {
    const key = moves.slice(0, i).join(" ");
    if (OPENINGS[key]) return OPENINGS[key];
  }
  return "Starting Position";
}

function getBookMove(chessInstance) {
  const key = chessInstance.history().join(" ");
  const options = OPENING_BOOK[key];
  if (!options || !options.length) return null;

  const legal = chessInstance.moves();
  const valid = options.filter(m => legal.includes(m));
  if (!valid.length) return null;

  return valid[Math.floor(Math.random() * valid.length)];
}
