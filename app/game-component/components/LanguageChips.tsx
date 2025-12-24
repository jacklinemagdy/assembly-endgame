import type { Language } from "../Languages"
import type { JSX } from "react"

type LanguageChipsProps = {
    languages: Language[],
    wrongGuessCount: number
}


export default function LanguageChips({languages, wrongGuessCount}:LanguageChipsProps): JSX.Element {
    const languageElements: JSX.Element[] = languages.map((lang: Language, index: number): JSX.Element => {
        const isLanguageLost: boolean = index < wrongGuessCount
        const style:Omit<Language,"name"> = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        return (
            <span
                style={style}
                className={`chip ${isLanguageLost ? "lost" : ""}`}
                key={lang.name}
            >
                {lang.name}
            </span>
        )
    })
    return <section className="language-chips">{languageElements}</section>
}


    