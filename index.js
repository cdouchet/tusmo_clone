const MAX_TRIES = 6;
const MAX_WORD_LENGTH = 9;
const WORDS = [
  "bonjour",
  "chat",
  "maison",
  "voiture",
  "fromage",
  "jardin",
  "école",
  "livre",
  "soleil",
  "pluie",
  "chien",
  "fleur",
  "montagne",
  "rivière",
  "arbre",
  "fenêtre",
  "chaise",
  "table",
  "ordinateur",
  "pomme",
  "vélo",
  "rue",
  "ville",
  "mer",
  "oiseau",
  "lune",
  "porte",
  "ciel",
  "neige",
  "vent",
  "nuit",
  "ami",
  "famille",
  "travail",
  "étoile",
  "chanson",
  "voix",
  "église",
  "histoire",
  "route",
  "pain",
  "fromage",
  "beau",
  "mère",
  "père",
  "enfant",
  "temps",
  "argent",
  "fête",
  "soir",
  "lire",
  "écrire",
  "rêve",
].map((word) => word.normalize("NFD").replace(/\p{Diacritic}/gu, ""));
const MAIN = document.getElementById("main");
const STYLES = {
  Main: "#084C61",
  Highlight: "#177E89",
  Elsewhere: "#f7b735",
  Found: "red",
};

const getRandomWord = () => {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
};

class Game {
  constructor() {
    this.wordToGuess = getRandomWord();
    this.tries = [];
    this.content = this.wordToGuess[0];
    this.state = Array.from(this.wordToGuess).map((letter) => {
      return {
        letter: letter,
        found: false,
      };
    });
    this.state[0].found = true;
    this.won = false;
    this.preHeat();
  }

  preHeat() {
    document.addEventListener("keydown", (event) =>
      this.onKeyboardPressed(event),
    );
  }

  clean() {
    document.removeEventListener("keydown", (event) =>
      this.onKeyboardPressed(event),
    );
  }

  removeLetter() {
    if (this.content.length == 1) {
      return;
    }
    this.content = this.content.slice(0, -1);
  }

  addLetter(letter) {
    if (this.content.length == this.wordToGuess.length) {
      return;
    }
    this.content = this.content + letter;
  }

  onWin() {
    this.won = true;
    MAIN.appendChild(BUILDER.createWinBlock());
    MAIN.appendChild(BUILDER.createPlayButton());
    this.clean();
  }

  onLose() {
    MAIN.appendChild(BUILDER.createLoseBlock());
    MAIN.appendChild(BUILDER.createPlayButton());
    this.clean();
  }

  /// Returns true if given input is valid. (Only alphabetic and backspace)
  checkInput(input) {
    if (input.length != 1) {
      return false;
    }
    return input.match(/[a-zA-Z]+/);
  }

  verifySuccess() {
    return this.content.toLowerCase() == this.wordToGuess.toLowerCase();
  }

  tryInput() {
    // Can not try word if lengths do not match
    if (this.content.length != this.wordToGuess.length) {
      return;
    }
    if (this.tries.length >= 6) {
      return;
    }

    if (this.verifySuccess()) {
      this.onWin();
    }

    this.tries.push({
      guess: this.content,
    });

    if (this.tries.length == 6) {
      this.onLose();
      return;
    }

    this.content = this.content[0];
  }

  onKeyboardPressed(event) {
    if (event.key == "Backspace") {
      this.removeLetter();
    } else if (event.key == "Enter") {
      this.tryInput();
    } else if (!this.checkInput(event.key.toLowerCase())) {
      return;
    } else if (this.won) {
      return;
    } else {
      this.addLetter(event.key.toLowerCase());
    }

    buildGame();
  }
}

const NAVIGATION = {
  clear: () => {
    while (MAIN.firstChild) {
      MAIN.removeChild(MAIN.firstChild);
    }
  },

  goToMenu: () => {
    NAVIGATION.clear();
    buildMenu();
  },

  goToGame: () => {
    NAVIGATION.clear();
    buildGame();
  },
};

const BUILDER = {
  createTitle: () => {
    let title = document.createElement("h2");
    title.innerText = "Tusmoclone";
    title.style.margin = "0 auto";
    title.style.fontSize = "4em";
    return title;
  },

  createPlayButton: () => {
    let button = document.createElement("div");
    button.style.width = "200px";
    button.style.height = "120px";
    button.style.backgroundColor = "white";
    button.style.margin = "0 auto";
    button.style.marginTop = "12%";
    button.style.borderRadius = "30px";
    button.style.cursor = "pointer";
    button.style.justifyItems = "center";
    button.style.alignContent = "center";
    button.style.verticalAlign = "center";
    button.addEventListener("click", () => {
      CURRENT_GAME = null;
      NAVIGATION.goToGame();
    });
    let text = document.createElement("p");
    text.style.fontSize = "20px";
    text.style.color = "black";
    text.style.top = "50%";
    text.innerText = "Jouer";
    button.appendChild(text);
    return button;
  },

  createBlock: (letter, style) => {
    let block = document.createElement("div");
    block.style.alignContent = "center";
    block.style.justifyItems = "center";
    block.style.textAlign = "center";
    block.style.display = "flex";
    block.style.flexDirection = "column";
    block.style.backgroundColor = STYLES.Main;
    if (letter) {
      block.innerText = letter.toUpperCase();
    } else {
      block.innerText = ".";
    }
    if (style) {
      block.style.backgroundColor = style;
    }
    block.style.fontSize = "2em";
    block.style.width = "2.3rem";
    block.style.height = "2.3rem";
    block.style.borderColor = "white";
    block.style.borderWidth = "2px";
    return block;
  },

  createWinBlock: () => {
    let result = document.createElement("h2");
    result.innerText = "Victoire";
    result.style.fontSize = "1.4em";
    result.style.margin = "0 auto";
    return result;
  },

  createLoseBlock: () => {
    let result = document.createElement("h2");
    result.innerText = "Perdu";
    result.style.fontSize = "1.4em";
    result.style.margin = "0 auto";
    return result;
  },

  createBackButton: () => {
    let button = document.createElement("div");
    button.style.width = "80px";
    button.style.height = "60px";
    button.style.backgroundColor = "white";
    button.style.marginTop = "12%";
    button.style.borderRadius = "12px";
    button.style.cursor = "pointer";
    button.style.margin = "0 auto";
    button.style.transform = "translate(-250%, 50%)";
    button.style.justifyItems = "center";
    button.style.alignContent = "center";
    button.style.verticalAlign = "center";
    button.addEventListener("click", () => {
      CURRENT_GAME = null;
      NAVIGATION.goToMenu();
    });
    let text = document.createElement("p");
    text.style.fontSize = "20px";
    text.style.color = "black";
    text.style.top = "50%";
    text.innerText = "Retour";
    button.appendChild(text);
    return button;
  },
};

const buildMenu = () => {
  MAIN.appendChild(BUILDER.createTitle());
  MAIN.appendChild(BUILDER.createPlayButton());
};

let CURRENT_GAME = null;

const buildGame = () => {
  NAVIGATION.clear();
  if (!CURRENT_GAME) {
    CURRENT_GAME = new Game();
  }
  const wordLength = CURRENT_GAME.wordToGuess.length;
  const wordToGuessArray = Array.from(CURRENT_GAME.wordToGuess);
  MAIN.appendChild(BUILDER.createTitle());
  let grid = document.createElement("div");
  grid.style.margin = "0 auto";
  grid.style.marginTop = "15%";
  grid.style.width = "29rem";

  grid.style.display = "grid";
  grid.style.columnGap = "0px";
  grid.style.rowGap = "0px";
  grid.style.gridTemplateColumns = `repeat(${wordLength}, minmax(0px, 1fr))`;
  grid.style.gridTemplateRows = `repeat(6, minmax(0px, 1fr))`;
  grid.style.borderColor = "white";
  grid.style.borderWidth = "0";
  grid.style.borderStyle = "solid";

  let remainingRows = 6;

  for (userTry of CURRENT_GAME.tries) {
    // TODO: build each tried row
    const guessLetters = Array.from(userTry.guess);
    // Keeps track of which letter was already elsewhere (eg: for "famille")
    let preCount = guessLetters.map((letter, index) => {
      return {
        [letter]: wordToGuessArray.filter((l, i) => {
          return (
            !CURRENT_GAME.tries.some((userTry) => userTry.guess[i] == letter) &&
            l == letter &&
            i != index
          );
        }).length,
      };
    });
    let appearencesCount = Object.assign({}, ...preCount);
    // .reduce((obj, letter) => ({ ...obj, [letter]: 0 }), {});

    for (let i = 0; i < guessLetters.length; i++) {
      const letter = guessLetters[i];
      const isFound = letter == CURRENT_GAME.wordToGuess[i];
      const isElsewhere = appearencesCount[letter] > 0;
      if (!isFound && isElsewhere) {
        appearencesCount[letter] -= 1;
      }
      grid.appendChild(
        BUILDER.createBlock(
          letter,
          isFound ? STYLES.Found : isElsewhere ? STYLES.Elsewhere : STYLES.Main,
        ),
      );
    }

    remainingRows -= 1;
  }

  // Means that the user can still play
  if (remainingRows > 0) {
    let blocks = [];
    let remainingLetters = 0;
    const content = Array.from(CURRENT_GAME.content);
    for (let i = 0; i < content.length; i++) {
      const letter = content[i];
      blocks.push(BUILDER.createBlock(letter, STYLES.Highlight));
      remainingLetters += 1;
    }
    while (remainingLetters < wordLength) {
      const isFound = CURRENT_GAME.tries.some(
        (userTry) =>
          userTry.guess[remainingLetters] ==
          CURRENT_GAME.wordToGuess[remainingLetters],
      );
      blocks.push(
        BUILDER.createBlock(
          isFound ? CURRENT_GAME.wordToGuess[remainingLetters] : null,
        ),
      );
      remainingLetters += 1;
    }
    for (const block of blocks) {
      grid.appendChild(block);
    }
    remainingRows -= 1;
  }

  while (remainingRows > 0) {
    for (let i = 0; i < wordLength; i++) {
      grid.appendChild(BUILDER.createBlock(null));
    }
    remainingRows -= 1;
  }

  MAIN.appendChild(grid);

  MAIN.appendChild(BUILDER.createBackButton());
};

buildMenu();
