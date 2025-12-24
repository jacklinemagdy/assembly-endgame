import type { JSX } from "react"

type WordLettersProps = {
    currentWord: string,
    isGameLost: boolean,
    guessedLetters: string[]
}

export default function WordLetters({currentWord, isGameLost, guessedLetters}: WordLettersProps): JSX.Element {
    return (
        <section className="word">
            {currentWord.split("").map((letter: string, index: number): JSX.Element => {
            const shouldRevealLetter: boolean = isGameLost || guessedLetters.includes(letter)
            return (
                <span
                    key={index}
                    className={isGameLost && !guessedLetters.includes(letter) ? "missed-letter" : ""}
                >
                    {shouldRevealLetter ? letter.toUpperCase() : ""}
                </span>
        )
    })}
        </section>
    )
}