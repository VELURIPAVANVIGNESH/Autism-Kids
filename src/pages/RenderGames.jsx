import React, { useState, useEffect } from 'react'; // eslint-disable-line no-unused-vars
import { Trophy, Volume2, Square, ChevronLeft, Users, Smile, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArcadeMarquee = ({ totalScore }) => {
    return (
        <div className="bg-slate-100 text-gray-800 py-6 px-4 shadow-sm border-b border-gray-200">
            <div className="container mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-wide text-blue-700">
                    Social Skills Practice
                </h1>
                <p className="text-lg mt-2 text-gray-600">Learn and practice friendship skills</p>
                <div className="flex justify-center items-center space-x-4 mt-4">
                    <Trophy className="w-8 h-8 text-blue-600" />
                    <span className="text-2xl font-semibold bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
                        Score: {totalScore} ⭐
                    </span>
                    <Trophy className="w-8 h-8 text-blue-600" />
                </div>
                <div className="mt-6">
                    <Link to={'/'} className="inline-flex items-center px-6 py-2 bg-white hover:bg-gray-50 transition-colors text-gray-700 font-medium rounded-lg shadow-sm border border-gray-200">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Go Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

const ArcadeSelection = ({ activeGame, setActiveGame }) => {
    const games = [
        { id: 'compliment', name: 'Kind Words', icon: '😊', color: 'bg-blue-50 border-blue-200', description: 'Practice giving compliments' },
        { id: 'teamwork', name: 'Working Together', icon: '🤝', color: 'bg-green-50 border-green-200', description: 'Learn about teamwork' },
        { id: 'listening', name: 'Good Listening', icon: '👂', color: 'bg-purple-50 border-purple-200', description: 'Practice listening skills' }
    ];

    return (
        <div className="py-8 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-700">Choose an Activity</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {games.map((game) => (
                        <div
                            key={game.id}
                            onClick={() => setActiveGame(game.id)}
                            className={`${game.color} rounded-xl p-6 shadow-sm border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${activeGame === game.id ? 'ring-2 ring-blue-400 ring-offset-2' : ''}`}
                        >
                            <div className="text-center">
                                <div className="text-4xl mb-3">{game.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-700 mb-2">{game.name}</h3>
                                <p className="text-sm text-gray-600 mb-3">{game.description}</p>
                                <div className="bg-white rounded-md p-2 border border-gray-200">
                                    <span className="text-blue-600 font-medium">Start Activity</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ComplimentCreatorGame = ({ onScoreUpdate, onBack }) => {
    const [currentScenario, setCurrentScenario] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedCompliment, setSelectedCompliment] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isReading, setIsReading] = useState(false);
    const [speechSynthesis, setSpeechSynthesis] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            setSpeechSynthesis(window.speechSynthesis);
        }
    }, []);

    const scenarios = [
        {
            scenario: "Your friend drew a cool picture. What do you say?",
            image: "🎨",
            options: [
                { text: "Wow, your drawing is so creative!", correct: true, icon: "😊" },
                { text: "That's okay, but mine is better.", correct: false, icon: "😐" },
                { text: "Why did you draw that?", correct: false, icon: "🤔" }
            ],
            explanation: "Kind compliments make your friend feel proud and happy!"
        },
        {
            scenario: "Your classmate helped clean up the classroom. What do you say?",
            image: "🧹",
            options: [
                { text: "Thanks for helping, you're awesome!", correct: true, icon: "🤝" },
                { text: "You missed a spot!", correct: false, icon: "😕" },
                { text: "I don't care who cleans up.", correct: false, icon: "😐" }
            ],
            explanation: "Praising helpfulness encourages everyone to work together!"
        },
        {
            scenario: "Your friend is nervous about a school play. What do you say?",
            image: "🎭",
            options: [
                { text: "You're going to be amazing on stage!", correct: true, icon: "⭐" },
                { text: "You're probably going to mess up.", correct: false, icon: "😟" },
                { text: "I don't want to watch the play.", correct: false, icon: "🤷" }
            ],
            explanation: "Encouraging words help your friend feel confident!"
        }
    ];

    const handleCompliment = (complimentIndex) => {
        setSelectedCompliment(complimentIndex);
        setShowFeedback(true);
        if (scenarios[currentScenario].options[complimentIndex].correct) {
            const newScore = score + 15;
            setScore(newScore);
            onScoreUpdate(15);
        }
    };

    const nextScenario = () => {
        if (currentScenario < scenarios.length - 1) {
            setCurrentScenario(currentScenario + 1);
            setSelectedCompliment(null);
            setShowFeedback(false);
            setIsReading(false);
        } else {
            setCurrentScenario(0);
            setSelectedCompliment(null);
            setShowFeedback(false);
            setScore(0);
            setIsReading(false);
        }
    };

    const readAloud = () => {
        if (speechSynthesis && !isReading) {
            const utterance = new SpeechSynthesisUtterance(scenarios[currentScenario].scenario);
            utterance.rate = 0.8;
            utterance.pitch = 1.1;
            utterance.volume = 1;
            utterance.onstart = () => setIsReading(true);
            utterance.onend = () => setIsReading(false);
            utterance.onerror = () => setIsReading(false);
            speechSynthesis.speak(utterance);
        }
    };

    const stopReading = () => {
        if (speechSynthesis) {
            speechSynthesis.cancel();
            setIsReading(false);
        }
    };

    const scenario = scenarios[currentScenario];

    return (
        <div className="bg-gray-50 min-h-screen p-4">
            <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <button
                        onClick={onBack}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors border border-gray-200"
                    >
                        <ChevronLeft size={20} />
                        <span>Back to Activities</span>
                    </button>
                    <div className="text-xl font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">Score: {score} ⭐</div>
                </div>
                <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold text-gray-700 mb-2">Kind Words Practice</h3>
                    <p className="text-lg text-gray-600">Question {currentScenario + 1} of {scenarios.length}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6 mb-6 border border-blue-100">
                    <div className="text-center">
                        <div className="text-6xl mb-4">{scenario.image}</div>
                        <h4 className="text-xl font-semibold text-gray-700 mb-4">{scenario.scenario}</h4>
                        <div className="flex justify-center space-x-4">
                            {!isReading ? (
                                <button
                                    onClick={readAloud}
                                    className="bg-yellow-100 hover:bg-yellow-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 border border-yellow-200 transition-colors"
                                    aria-label="Read scenario aloud"
                                >
                                    <Volume2 size={18} />
                                    <span>Read Aloud</span>
                                </button>
                            ) : (
                                <button
                                    onClick={stopReading}
                                    className="bg-red-100 hover:bg-red-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 border border-red-200 transition-colors"
                                    aria-label="Stop reading aloud"
                                >
                                    <Square size={18} />
                                    <span>Stop</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
                {!showFeedback ? (
                    <div className="space-y-3 mb-6">
                        {scenario.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleCompliment(index)}
                                className="w-full text-left p-4 rounded-lg text-lg font-medium transition-colors bg-gray-50 hover:bg-gray-100 border border-gray-200 flex items-center space-x-4 text-gray-700"
                            >
                                <span className="text-2xl">{option.icon}</span>
                                <span>{option.text}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className={`p-6 rounded-xl text-center mb-6 border-2 ${scenario.options[selectedCompliment].correct
                            ? 'bg-green-50 border-green-200'
                            : 'bg-orange-50 border-orange-200'
                        }`}>
                        <div className="text-3xl mb-2 text-gray-700">
                            {scenario.options[selectedCompliment].correct ? '✓ Well Done!' : '💡 Good Try!'}
                        </div>
                        <p className="text-lg font-medium text-gray-700 mb-3">{scenario.explanation}</p>
                        <button
                            onClick={nextScenario}
                            className="bg-blue-100 hover:bg-blue-200 text-gray-700 px-6 py-2 rounded-lg font-medium border border-blue-200 transition-colors"
                        >
                            {currentScenario < scenarios.length - 1 ? 'Next Question →' : 'Start Over'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const TeamworkChallengeGame = ({ onScoreUpdate, onBack }) => {
    const [draggedItem, setDraggedItem] = useState(null);
    const [teamTasks, setTeamTasks] = useState([]);
    const [soloTasks, setSoloTasks] = useState([]);
    const [score, setScore] = useState(0);
    const [gameCompleted, setGameCompleted] = useState(false);

    const tasks = [
        { id: 1, icon: '📋', text: 'Plan the group poster', type: 'team' },
        { id: 2, icon: '✂', text: 'Cut out paper shapes', type: 'solo' },
        { id: 3, icon: '🎨', text: 'Paint the poster together', type: 'team' },
        { id: 4, icon: '✍', text: 'Write your own name', type: 'solo' },
        { id: 5, icon: '📣', text: 'Present the project as a group', type: 'team' },
        { id: 6, icon: '📖', text: 'Read your own book', type: 'solo' }
    ];

    const [availableTasks, setAvailableTasks] = useState(tasks);

    const handleDragStart = (_e, task) => {
        setDraggedItem(task);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e, boxType) => {
        e.preventDefault();
        if (!draggedItem) return;

        const isCorrect = draggedItem.type === boxType;

        if (isCorrect) {
            if (boxType === 'team') {
                setTeamTasks([...teamTasks, draggedItem]);
            } else {
                setSoloTasks([...soloTasks, draggedItem]);
            }

            setAvailableTasks(availableTasks.filter(t => t.id !== draggedItem.id));
            const newScore = score + 20;
            setScore(newScore);
            onScoreUpdate(20);

            if (availableTasks.length === 1) {
                setGameCompleted(true);
            }
        }

        setDraggedItem(null);
    };

    const resetGame = () => {
        setAvailableTasks(tasks);
        setTeamTasks([]);
        setSoloTasks([]);
        setScore(0);
        setGameCompleted(false);
    };

    return (
        <div className="bg-gray-50 min-h-screen p-4">
            <div className="max-w-6xl mx-auto bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <button
                        onClick={onBack}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors border border-gray-200"
                    >
                        <ChevronLeft size={20} />
                        <span>Back to Activities</span>
                    </button>
                    <div className="text-xl font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">Score: {score} ⭐</div>
                </div>
                <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold text-gray-700 mb-2">Working Together</h3>
                    <p className="text-lg text-gray-600">Sort tasks into Team Work or Individual Work</p>
                </div>
                {gameCompleted && (
                    <div className="text-center mb-6 p-6 bg-green-50 rounded-xl border-2 border-green-200">
                        <h4 className="text-2xl font-bold text-gray-700 mb-3">✓ Great Job!</h4>
                        <p className="text-gray-600 mb-4">You understand teamwork and individual tasks!</p>
                        <button
                            onClick={resetGame}
                            className="px-6 py-2 bg-blue-100 text-gray-700 rounded-lg font-medium hover:bg-blue-200 transition-colors border border-blue-200"
                        >
                            Play Again
                        </button>
                    </div>
                )}
                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                        <h4 className="text-lg font-semibold text-gray-700 mb-4 text-center">Drag These Tasks</h4>
                        <div className="space-y-3">
                            {availableTasks.map((task) => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, task)}
                                    className="p-3 bg-white rounded-lg border border-gray-200 cursor-grab hover:bg-gray-50 transition-colors flex items-center space-x-3 text-gray-700"
                                >
                                    <span className="text-lg">{task.icon}</span>
                                    <span className="font-medium text-sm">{task.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div
                        className="bg-green-50 rounded-xl p-6 border-2 border-green-200 min-h-80"
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, 'team')}
                    >
                        <h4 className="text-lg font-semibold text-gray-700 mb-4 text-center flex items-center justify-center">
                            <Users className="w-5 h-5 mr-2 text-green-600" />
                            Team Work
                        </h4>
                        <div className="space-y-2">
                            {teamTasks.map((task) => (
                                <div key={task.id} className="p-3 bg-green-100 rounded-lg border border-green-200 flex items-center space-x-3 text-gray-700">
                                    <span className="text-lg">{task.icon}</span>
                                    <span className="font-medium text-sm">{task.text}</span>
                                    <span className="ml-auto text-green-600">✓</span>
                                </div>
                            ))}
                            {teamTasks.length === 0 && (
                                <div className="text-center text-green-600 py-8 text-sm">Drop team tasks here</div>
                            )}
                        </div>
                    </div>
                    <div
                        className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200 min-h-80"
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, 'solo')}
                    >
                        <h4 className="text-lg font-semibold text-gray-700 mb-4 text-center flex items-center justify-center">
                            <Smile className="w-5 h-5 mr-2 text-blue-600" />
                            Individual Work
                        </h4>
                        <div className="space-y-2">
                            {soloTasks.map((task) => (
                                <div key={task.id} className="p-3 bg-blue-100 rounded-lg border border-blue-200 flex items-center space-x-3 text-gray-700">
                                    <span className="text-lg">{task.icon}</span>
                                    <span className="font-medium text-sm">{task.text}</span>
                                    <span className="ml-auto text-blue-600">✓</span>
                                </div>
                            ))}
                            {soloTasks.length === 0 && (
                                <div className="text-center text-blue-600 py-8 text-sm">Drop individual tasks here</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ListeningGame = ({ onScoreUpdate, onBack }) => {
    const [currentStatement, setCurrentStatement] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedResponse, setSelectedResponse] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isReading, setIsReading] = useState(false);
    const [gameCompleted, setGameCompleted] = useState(false);
    const [speechSynthesis, setSpeechSynthesis] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            setSpeechSynthesis(window.speechSynthesis);
        }
    }, []);

    const statements = [
        {
            statement: "Your friend says, 'I'm really excited about my new pet!' How do you show you're listening?",
            image: "🐶",
            options: [
                { text: "That's so cool! Tell me about your pet!", correct: true, icon: "😊" },
                { text: "I got a pet too, it's better!", correct: false, icon: "😐" },
                { text: "I'm not interested in pets.", correct: false, icon: "🤷" }
            ],
            explanation: "Asking questions shows you're listening and care about what they say!"
        },
        {
            statement: "Your cousin says, 'I had a bad day at school.' What do you say?",
            image: "😔",
            options: [
                { text: "I'm sorry, what happened?", correct: true, icon: "🤝" },
                { text: "My day was worse!", correct: false, icon: "😤" },
                { text: "Just cheer up!", correct: false, icon: "😊" }
            ],
            explanation: "Showing you care by asking questions helps your friend feel heard!"
        },
        {
            statement: "Your friend says, 'I learned a new game!' How do you respond?",
            image: "🎲",
            options: [
                { text: "Awesome! Can you teach me?", correct: true, icon: "😊" },
                { text: "I already know better games.", correct: false, icon: "😏" },
                { text: "Games are boring.", correct: false, icon: "😑" }
            ],
            explanation: "Showing interest by asking to learn more makes your friend feel valued!"
        }
    ];

    const handleResponse = (responseIndex) => {
        setSelectedResponse(responseIndex);
        setShowFeedback(true);
        if (statements[currentStatement].options[responseIndex].correct) {
            const newScore = score + 15;
            setScore(newScore);
            onScoreUpdate(15);
        }
    };

    const nextStatement = () => {
        if (currentStatement < statements.length - 1) {
            setCurrentStatement(currentStatement + 1);
            setSelectedResponse(null);
            setShowFeedback(false);
            setIsReading(false);
        } else {
            setGameCompleted(true);
        }
    };

    const resetGame = () => {
        setCurrentStatement(0);
        setScore(0);
        setSelectedResponse(null);
        setShowFeedback(false);
        setIsReading(false);
        setGameCompleted(false);
    };

    const readAloud = () => {
        if (speechSynthesis && !isReading) {
            const utterance = new SpeechSynthesisUtterance(statements[currentStatement].statement);
            utterance.rate = 0.8;
            utterance.pitch = 1.1;
            utterance.volume = 1;
            utterance.onstart = () => setIsReading(true);
            utterance.onend = () => setIsReading(false);
            utterance.onerror = () => setIsReading(false);
            speechSynthesis.speak(utterance);
        }
    };

    const stopReading = () => {
        if (speechSynthesis) {
            speechSynthesis.cancel();
            setIsReading(false);
        }
    };

    if (gameCompleted) {
        return (
            <div className="bg-gray-50 min-h-screen p-4">
                <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center mb-6">
                        <button
                            onClick={onBack}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors border border-gray-200"
                        >
                            <ChevronLeft size={20} />
                            <span>Back to Activities</span>
                        </button>
                        <div className="text-xl font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">Score: {score} ⭐</div>
                    </div>
                    <div className="text-center p-8 bg-purple-50 rounded-xl border-2 border-purple-200">
                        <h3 className="text-2xl font-bold text-gray-700 mb-3">✓ Great Listening!</h3>
                        <div className="text-6xl mb-4">👂</div>
                        <p className="text-lg text-gray-600 mb-4">You scored {score} points! You're a good listener!</p>
                        <button
                            onClick={resetGame}
                            className="px-6 py-2 bg-blue-100 text-gray-700 rounded-lg font-medium hover:bg-blue-200 transition-colors border border-blue-200"
                        >
                            Play Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const statement = statements[currentStatement];

    return (
        <div className="bg-gray-50 min-h-screen p-4">
            <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <button
                        onClick={onBack}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors border border-gray-200"
                    >
                        <ChevronLeft size={20} />
                        <span>Back to Activities</span>
                    </button>
                    <div className="text-xl font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">Score: {score} ⭐</div>
                </div>
                <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold text-gray-700 mb-2">Good Listening Practice</h3>
                    <p className="text-lg text-gray-600">Question {currentStatement + 1} of {statements.length}</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-6 mb-6 border border-purple-100">
                    <div className="text-center">
                        <div className="text-6xl mb-4">{statement.image}</div>
                        <h4 className="text-xl font-semibold text-gray-700 mb-4">{statement.statement}</h4>
                        <div className="flex justify-center space-x-4">
                            {!isReading ? (
                                <button
                                    onClick={readAloud}
                                    className="bg-yellow-100 hover:bg-yellow-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 border border-yellow-200 transition-colors"
                                    aria-label="Read statement aloud"
                                >
                                    <Volume2 size={18} />
                                    <span>Read Aloud</span>
                                </button>
                            ) : (
                                <button
                                    onClick={stopReading}
                                    className="bg-red-100 hover:bg-red-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 border border-red-200 transition-colors"
                                    aria-label="Stop reading aloud"
                                >
                                    <Square size={18} />
                                    <span>Stop</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
                {!showFeedback ? (
                    <div className="space-y-3 mb-6">
                        {statement.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleResponse(index)}
                                className="w-full text-left p-4 rounded-lg text-lg font-medium transition-colors bg-gray-50 hover:bg-gray-100 border border-gray-200 flex items-center space-x-4 text-gray-700"
                            >
                                <span className="text-2xl">{option.icon}</span>
                                <span>{option.text}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className={`p-6 rounded-xl text-center mb-6 border-2 ${statement.options[selectedResponse].correct
                            ? 'bg-green-50 border-green-200'
                            : 'bg-orange-50 border-orange-200'
                        }`}>
                        <div className="text-3xl mb-2 text-gray-700">
                            {statement.options[selectedResponse].correct ? '✓ Well Done!' : '💡 Good Try!'}
                        </div>
                        <p className="text-lg font-medium text-gray-700 mb-3">{statement.explanation}</p>
                        <button
                            onClick={nextStatement}
                            className="bg-blue-100 hover:bg-blue-200 text-gray-700 px-6 py-2 rounded-lg font-medium border border-blue-200 transition-colors"
                        >
                            {currentStatement < statements.length - 1 ? 'Next Question →' : 'Finish Activity'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const SocialArcade = () => {
    const [activeGame, setActiveGame] = useState(null);
    const [totalScore, setTotalScore] = useState(0);

    const handleScoreUpdate = (score) => {
        setTotalScore((prev) => prev + score);
    };

    const renderActiveGame = () => {
        if (!activeGame) return <ArcadeSelection activeGame={activeGame} setActiveGame={setActiveGame} />;
        switch (activeGame) {
            case 'compliment':
                return <ComplimentCreatorGame onScoreUpdate={handleScoreUpdate} onBack={() => setActiveGame(null)} />;
            case 'teamwork':
                return <TeamworkChallengeGame onScoreUpdate={handleScoreUpdate} onBack={() => setActiveGame(null)} />;
            case 'listening':
                return <ListeningGame onScoreUpdate={handleScoreUpdate} onBack={() => setActiveGame(null)} />;
            default:
                return null;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <ArcadeMarquee totalScore={totalScore} />
            <div className="relative">
                {renderActiveGame()}
            </div>
        </div>
    );
};

export default SocialArcade;