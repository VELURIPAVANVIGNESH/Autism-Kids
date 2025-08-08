import { useState, useEffect } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Volume2,
    Square,
    RotateCcw,
    Trophy,
    Home,
    Gamepad2,
    CheckCircle,
    Cloud,
    Star,
    Heart,
    Sun,
    Menu,
    X
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import React from "react";

const HeroSection = ({ setCurrentPage }) => {
    const navigate = useNavigate();
    return (
        <div 
            className="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
            style={{ 
                backgroundImage: `url('/image.jpg')`
            }}
        >
            <div className="absolute inset-0 bg-black/20"></div> {/* Overlay for text readability */}
            <div className="relative z-10 text-center text-white px-8">
                <h1 className="text-6xl md:text-8xl font-bold mb-60">
                    Social Learning Fun! 🌈
                </h1>
                <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                    Learn how to make friends, be kind, and act in fun social situations! 🤝
                </p>
                <div className="mt-8">
                    {/* Add any additional buttons or content here if needed */}
                </div>
            </div>  
        </div>
    );
};




// Social Scenarios Section
const SocialScenariosSection = () => {
    const scenarios = [
        {
            icon: '🤝',
            title: 'Greeting Friends',
            description: 'Learn how to say hello and make friends feel welcome!',
            example: 'Say "Hi!" with a smile and wave your hand!'
        },
        {
            icon: '🎁',
            title: 'Returning Lost Items',
            description: 'Being honest and helpful when you find something!',
            example: 'Give it to a teacher or the person who lost it!'
        },
        {
            icon: '👵',
            title: 'Helping Others',
            description: 'Show kindness by helping people who need it!',
            example: 'Offer to help carry heavy bags or open doors!'
        },
        {
            icon: '🖍️',
            title: 'Sharing with Friends',
            description: 'Sharing toys and treats makes everyone happy!',
            example: 'Let your friends use your crayons or play with your toys!'
        },
        {
            icon: '🙏',
            title: 'Saying Thank You',
            description: 'Always remember to thank people for their kindness!',
            example: 'Say "Thank you!" when someone helps you!'
        },
        {
            icon: '💝',
            title: 'Being Kind',
            description: 'Use nice words and actions to make others smile!',
            example: 'Say nice things and help when someone is sad!'
        }
    ];

    return (
        <div className="py-16 bg-blue-50">
            <div className="container mx-auto px-8">
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-bold text-blue-600 mb-4">Social Skills😊</h2>
                    <p className="text-xl text-blue-700">These skills help us make friends and be kind to everyone!</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {scenarios.map((scenario, index) => (
                        <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-4 border-blue-200 hover:border-blue-400 transform hover:scale-105">
                            <div className="text-center">
                                <div className="text-6xl mb-4">{scenario.icon}</div>
                                <h3 className="text-xl font-bold text-blue-600 mb-2">{scenario.title}</h3>
                                <p className="text-blue-700 mb-3">{scenario.description}</p>
                                <div className="bg-blue-100 rounded-lg p-3 mt-4">
                                    <p className="text-sm text-blue-800 font-medium">💡 {scenario.example}</p>
                                </div>
                                <CheckCircle className="w-8 h-8 text-blue-500 mx-auto mt-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};


const EducationalVideoSection = () => {
    return (
        <div className="bg-[#f0fff4] min-h-screen flex flex-col items-center justify-center px-4 py-10">
            <h2 className="text-4xl font-bold text-blue-600 mb-2">
                Watch & Learn 😊
            </h2>
            <p className="text-blue-500 mb-8 text-lg text-center">
                Learn more about social skills with these fun videos!
            </p>

            <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-6 max-w-6xl w-full">
                {/* Spacious 2×2 grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="aspect-video">
                        <iframe
                            className="rounded-xl w-full h-full"
                            src="https://www.youtube.com/embed/Myf2CUx9E60"
                            title="Good Habits Video 1"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="aspect-video">
                        <iframe
                            className="rounded-xl w-full h-full"
                            src="https://www.youtube.com/embed/SY7RhBszp0k"
                            title="Good Habits Video 2"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="aspect-video">
                        <iframe
                            className="rounded-xl w-full h-full"
                            src="https://www.youtube.com/embed/CEPw4CEGc1o"
                            title="Good Habits Video 3"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="aspect-video">
                        <iframe
                            className="rounded-xl w-full h-full"
                            src="https://www.youtube.com/embed/IcUR8NxLdG4"
                            title="Good Habits Video 4"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                <p className="text-center text-blue-600 font-semibold mt-6">
                    Fun videos!
                </p>
            </div>
        </div>
    );
};


// Tips Section
const TipsSection = () => {
    const tips = [
        {
            icon: '🤝',
            title: 'Share & Take Turns',
            tip: 'Let your friends play too and wait for your turn.'
        },
        {
            icon: '😊',
            title: 'Use Kind Words',
            tip: 'Say “please,” “thank you,” and nice things to others.'
        },
        {
            icon: '👂',
            title: 'Listen Carefully',
            tip: 'Look at the person talking and listen closely.'
        },
        {
            icon: '🎉',
            title: 'Play Together',
            tip: 'Invite friends to join your game and have fun as a team!'
        }
    ];

    return (
        <div className="py-16 bg-blue-50">
            <div className="container mx-auto px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-blue-600 mb-4">Tips for Kids! 💡</h2>
                    <p className="text-xl text-blue-700">Fun ways to be a great friend</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {tips.map((tip, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-lg border-4 border-blue-200 hover:border-blue-400 transition-all duration-300"
                        >
                            <div className="flex items-start space-x-4">
                                <div className="text-4xl flex-shrink-0">{tip.icon}</div>
                                <div>
                                    <h3 className="text-xl font-bold text-blue-600 mb-2">{tip.title}</h3>
                                    <p className="text-blue-700">{tip.tip}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Footer Component
const Footer = () => {
    return (
        <div className="bg-gradient-to-r from-blue-600 to-blue-600 text-white py-12">
            <div className="container mx-auto px-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Remember! 💝</h3>
                <p className="text-xl mb-6">Being kind and making friends makes the world a happier place!</p>
                <div className="flex justify-center space-x-6 text-4xl mb-6">
                    <span>🌟</span>
                    <span>❤️</span>
                    <span>🤝</span>
                    <span>😊</span>
                    <span>🎉</span>
                </div>
                <p className="text-lg opacity-80">Keep practicing social skills every day - you're doing great! 🌈</p>
            </div>
        </div>
    );
};

// Scenario Card Component
const ScenarioCard = ({ scenario, onAnswer, feedback, showFeedback, onReadAloud, isReading, onStopReading }) => {
    return (
        <div className="bg-white rounded-3xl shadow-xl p-6 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-blue-600 mb-4 text-center">{scenario.title}</h3>
            <div className="mb-6">
                <div className="aspect-video bg-gray-200 rounded-2xl flex items-center justify-center mb-2">
                    {scenario.videoId ? (
                        <iframe
                            className="w-full h-full rounded-2xl"
                            src={`https://www.youtube.com/embed/${scenario.videoId}?rel=0&modestbranding=1`}
                            title={scenario.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            aria-label={`Educational video for ${scenario.title}`}
                        />
                    ) : (
                        <div className="text-center p-8">
                            <div className="text-4xl mb-2">📹</div>
                            <p className="text-gray-600">Video placeholder for: {scenario.title}</p>
                            <p className="text-sm text-gray-500 mt-2">Add safe YouTube video ID: {scenario.videoPlaceholder}</p>
                        </div>
                    )}
                </div>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6 mb-6">
                <p className="text-xl text-gray-800 mb-4 leading-relaxed">{scenario.description}</p>
                <div className="flex justify-center space-x-4">
                    {!isReading ? (
                        <button
                            onClick={onReadAloud}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300"
                            aria-label="Read scenario description aloud"
                        >
                            <Volume2 size={20} />
                            <span>🔊 Read to Me!</span>
                        </button>
                    ) : (
                        <button
                            onClick={onStopReading}
                            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold flex items-center space-x-2 transition-all duration-300"
                            aria-label="Stop reading aloud"
                        >
                            <Square size={20} />
                            <span>⏹️ Stop</span>
                        </button>
                    )}
                </div>
            </div>
            <div className="space-y-4 mb-6">
                {scenario.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => onAnswer(index)}
                        disabled={showFeedback}
                        className={`w-full text-left p-4 rounded-2xl text-lg font-semibold transition-all duration-300 transform hover:scale-102 ${showFeedback && index === scenario.correctAnswer
                            ? 'bg-blue-200 border-4 border-blue-500'
                            : showFeedback
                                ? 'bg-gray-200 opacity-50'
                                : 'bg-yellow-100 hover:bg-yellow-200 border-2 border-yellow-300'
                            }`}
                        aria-label={`Option ${index + 1}: ${option}`}
                    >
                        <span className="text-2xl mr-3">{String.fromCharCode(97 + index)})</span>
                        {option}
                    </button>
                ))}
            </div>
            {showFeedback && (
                <div className="bg-blue-100 border-4 border-blue-400 rounded-2xl p-6 text-center animate-bounce">
                    <div className="text-4xl mb-2">
                        {feedback.isCorrect ? '🎉' : '💝'}
                    </div>
                    <p className="text-xl font-bold text-blue-700 mb-2">{feedback.message}</p>
                    {!feedback.isCorrect && (
                        <p className="text-lg text-blue-600">Try thinking about what would make everyone feel happy and safe! 😊</p>
                    )}
                </div>
            )}
        </div>
    );
};

// Main App Component
const HomePage = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState('home');
    const scenarios = [
        {
            title: 'Greeting a New Friend',
            description: 'You see a new kid at school who looks nervous. What should you do?',
            options: [
                'Ignore them and walk away.',
                'Smile and say "Hi! I’m happy you’re here!"',
                'Tell them they look weird.',
                'Run away quickly.'
            ],
            correctAnswer: 1,
            successMessage: 'Awesome! A smile and kind words make new friends feel welcome!',
            videoPlaceholder: 'Add YouTube video ID for greeting scenario'
        },
        {
            title: 'Finding a Lost Toy',
            description: 'You find a toy on the playground that isn’t yours. What’s the kind thing to do?',
            options: [
                'Keep it for yourself.',
                'Give it to a teacher or the owner.',
                'Throw it away.',
                'Hide it somewhere else.'
            ],
            correctAnswer: 1,
            successMessage: 'Great job! Returning lost items is honest and kind!',
            videoPlaceholder: 'Add YouTube video ID for returning items scenario'
        },
        {
            title: 'Helping a Friend',
            description: 'Your friend is carrying a heavy bag and looks tired. What can you do?',
            options: [
                'Laugh at them.',
                'Offer to help carry the bag.',
                'Walk away and do nothing.',
                'Take the bag and run.'
            ],
            correctAnswer: 1,
            successMessage: 'Wow! Helping a friend shows you care!',
            videoPlaceholder: 'Add YouTube video ID for helping others scenario'
        }
    ];

    return (
        <div>
            <nav className="bg-blue-600 text-white p-4 sticky top-0 z-20">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Social Learning App</h1>
                    <div className="space-x-4">
                        <button
                            onClick={() => navigate('/games')}
                            className="hover:underline flex items-center space-x-2"
                        >
                            <Gamepad2 size={20} />
                            <span>Games</span>
                        </button>
                    </div>
                </div>
            </nav>

            <>
                <HeroSection setCurrentPage={setCurrentPage} />
                <SocialScenariosSection />
                <EducationalVideoSection />
                <TipsSection />
                <Footer />
            </>

        </div>
    );
};

export default HomePage;