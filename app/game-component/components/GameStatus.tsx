import { getFarewellText } from "../Utils"
import { languages } from "../Languages"
import type { JSX } from "react"

type GameStatusProps = {
    isGameWon: boolean,
    isGameLost: boolean,
    isGameOver: boolean,
    isLastGuessIncorrect: string | boolean,
    wrongGuessCount: number
}

export default function GameStatus({isGameWon, isGameLost, isGameOver, isLastGuessIncorrect, wrongGuessCount}:GameStatusProps):JSX.Element{
    return (
        <section
            className={`game-status ${isGameWon ? "won" : isGameLost ? "lost" : !isGameOver && isLastGuessIncorrect ? "farewell" : ""}`}
        >
            {!isGameOver && isLastGuessIncorrect && (
                <p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>
            )}
            {isGameWon && (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )}
            {isGameLost && (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )}
        </section>
    ) 
    
}

