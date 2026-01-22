export const Question = ({
    questionData,
    currentIndex,
    selectedAnswer,
    onSelect,
    options, // shuffled options passed from parent
}) => {
    return (
        <div>
            <p className="question-text">
                Question {currentIndex + 1} : {questionData.question}
            </p>

            <ul className="options">
                {options.map((option, index) => (
                    <li key={index}>
                        <label>
                            <input
                                type="radio"
                                name={`option-${currentIndex}`}
                                value={option}
                                checked={selectedAnswer === option}
                                onChange={() => onSelect(option)}
                            />
                            {option}
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    );
};
