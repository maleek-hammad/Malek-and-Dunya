export var QuestionStatus;
(function (QuestionStatus) {
    QuestionStatus["initial"] = "initial";
    QuestionStatus["Answered"] = "answered";
    QuestionStatus["NotAnswered"] = "needs-review";
    QuestionStatus["Marked"] = "marked";
    QuestionStatus["Current"] = "current";
})(QuestionStatus || (QuestionStatus = {}));

export const questions = [
    {
        number: 1,
        status: QuestionStatus.initial,
        ques: "What does ITI stand for in Egypt?",
        answers: [
            "Information Technology Institute",
            "International Training Institution",
            "Internet Technology Industry",
            "Information Training International",
        ],
        correctAnswer: 0,
    },
    {
        number: 2,
        status: QuestionStatus.initial,
        ques: "What is the main goal of the ITI?",
        answers: [
            "Providing entertainment activities.",
            "Preparing qualified graduates for the IT industry.",
            "Teaching only foreign languages.",
            "Organizing sports competitions.",
        ],
        correctAnswer: 1,
    },
    {
        number: 3,
        status: QuestionStatus.initial,
        ques: "Which of the following is an important skill for ITI trainees?",
        answers: [
            "Avoiding teamwork.",
            "Memorizing information without understanding.",
            "Problem-solving and communication skills.",
            "Working without planning.",
        ],
        correctAnswer: 2,
    },
    {
        number: 4,
        status: QuestionStatus.initial,
        ques: "Why is teamwork important during ITI training?",
        answers: [
            "It helps trainees learn from each other and complete projects.",
            "It allows one person to do all the work.",
            "It eliminates the need for communication.",
            "It makes projects unnecessary.",
        ],
        correctAnswer: 0,
    },
    {
        number: 5,
        status: QuestionStatus.initial,
        ques: "What should an ITI trainee do when facing a difficult technical problem?",
        answers: [
            "Ignore the problem.",
            "Stop learning completely.",
            "Analyze the problem and search for a suitable solution.",
            "Copy someone else's work without understanding.",
        ],
        correctAnswer: 2,
    },
    {
        number: 6,
        status: QuestionStatus.initial,
        ques: "How many points are usually needed to win a table tennis game?",
        answers: [
            "10 points",
            "11 points",
            "15 points",
            "21 points",
        ],
        correctAnswer: 1,
    },
    {
        number: 7,
        status: QuestionStatus.initial,
        ques: "What happens if the score becomes 10-10 in table tennis?",
        answers: [
            "The game immediately ends.",
            "The players restart the game.",
            "A player must win by two points.",
            "The game is cancelled.",
        ],
        correctAnswer: 2,
    },
    {
        number: 8,
        status: QuestionStatus.initial,
        ques: "How many times does each player serve before the service changes?",
        answers: [
            "Once",
            "Twice",
            "Three times",
            "Four times",
        ],
        correctAnswer: 1,
    },
    {
        number: 9,
        status: QuestionStatus.initial,
        ques: "What is the correct way to hold a table tennis racket?",
        answers: [
            "Using your foot.",
            "Holding it with both hands all the time.",
            "Using a comfortable grip such as Shakehand or Penhold.",
            "Holding it by the rubber surface.",
        ],
        correctAnswer: 2,
    },
    {
        number: 10,
        status: QuestionStatus.initial,
        ques: "What happens if the ball touches the net during a serve but still lands correctly?",
        answers: [
            "The server automatically loses the point.",
            "The serve is repeated.",
            "The receiver wins the game.",
            "The match ends.",
        ],
        correctAnswer: 1,
    },
    {
        number: 11,
        status: QuestionStatus.initial,
        ques: "Which skill helps a player return fast and difficult shots?",
        answers: [
            "Quick reflexes and good positioning.",
            "Standing completely still.",
            "Closing their eyes.",
            "Ignoring the opponent's movement.",
        ],
        correctAnswer: 0,
    },
    {
        number: 12,
        status: QuestionStatus.initial,
        ques: "What is the purpose of a warm-up before playing table tennis?",
        answers: [
            "To make the game longer.",
            "To avoid practicing.",
            "To reduce concentration.",
            "To prepare the muscles and reduce the risk of injury.",
        ],
        correctAnswer: 3,
    },
    {
        number: 13,
        status: QuestionStatus.initial,
        ques: "What is a topspin shot in table tennis?",
        answers: [
            "A shot with no rotation.",
            "A shot where the ball rotates forward.",
            "A shot that always goes outside the table.",
            "A shot played only with the left hand.",
        ],
        correctAnswer: 1,
    },
    {
        number: 14,
        status: QuestionStatus.initial,
        ques: "What should a player focus on during a table tennis match?",
        answers: [
            "Only hitting the ball as hard as possible.",
            "Watching the audience.",
            "Ball control, positioning, and anticipating the opponent's shots.",
            "Ignoring the score.",
        ],
        correctAnswer: 2,
    },
    {
        number: 15,
        status: QuestionStatus.initial,
        ques: "How many games must a player win to win a best-of-five table tennis match?",
        answers: [
            "One game",
            "Two games",
            "Five games",
            "Three games",
        ],
        correctAnswer: 3,
    },
    {
        number: 16,
        status: QuestionStatus.initial,
        ques: "What is one benefit of playing table tennis regularly?",
        answers: [
            "Improving coordination, reflexes, and concentration.",
            "Reducing hand-eye coordination.",
            "Making the body less active.",
            "Preventing all physical movement.",
        ],
        correctAnswer: 0,
    },
    {
        number: 17,
        status: QuestionStatus.initial,
        ques: "What is the best way to improve your table tennis performance?",
        answers: [
            "Playing without practicing.",
            "Practicing regularly and learning from mistakes.",
            "Avoiding difficult opponents.",
            "Using only one type of shot.",
        ],
        correctAnswer: 1,
    },
    {
        number: 18,
        status: QuestionStatus.initial,
        ques: "What happens if a player touches the playing surface with their free hand during a rally?",
        answers: [
            "They automatically win the point.",
            "Nothing happens.",
            "They lose the point.",
            "The match restarts.",
        ],
        correctAnswer: 2,
    },
    {
        number: 19,
        status: QuestionStatus.initial,
        ques: "Why is time management important for ITI trainees?",
        answers: [
            "It allows them to avoid assignments.",
            "It makes deadlines less important.",
            "It reduces the need for planning.",
            "It helps them balance studying, projects, and personal activities.",
        ],
        correctAnswer: 3,
    },
    {
        number: 20,
        status: QuestionStatus.initial,
        ques: "What is the most important quality for success in both ITI training and table tennis?",
        answers: [
            "Consistency, patience, and continuous improvement.",
            "Giving up after the first failure.",
            "Depending entirely on luck.",
            "Avoiding challenges.",
        ],
        correctAnswer: 0,
    },
];