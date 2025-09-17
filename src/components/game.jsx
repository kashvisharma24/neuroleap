import React, { useState } from 'react';
import firstImage from "./first.jpg";
import secondImage from "./ffirst.jpg";
import thirdImage from "./third.png";

// Expanded game data with 10 questions
const gameData = [
    { sound: 'ph', words: ['phone', 'graph', 'trophy'], correctWord: 'phone' },
    { sound: 'ch', words: ['ship', 'chair', 'when'], correctWord: 'chair' },
    { sound: 'sh', words: ['share', 'catch', 'thumb'], correctWord: 'share' },
    { sound: 'th', words: ['think', 'tank', 'thank'], correctWord: 'think' },
    { sound: 'wh', words: ['what', 'white', 'witch'], correctWord: 'what' },
    { sound: 'ck', words: ['chick', 'sick', 'kick'], correctWord: 'chick' },
    { sound: 'ee', words: ['see', 'meet', 'been'], correctWord: 'see' },
    { sound: 'oo', words: ['book', 'look', 'took'], correctWord: 'book' },
    { sound: 'ai', words: ['rain', 'pain', 'faint'], correctWord: 'rain' },
    { sound: 'oa', words: ['boat', 'road', 'toad'], correctWord: 'boat' },
];

function Game() {
    const [currentRound, setCurrentRound] = useState(0);
    const [selectedWord, setSelectedWord] = useState(null);
    const [feedback, setFeedback] = useState('');
    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);

    const handleWordSelect = (word) => {
        setSelectedWord(word);
        if (word === gameData[currentRound].correctWord) {
            setFeedback('Correct! 🎉');
            setScore((prevScore) => prevScore + 1);
        } else {
            setFeedback('Try again! 🤔');
        }
    };

    const nextRound = () => {
        setFeedback('');
        setSelectedWord(null);
        if (currentRound < gameData.length - 1) {
            setCurrentRound((prev) => prev + 1);
        } else {
            setIsGameOver(true); // End the game
        }
    }

    // Renders the final score screen
    const renderEndScreen = () => {
        let message = '';
        let emoji = '';
        let imageToDisplay = null; // Will store the imported image

        if (score <= 4) {
            message = "It's okay, we'll get there!";
            emoji = '💪';
            imageToDisplay = secondImage; // Use the imported image for this score range
        } else if (score <= 7) {
            message = "Wow, you're learning fast!";
            emoji = '🧠';
            imageToDisplay = firstImage; // Use the imported image for this score range
        } else {
            message = "LOOK AT YOU GO!";
            emoji = '🚀';
            imageToDisplay = thirdImage; // Use the imported image for this score range
        }

        return (
            <div className="end-screen">
                <h3>Game Over!</h3>
                <p>Your Score: {score} / {gameData.length}</p>
                <h2>{message} {emoji}</h2>
                {imageToDisplay && ( // Only render the image if an image is assigned
                    <img src={imageToDisplay} alt={message} style={{ maxWidth: '200px', margin: '20px auto', display: 'block' }}/>
                )}
                <button onClick={() => window.location.reload()} className="game-button">Play Again</button>
            </div>
        );
    };

    if (isGameOver) {
        return renderEndScreen();
    }

    const currentProblem = gameData[currentRound];

    return (
        <div className="game-view">
            <h3>Phonological Awareness Game</h3>
            <p>Select the word that contains the '<strong>{currentProblem.sound}</strong>' sound:</p>
            <div>
                {currentProblem.words.map((word) => (
                    <button
                        key={word}
                        onClick={() => handleWordSelect(word)}
                        className={`game-button ${selectedWord === word ? 'selected' : ''}`}
                        disabled={!!feedback}
                    >
                        {word}
                    </button>
                ))}
            </div>

            {feedback && (
                <div>
                    <p className={`feedback ${feedback.includes('Correct') ? 'correct' : 'incorrect'}`}>
                        {feedback}
                    </p>
                    <button onClick={nextRound} className="game-button">Next Question</button>
                </div>
            )}
        </div>
    );
}

export default Game;