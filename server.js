import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import path, {dirname} from 'path';
import Game from './backend/Game.js';
import { generatePuzzle } from './backend/sudokuGenerator.js';
import { generateGameName } from './backend/wordList.js';
import User from './backend/User.js';

const app = express();

app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));


const MONGODB_URL = process.env.MONGODB_URL || "mongodb+srv://munenej_db_user:1AN6Rkv51lyB3epl@cluster0.ytayhqx.mongodb.net/sudoku?retryWrites=true&w=majority";
mongoose.connect(MONGODB_URL);
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Error connecting to MongoDB:'));


app.post('/api/sudoku', async (req, res) => {
    console.log('Registering API routes...');
    try {
        const { difficulty } = req.body;

        if (difficulty !== 'EASY' && difficulty !== 'NORMAL') {
            return res.status(400).json({ error: 'Difficulty must be EASY or NORMAL'});
        }
        //generate puzzle
        const { board, solution, gridSize } = generatePuzzle(difficulty);
        
        //generate unique name
        const name = generateGameName();

        //create game in database
        const game = new Game ({
            name,
            difficulty,
            board,
            solution,
            createdBy: 'anonymous',
            completedBy: []
        });

        await game.save();

        res.status(201).json({
            gameId: game._id,
            name: game.name
        });
    } catch (error) {
        console.error('Error creating game:', error);
        res.status(500).json({ error: 'Failed to create game' });
    }
});

app.get('/api/sudoku', async (req, res) => {
    try {
        const games = await Game.find({}, 'name difficulty createdBy createdAt');
        res.json(games);
    } catch (error) {
        console.error('Error fetching games:', error);
        res.status(500).json({ error: 'Failed to fetch games' });
    }
});

app.get('/api/sudoku/:id', async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);
        if(!game) {
            return res.status(404).json({ error: 'Game not found' });
        }
        res.json(game);
    } catch (error) {
        console.error('Error fetching game:', error);
        res.status(500).json({ error: 'Failed to fetch game' });
    }
});

app.put('/api/sudoku/:id', async (req, res) => {
    try {
        const{ id } = req.params;
        const updates = req.body;

        const game = await Game.findByIdAndUpdate(id, updates, {new : true});

        if(!game) {
            return res.status(404).json ({error: 'Game not found'});
        }

        res.json(game);
    } catch (error) {
        console.error('Error updating game:', error);
        res.status(500).json({ error: 'Failed to update game' });
    }
});

app.delete('/api/sudoku/:id', async(req, res) => {
    try {
        const {id} = req.params;

        const game = await Game.findByIdAndDelete(id);

        if(!game) {
            return res.status(404).json({error: 'Game not found'});
        }
        res.json({ message: 'Game deleted successfully', gameId: id});
    } catch (error) {
        console.error('Error deleting game:', error);
        res.status(500).json({error: 'Failed to delete game'});
    }
});

app.get('/api/highscore', async (req, res) => {
    try {
        const users = await User.find({ wins: { $gt: 0 } })
            .sort({ wins: -1, username: 1 })
            .select('username wins');
        res.json(users);
    } catch(error) {
        console.error('Error fetching highscores:', error);
        res.status(500).json({ error: 'Failed to fetch highscores' });
    }
});

app.post('/api/highscore', async (req, res) => {
    try {
        const { username, gameId } = req.body;

        const game = await Game.findById(gameId);
        if(!game) {
            return res.status(404).json ({ error: 'Game not found' });
    
        }

        //checking if user has completed this game already
        if (game.completedBy.includes(username)) {
            return res.status(400).json({ error: 'User already completed this game' });
        }

        //Adds user to games completedBy list
        game.completedBy.push(username);
        await game.save();

        let user = await User.findOne({ username });
        if(!user){
            user = new User({ username, password: 'temp', wins: 1});
        } else {
            user.wins += 1;
        
        } 
        await user.save();

        res.json({ message: 'Win recorded', wins: user.wins });

    } catch (error) {
        console.error('Error recording win:', error);
        res.status(500).json({ error: 'Failed to record win' });
    }
});

app.get('/api/highscore/:gameId', async (req, res) => {
    try {
        const game = await Game.findById(req.params.gameId).select('completedBy name');
        if(!game) {
            return res.status(404).json({ error: 'Game not found'});
        }
        res.json ({
            gameId: game._id,
            name: game.name,
            completedBy: game.completedBy,
            completionCount: game.completedBy.length
        });
    } catch (error) {
        console.error('error fetching game highscore:', error);
        res.status(500).json({ error: 'Failed to fetch game highscore' });
    }
});

//FRONTEND

const frontend_dir = path.join(path.resolve(), 'dist')

app.use(express.static(frontend_dir));
app.get('*', function (req, res) {
    res.sendFile(path.join(frontend_dir, "index.html"));
});


app.listen(process.env.PORT || 8000, function() {
    console.log("Starting server now...")
})
