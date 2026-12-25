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
        ques: "Is checking your partner's phone without permission ever justified?",
        answers: [
            "Yes, if you suspect they are hiding something.",
            "No, privacy should remain respected even during conflict.",
            "Only when both partners have shared passwords.",
            "Yes, because trust requires complete transparency.",
        ],
        correctAnswer: 1,
    },
    {
        number: 2,
        status: QuestionStatus.initial,
        ques: "Can jealousy be considered a sign of love?",
        answers: [
            "Yes, because it proves emotional attachment.",
            "No, jealousy always means a relationship is unhealthy.",
            "It can be a normal emotion, but controlling behavior is never justified.",
            "Yes, as long as it does not lead to arguments.",
        ],
        correctAnswer: 2,
    },
    {
        number: 3,
        status: QuestionStatus.initial,
        ques: "Should someone stay in a relationship because their partner promises to change?",
        answers: [
            "Yes, promises show commitment.",
            "Only if the partner has apologized sincerely.",
            "No, because past mistakes can never be forgiven.",
            "Change should be judged by consistent actions, not promises alone.",
        ],
        correctAnswer: 3,
    },
    {
        number: 4,
        status: QuestionStatus.initial,
        ques: "Is sacrificing your personal goals for your partner a healthy form of love?",
        answers: [
            "Yes, love sometimes requires giving up everything.",
            "Only when the sacrifice is mutual and freely chosen.",
            "No, personal goals should always come first.",
            "Yes, because relationships require complete compromise.",
        ],
        correctAnswer: 1,
    },
    {
        number: 5,
        status: QuestionStatus.initial,
        ques: "If your partner feels uncomfortable with one of your friendships, what is the healthiest response?",
        answers: [
            "End the friendship immediately to avoid conflict.",
            "Ignore your partner because friendships are always separate.",
            "Discuss the concern and agree on respectful boundaries without control.",
            "Ask your partner to accept the friendship without discussion.",
        ],
        correctAnswer: 2,
    },
    {
        number: 6,
        status: QuestionStatus.initial,
        ques: "Can emotional manipulation happen even when someone claims to have good intentions?",
        answers: [
            "No, manipulation always requires harmful intentions.",
            "Yes, the impact of behavior matters even when intentions seem good.",
            "Only when the behavior is repeated intentionally.",
            "No, good intentions make controlling behavior acceptable.",
        ],
        correctAnswer: 1,
    },
    {
        number: 7,
        status: QuestionStatus.initial,
        ques: "Should forgiveness automatically mean giving someone another chance?",
        answers: [
            "Yes, otherwise forgiveness is not genuine.",
            "No, forgiveness and rebuilding a relationship are separate decisions.",
            "Only when the person has suffered enough.",
            "Yes, if the relationship has lasted for a long time.",
        ],
        correctAnswer: 1,
    },
    {
        number: 8,
        status: QuestionStatus.initial,
        ques: "Is it healthy to share every detail of your life with your partner?",
        answers: [
            "Yes, complete sharing is the only foundation of trust.",
            "No, partners should keep most things private.",
            "Healthy relationships allow openness while respecting individual privacy.",
            "Only if both partners have identical expectations.",
        ],
        correctAnswer: 2,
    },
    {
        number: 9,
        status: QuestionStatus.initial,
        ques: "When a relationship repeatedly causes emotional distress, what should matter most?",
        answers: [
            "How much time and effort has already been invested.",
            "Whether the other person is willing to apologize.",
            "The relationship's potential if things eventually improve.",
            "The ongoing impact on well-being and whether meaningful change is happening.",
        ],
        correctAnswer: 3,
    },
    {
        number: 10,
        status: QuestionStatus.initial,
        ques: "Can a relationship be considered healthy if one partner has more power in decision-making?",
        answers: [
            "Yes, if the more dominant partner makes better decisions.",
            "Yes, because every relationship naturally has a leader.",
            "It depends on whether both partners freely agree and have an equal voice.",
            "No, partners must make every decision together.",
        ],
        correctAnswer: 2,
    },
];
