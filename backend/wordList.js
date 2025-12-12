export const wordList = [
    "Red", "Blue", "Green", "Yellow", "Purple", "Orange", "Pink", "Golden",
  "Apple", "Banana", "Cherry", "Mango", "Peach", "Lemon", "Coconut", "Berry",
  "Cat", "Dog", "Bird", "Fish", "Bear", "Wolf", "Tiger", "Eagle",
  "Mountain", "River", "Ocean", "Forest", "Desert", "Valley", "Island", "Cloud",
  "Happy", "Sunny", "Bright", "Swift", "Clever", "Gentle", "Wild", "Calm",
  "House", "Castle", "Garden", "Bridge", "Tower", "Village", "Harbor", "Meadow"
];

export function generateGameName() {
    const words = [];
    for(let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * wordList.length);
        words.push(wordList[randomIndex]);
    }
    return words.join(" ");
}