
import { useEffect, useMemo, useState } from "react";
import {
  Brain,
  CheckCircle2,
  XCircle,
  Trophy,
  Clock3,
  RotateCcw,
  ChevronRight,
  Target,
  BookOpen,
  History,
  Sparkles,
} from "lucide-react";
import "./Quizzes.css";

const questionBank = {
  Python: [
    {
      question: "Which keyword is used to define a function in Python?",
      options: ["function", "define", "def", "fun"],
      answer: 2,
      explanation: "Python uses the def keyword to define a function.",
    },
    {
      question: "What is the output of len([10, 20, 30])?",
      options: ["2", "3", "4", "30"],
      answer: 1,
      explanation: "The list contains three elements, so len() returns 3.",
    },
    {
      question: "Which data structure stores key-value pairs?",
      options: ["List", "Tuple", "Set", "Dictionary"],
      answer: 3,
      explanation: "A dictionary stores data as key-value pairs.",
    },
    {
      question: "Which library is commonly used for data analysis?",
      options: ["Pandas", "Turtle", "Pygame", "Tkinter"],
      answer: 0,
      explanation: "Pandas provides DataFrames and tools for data manipulation.",
    },
    {
      question: "What does the range(5) function generate?",
      options: ["1 to 5", "0 to 5", "0 to 4", "5 to 10"],
      answer: 2,
      explanation: "range(5) generates integers from 0 through 4.",
    },
  ],
  SQL: [
    {
      question: "Which SQL command retrieves data from a table?",
      options: ["GET", "SELECT", "FETCH ALL", "OPEN"],
      answer: 1,
      explanation: "SELECT retrieves records from one or more database tables.",
    },
    {
      question: "Which clause filters grouped results?",
      options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
      answer: 2,
      explanation: "HAVING filters groups after GROUP BY has been applied.",
    },
    {
      question: "Which function counts rows?",
      options: ["SUM()", "COUNT()", "TOTAL()", "NUMBER()"],
      answer: 1,
      explanation: "COUNT() returns the number of rows or non-null values.",
    },
    {
      question: "Which JOIN returns only matching rows from both tables?",
      options: ["LEFT JOIN", "RIGHT JOIN", "FULL JOIN", "INNER JOIN"],
      answer: 3,
      explanation: "INNER JOIN returns records with matching values in both tables.",
    },
    {
      question: "Which command permanently removes a table?",
      options: ["DELETE", "DROP", "REMOVE", "CLEAR"],
      answer: 1,
      explanation: "DROP TABLE removes the table structure and its stored data.",
    },
  ],
  Excel: [
    {
      question: "Which function calculates the average?",
      options: ["SUM()", "COUNT()", "AVERAGE()", "MEAN()"],
      answer: 2,
      explanation: "AVERAGE() calculates the arithmetic mean of selected values.",
    },
    {
      question: "Which feature summarizes large datasets?",
      options: ["WordArt", "Pivot Table", "Text Box", "Page Layout"],
      answer: 1,
      explanation: "Pivot Tables summarize, group, and analyze large datasets.",
    },
    {
      question: "Which function looks up a value vertically?",
      options: ["VLOOKUP()", "SUMIF()", "LEFT()", "ROUND()"],
      answer: 0,
      explanation: "VLOOKUP searches the first column of a range for a matching value.",
    },
    {
      question: "Which symbol starts an Excel formula?",
      options: ["#", "@", "=", "&"],
      answer: 2,
      explanation: "Excel formulas begin with the equals sign.",
    },
    {
      question: "Which function counts non-empty cells?",
      options: ["COUNT()", "COUNTA()", "COUNTBLANK()", "SUM()"],
      answer: 1,
      explanation: "COUNTA() counts cells containing any type of value.",
    },
  ],
  "Machine Learning": [
    {
      question: "Which algorithm is commonly used for classification?",
      options: ["Linear Regression", "Logistic Regression", "K-Means only", "PCA"],
      answer: 1,
      explanation: "Logistic Regression is a commonly used classification algorithm.",
    },
    {
      question: "What is overfitting?",
      options: [
        "Model performs poorly on training data",
        "Model memorizes training patterns and generalizes poorly",
        "Model has no parameters",
        "Model always predicts the mean",
      ],
      answer: 1,
      explanation: "Overfitting occurs when a model learns training-specific patterns that do not generalize well.",
    },
    {
      question: "Which metric is useful for evaluating classification?",
      options: ["Accuracy", "Mean Absolute Error only", "R-squared only", "RMSE only"],
      answer: 0,
      explanation: "Accuracy measures the proportion of correct predictions.",
    },
    {
      question: "Which learning type uses labeled examples?",
      options: ["Unsupervised", "Reinforcement", "Supervised", "Self-organizing"],
      answer: 2,
      explanation: "Supervised learning trains models using labeled input-output examples.",
    },
    {
      question: "What does clustering do?",
      options: [
        "Groups similar data points",
        "Deletes duplicate rows",
        "Predicts only continuous values",
        "Sorts columns alphabetically",
      ],
      answer: 0,
      explanation: "Clustering groups observations based on their similarity.",
    },
  ],
};

const EMPTY_QUESTIONS = [];

const topics = [
  {
    name: "Python",
    description: "Programming fundamentals and data structures",
    icon: "python",
    color: "purple",
    questions: 5,
    duration: "5–7 min",
  },
  {
    name: "SQL",
    description: "Queries, filtering, joins and aggregation",
    icon: "sql",
    color: "blue",
    questions: 5,
    duration: "5–7 min",
  },
  {
    name: "Excel",
    description: "Functions, formulas and data analysis",
    icon: "excel",
    color: "green",
    questions: 5,
    duration: "5–7 min",
  },
  {
    name: "Machine Learning",
    description: "Algorithms, evaluation and model concepts",
    icon: "ml",
    color: "orange",
    questions: 5,
    duration: "5–7 min",
  },
];

const HISTORY_KEY = "studyflow_quiz_history";

const getHistory = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const Quizzes = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);
  const [history, setHistory] = useState(getHistory);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.error("Unable to save quiz history:", error);
    }
  }, [history]);

  const questions = selectedTopic
    ? questionBank[selectedTopic] || EMPTY_QUESTIONS
    : EMPTY_QUESTIONS;

  const score = useMemo(
    () =>
      questions.reduce(
        (total, question, index) =>
          total + (answers[index] === question.answer ? 1 : 0),
        0
      ),
    [questions, answers]
  );

  const answeredCount = Object.keys(answers).length;

  const startQuiz = (topic) => {
    setSelectedTopic(topic);
    setCurrentQuestion(0);
    setAnswers({});
    setShowExplanation(false);
    setFinished(false);
  };

  const selectAnswer = (optionIndex) => {
    if (showExplanation || finished) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionIndex,
    }));

    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setShowExplanation(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const finalScore = questions.reduce(
      (total, question, index) =>
        total + (answers[index] === question.answer ? 1 : 0),
      0
    );

    const result = {
      id: `${Date.now()}`,
      topic: selectedTopic,
      score: finalScore,
      total: questions.length,
      percentage: questions.length
        ? Math.round((finalScore / questions.length) * 100)
        : 0,
      completedAt: new Date().toISOString(),
    };

    setHistory((previous) => [result, ...previous].slice(0, 30));
    setFinished(true);
  };

  const backToTopics = () => {
    setSelectedTopic(null);
    setAnswers({});
    setCurrentQuestion(0);
    setShowExplanation(false);
    setFinished(false);
  };

  const clearHistory = () => {
    if (window.confirm("Clear your saved quiz history?")) {
      setHistory([]);
    }
  };

  const averageScore =
    history.length > 0
      ? Math.round(
          history.reduce((total, item) => total + item.percentage, 0) /
            history.length
        )
      : 0;

  const bestScore =
    history.length > 0
      ? Math.max(...history.map((item) => item.percentage))
      : 0;

  const question = questions[currentQuestion];

  return (
    <div className="quizzes-page">
      <section className="quiz-hero">
        <div className="quiz-hero-content">
          <span className="quiz-eyebrow">
            <Sparkles size={14} /> KNOWLEDGE CHECK
          </span>
          <h1>Test Your Knowledge</h1>
          <p>
            Strengthen your learning with focused quizzes. Track your results,
            understand mistakes, and improve one question at a time.
          </p>
        </div>
        <div className="quiz-hero-icon">
          <Brain size={48} />
        </div>
      </section>

      <section className="quiz-stats">
        <div className="quiz-stat-card">
          <span className="quiz-stat-icon purple">
            <BookOpen size={20} />
          </span>
          <div>
            <p>Quizzes completed</p>
            <strong>{history.length}</strong>
          </div>
        </div>

        <div className="quiz-stat-card">
          <span className="quiz-stat-icon green">
            <Target size={20} />
          </span>
          <div>
            <p>Average score</p>
            <strong>{averageScore}%</strong>
          </div>
        </div>

        <div className="quiz-stat-card">
          <span className="quiz-stat-icon orange">
            <Trophy size={20} />
          </span>
          <div>
            <p>Best score</p>
            <strong>{bestScore}%</strong>
          </div>
        </div>

        <div className="quiz-stat-card">
          <span className="quiz-stat-icon blue">
            <History size={20} />
          </span>
          <div>
            <p>Available topics</p>
            <strong>{topics.length}</strong>
          </div>
        </div>
      </section>

      {!selectedTopic ? (
        <>
          <div className="quiz-section-heading">
            <div>
              <h2>Choose a quiz</h2>
              <p>Select a subject to begin your knowledge check.</p>
            </div>
          </div>

          <section className="quiz-topic-grid">
            {topics.map((topic) => (
              <article className="quiz-topic-card" key={topic.name}>
                <div className={`quiz-topic-icon ${topic.color}`}>
                  <Brain size={25} />
                </div>
                <h3>{topic.name}</h3>
                <p>{topic.description}</p>

                <div className="quiz-topic-meta">
                  <span>
                    <BookOpen size={14} /> {topic.questions} questions
                  </span>
                  <span>
                    <Clock3 size={14} /> {topic.duration}
                  </span>
                </div>

                <button
                  className="quiz-start-button"
                  onClick={() => startQuiz(topic.name)}
                >
                  Start quiz <ChevronRight size={17} />
                </button>
              </article>
            ))}
          </section>

          <section className="quiz-history-panel">
            <div className="quiz-history-heading">
              <div>
                <h2>Recent quiz activity</h2>
                <p>Your saved quiz performance.</p>
              </div>
              {history.length > 0 && (
                <button className="quiz-clear-button" onClick={clearHistory}>
                  Clear history
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="quiz-empty-state">
                <History size={30} />
                <h3>No quiz attempts yet</h3>
                <p>Complete your first quiz to see your progress here.</p>
              </div>
            ) : (
              <div className="quiz-history-list">
                {history.slice(0, 8).map((item) => (
                  <div className="quiz-history-item" key={item.id}>
                    <div className="quiz-history-subject">
                      <span className="quiz-history-icon">
                        <Brain size={18} />
                      </span>
                      <div>
                        <strong>{item.topic}</strong>
                        <small>
                          {new Date(item.completedAt).toLocaleDateString()}
                        </small>
                      </div>
                    </div>
                    <div className="quiz-history-result">
                      <strong>{item.score}/{item.total}</strong>
                      <span>{item.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : finished ? (
        <section className="quiz-result-panel">
          <div className="quiz-result-icon">
            <Trophy size={42} />
          </div>
          <span className="quiz-result-eyebrow">QUIZ COMPLETED</span>
          <h2>{score === questions.length ? "Excellent work!" : "Good effort!"}</h2>
          <p className="quiz-result-description">
            You completed the {selectedTopic} knowledge check.
          </p>

          <div className="quiz-score-circle">
            <strong>
              {questions.length
                ? Math.round((score / questions.length) * 100)
                : 0}%
            </strong>
            <span>Your score</span>
          </div>

          <div className="quiz-result-breakdown">
            <div>
              <CheckCircle2 size={19} />
              <strong>{score}</strong>
              <span>Correct</span>
            </div>
            <div>
              <XCircle size={19} />
              <strong>{questions.length - score}</strong>
              <span>Incorrect</span>
            </div>
            <div>
              <Target size={19} />
              <strong>{questions.length}</strong>
              <span>Total</span>
            </div>
          </div>

          <div className="quiz-result-actions">
            <button
              className="quiz-start-button"
              onClick={() => startQuiz(selectedTopic)}
            >
              <RotateCcw size={17} /> Try again
            </button>
            <button className="quiz-secondary-button" onClick={backToTopics}>
              Back to quizzes
            </button>
          </div>
        </section>
      ) : question ? (
        <section className="quiz-question-panel">
          <div className="quiz-question-top">
            <button className="quiz-back-button" onClick={backToTopics}>
              ← All quizzes
            </button>
            <span>{selectedTopic}</span>
          </div>

          <div className="quiz-progress-info">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span>
              {Math.round(
                ((currentQuestion + 1) / questions.length) * 100
              )}%
            </span>
          </div>

          <div className="quiz-progress-track">
            <div
              className="quiz-progress-fill"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <div className="quiz-question-content">
            <span className="quiz-question-label">
              QUESTION {currentQuestion + 1}
            </span>
            <h2>{question.question}</h2>

            <div className="quiz-options">
              {question.options.map((option, index) => {
                const selected = answers[currentQuestion] === index;
                const correct = question.answer === index;

                let className = "quiz-option";

                if (showExplanation && correct) {
                  className += " correct";
                } else if (showExplanation && selected && !correct) {
                  className += " incorrect";
                } else if (selected) {
                  className += " selected";
                }

                return (
                  <button
                    key={option}
                    className={className}
                    onClick={() => selectAnswer(index)}
                    disabled={showExplanation}
                  >
                    <span className="quiz-option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {showExplanation && correct && (
                      <CheckCircle2 size={19} />
                    )}
                    {showExplanation && selected && !correct && (
                      <XCircle size={19} />
                    )}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="quiz-explanation">
                <strong>
                  {answers[currentQuestion] === question.answer
                    ? "Correct answer!"
                    : "Not quite. Learn from this one!"}
                </strong>
                <p>{question.explanation}</p>
              </div>
            )}

            <div className="quiz-question-footer">
              <span>
                {answeredCount} of {questions.length} answered
              </span>
              <button
                className="quiz-next-button"
                disabled={!showExplanation}
                onClick={nextQuestion}
              >
                {currentQuestion === questions.length - 1
                  ? "View results"
                  : "Next question"}
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
};

export default Quizzes;
