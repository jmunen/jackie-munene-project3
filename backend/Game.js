import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema({
    name: { type: String, required: true },
    difficulty: { type: String, required: true },
    board: { type: [[Number]], required: true },
    currentBoard: { type: [[Number]], required: true },
    solution: { type: [[Number]], required: true },
    createdBy: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    completedBy: { type: [String], default: [] }

});

const Game = mongoose.model('Game', gameSchema);

export default Game;