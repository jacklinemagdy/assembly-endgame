import type { JSX } from "react"

type KeyboardProps = {
    alphabet: string,
    guessedLetters: string[],
    currentWord: string,
    isGameOver: boolean,
    addGuessedLetter: (letter: string) => void
}

export default function Keyboard({alphabet, guessedLetters, currentWord, isGameOver, addGuessedLetter}: KeyboardProps): JSX.Element {
    const keyboardElements: JSX.Element[] = alphabet.split("").map((letter: string): JSX.Element => {
        const isGuessed: boolean = guessedLetters.includes(letter)
        const isCorrect: boolean = isGuessed && currentWord.includes(letter)
        const iswrong: boolean = isGuessed && !currentWord.includes(letter)
        return (
            <button
                key={letter}
                onClick={() => addGuessedLetter(letter)}
                disabled={isGameOver}
                className={isCorrect ? "correct" : iswrong ? "wrong" : ""}
        >
            {letter.toUpperCase()}
        </button>
        )
    })
    return <section className="keyboard">{keyboardElements}</section>
}