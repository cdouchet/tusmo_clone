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
];
const MAIN = document.getElementById("main");

/// Clears all elements in the main div
const clearView = () => {
  for (const child in MAIN.childNodes) {
    MAIN.remove(child);
  }
};

const getRandomWord = () => {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
};

class Game {
  constructor() {
    this.word_to_guess = getRandomWord();
    this.tries = [];
    this.content = this.word_to_guess[0];
    this.state = Array.from(this.word_to_guess).map((letter) => {
      return {
        letter: letter,
        found: false,
      };
    });
    this.state[0].found = true;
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

  /// Returns true if given input is valid. (Only alphabetic and backspace)
  checkInput(input) {
    return input.match(/[a-zA-Z\b\n]+/);
  }

  removeLetter() {
    if (this.content.length == 1) {
      return;
    }
    this.content = this.content.slice(0, -1);
    console.log("content: " + this.content);
  }

  addLetter(letter) {
    if (this.content.length == this.word_to_guess.length) {
      return;
    }
    this.content = this.content + letter;
    console.log("content: " + this.content);
  }

  tryInput() {
    // Can not try word if lengths do not match
    if (this.content.length != this.word_to_guess.length) {
      return;
    }
    // TODO

    this.content = this.content[0];
  }

  onKeyboardPressed(event) {
    if (!this.checkInput(event.key.toLowerCase())) {
      return;
    }
    if (event.key == "Backspace") {
      this.removeLetter();
      return;
    }
    if (event.key == "Enter") {
      this.tryInput();
      return;
    }
    this.addLetter(event.key.toLowerCase());
  }
}

class Keyboard {
  constructor(firstLetter) {
    this.firstLetter = firstLetter;
    this.content = this.firstLetter;
    this.addListeners();
  }

  /// Returns true if given input is valid. (Only alphabetic and backspace)
  checkInput(input) {
    return input.match(/[a-zA-Z\b]+/);
  }

  removeLetter() {
    if (this.content.length == 1) {
      return;
    }
    this.content;
  }

  addListeners() {
    document.addEventListener("keydown", (event) => {
      if (!this.checkInput(event.key.toLowerCase())) {
        return;
      }
      if (event.key == "Backspace") {
      }
    });
  }

  onKeyboardPressed(event) {}

  clean() {
    document.removeEventListener("keypress", this.onKeyboardPressed);
  }
}

let p = document.createElement("p");
p.innerText = "Hello didi";
MAIN.appendChild(p);

let btn = document.createElement("button");
btn.innerText = "Clear";

btn.addEventListener("click", () => {
  clearView();
});

MAIN.appendChild(btn);

let game = new Game();
console.log(game);
let keyboard = new Keyboard();
