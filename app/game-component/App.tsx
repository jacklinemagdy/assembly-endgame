
import { useState } from "react"
import { languages } from "./Languages"
import { getRandomWord } from "./Utils"
import Header from "./components/Header"
import ConfettiContainer from "./components/ConfettiContainer"
import GameStatus from "./components/GameStatus"
import LanguageChips from "./components/LanguageChips"
import WordLetters from "./components/WordLetters"
import Keyboard from "./components/Keyboard"
import NewGameButton from "./components/NewGameButton"


export default function App() {

    const [currentWord, setCurrentWord] = useState<string>(():string => getRandomWord())
    const [guessedLetters, setGuessedLetters] = useState<string[]>([])

    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const wrongGuessCount: number = guessedLetters.filter((letter: string): boolean => !currentWord.includes(letter)).length
    const isGameWon: boolean = currentWord.split("").every((letter: string): boolean => guessedLetters.includes(letter))
    const isGameLost: boolean = wrongGuessCount >= languages.length - 1
    const isGameOver: boolean = isGameWon || isGameLost
    const lastGuessedLetter: string | undefined = guessedLetters[guessedLetters.length - 1]
    const isLastGuessIncorrect: string | boolean = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

    function addGuessedLetter(letter:string): void {
        setGuessedLetters((prevLetters: string[]): string[] =>
            prevLetters.includes(letter) ?
                prevLetters :
                [...prevLetters, letter]
        )
    }

    function startNewGame(): void {
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }

    return (
        <main>
            <ConfettiContainer isGameWon={isGameWon}/>
            <Header />
            <GameStatus 
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isGameOver={isGameOver}
                isLastGuessIncorrect={isLastGuessIncorrect}
                wrongGuessCount={wrongGuessCount}
            />
            <LanguageChips
                languages={languages}
                wrongGuessCount={wrongGuessCount}
            />
            <WordLetters
                currentWord={currentWord}
                isGameLost={isGameLost}
                guessedLetters={guessedLetters}
            />
            <Keyboard
                alphabet={alphabet}
                guessedLetters={guessedLetters}
                currentWord={currentWord}
                isGameOver={isGameOver}
                addGuessedLetter={addGuessedLetter}
            />
            <NewGameButton
                isGameOver={isGameOver}
                startNewGame={startNewGame}
            />
        </main>
    )
}
    