import axios from "axios";
import { useState } from "react";
import { Question } from "./question.jsx";

export const QuizApp = () => {
    const [quizStart, setQuizStart] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [currentIndexNum, setCurrentIndexNum] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [shuffledOptions, setShuffledOptions] = useState([]);


    function start() {
        resetQuiz();
        getQuestions();
        setQuizStart(true);
    }

    function resetQuiz() {
        setQuestions([]);
        setCurrentIndexNum(0);
        setAnswers({});
        setShowResult(false);
        setScore(0);
        setQuizStart(false);
    }

    async function getQuestions() {
        try {
            const response = await axios.get(
                "https://the-trivia-api.com/api/questions"
            );

            const questionsData = response.data;

            // 🔹 shuffle options for each question ONCE
            const shuffled = questionsData.map(q => {
                const options = [...q.incorrectAnswers, q.correctAnswer];
                return options.sort(() => Math.random() - 0.5);
            });

            // ✅ set state
            setQuestions(questionsData);
            setShuffledOptions(shuffled);

        } catch (error) {
            console.log(error);
        }
    }


    function handleOptionChange(option) {
        setAnswers({
            ...answers,
            [currentIndexNum]: option,
        });
    }

    function calculateScore() {
        let total = 0;

        questions.forEach((q, index) => {
            if (answers[index] === q.correctAnswer) {
                total += 10;
            }
        });

        setScore(total);
    }

    function next() {
        if (currentIndexNum < questions.length - 1) {
            setCurrentIndexNum(currentIndexNum + 1);
        } else {
            calculateScore();
            setShowResult(true);
        }
    }

    function previous() {
        if (currentIndexNum > 0) {
            setCurrentIndexNum(currentIndexNum - 1);
        }
    }

    const percentage = (score / (questions.length * 10)) * 100;

    function getMessage() {
        if (percentage > 80) return "🎉 Excellent!";
        if (percentage >= 50) return "👏 Good effort!";
        return "😕 Try again!";
    }

    return (
        <div className="quiz-container">
            <h1 className="quiz-heading">Quiz App</h1>
            {!quizStart && <button className="start-btn" onClick={start}>Start Quiz</button>}

            {quizStart && questions.length > 0 && !showResult && (
                <>
                    <Question
                        questionData={questions[currentIndexNum]}
                        currentIndex={currentIndexNum}
                        selectedAnswer={answers[currentIndexNum]}
                        onSelect={handleOptionChange}
                        options={shuffledOptions[currentIndexNum]}
                    />

                    <button onClick={previous} disabled={currentIndexNum === 0}>
                        Previous
                    </button>

                    <button
                        onClick={next}
                        disabled={!answers[currentIndexNum]}
                    >
                        {currentIndexNum === questions.length - 1
                            ? "Submit"
                            : "Next"}
                    </button>
                </>
            )}

            {showResult && (
                <div className="result-card">
                    <div className="score-circle">
                        <p>Your Score</p>
                        <h2>{score}/{questions.length * 10}</h2>
                    </div>
                    <h3 className="result-message">{getMessage()}</h3>
                    <button className="retry-btn" onClick={start}>Retry Quiz</button>
                </div>
            )}
        </div>
    );
};
