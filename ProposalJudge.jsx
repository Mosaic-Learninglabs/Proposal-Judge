import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Award, RotateCcw, ChevronRight, Star } from 'lucide-react';

export default function ProposalJudge() {
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [checklistA, setChecklistA] = useState({
    claim: false,
    evidence: false,
    reasoning: false,
    professional: false
  });
  const [checklistB, setChecklistB] = useState({
    claim: false,
    evidence: false,
    reasoning: false,
    professional: false
  });
  const [ratingsA, setRatingsA] = useState({
    claim: 0,
    evidence: 0,
    reasoning: 0,
    professional: 0
  });
  const [ratingsB, setRatingsB] = useState({
    claim: 0,
    evidence: 0,
    reasoning: 0,
    professional: 0
  });

  const proposals = [
    // ROUND 1 - Tacos (Obvious difference - missing evidence + informal)
    {
      proposalA: {
        text: "I really think we should have tacos in the cafeteria. Tacos are like so good and everyone I know loves eating them. My whole family eats tacos all the time at home and they're my favorite food. A lot of kids would probably buy them because tacos are really popular. It's also part of Mexican culture which is important. The cafeteria people should definitely think about adding tacos because they taste amazing and students would be really happy.",
        isStrong: false
      },
      proposalB: {
        text: "The school cafeteria should add chicken tacos to the lunch menu because they meet student demand while providing good nutrition. Our class survey showed that 68% of students want more Mexican food options. Chicken tacos have 22 grams of protein per serving, which helps students stay focused during afternoon classes. Since over half of our school is Latino, having authentic Mexican food shows that we respect students' cultures. This would make more students want to eat school lunch instead of throwing food away, which the chef told us is a big problem right now.",
        isStrong: true
      },
      feedback: {
        correct: "Proposal B is stronger because it has specific evidence from the survey (68% of students), explains the nutritional benefits with real numbers (22 grams of protein), and connects everything to what the chef cares about (less food waste). Proposal A just shares personal opinions without any data or facts to back it up.",
        incorrect: "Proposal B is actually stronger. Proposal A uses informal language ('like so good,' 'amazing') and only gives opinions ('everyone I know,' 'probably'). It has no real evidence. Proposal B includes survey data, nutrition facts, and explains why this matters to the chef. Always look for specific numbers and facts, not just feelings."
      }
    },

    // ROUND 2 - Pho (A is STRONG, B is weak - missing reasoning)
    {
      proposalA: {
        text: "Our cafeteria should add pho to the menu because it would help more students eat lunch while keeping costs low. The survey showed 45% of students want Asian food options, and pho only costs about $2 per bowl to make. This is important because our school is 18% Asian students, and when they see food from their culture, they're more likely to actually eat lunch instead of going hungry. Also, pho is a hot soup that fills you up and gives you energy, which is exactly what the chef said he wants - food that keeps students going through their afternoon classes.",
        isStrong: true
      },
      proposalB: {
        text: "I think the cafeteria should have pho as one of the lunch options. Pho is a Vietnamese soup that a lot of people eat. In our survey, 45% of students said they wanted Asian food choices. Pho has rice noodles, vegetables, herbs, and meat or tofu in it. It's about 350 calories for one bowl. We have some Vietnamese and Hmong students at our school. The ingredients aren't that hard to find because stores around here sell them.",
        isStrong: false
      },
      feedback: {
        correct: "Proposal A is stronger because it explains WHY the evidence matters. It doesn't just say '45% want Asian food' - it explains that this will make Asian students more likely to eat lunch. It also connects the evidence to what the chef cares about (keeping students energized). Proposal B lists facts but never explains what they mean or why the chef should care.",
        incorrect: "Proposal A is actually stronger. Proposal B has some evidence (45% survey, 350 calories, ingredients available), but it never explains WHY these facts matter to the chef. It's just a list of information. Proposal A takes the same kind of evidence and explains HOW it solves problems the chef has - that's what reasoning does."
      }
    },

    // ROUND 3 - Breakfast Burritos (Informal language ruins otherwise decent content)
    {
      proposalA: {
        text: "So like, I really think breakfast burritos would be super good for our cafeteria! In the survey we did, 71% of kids said they'd totally eat breakfast if the food was better. Breakfast burritos are really yummy and they fill you up a lot. They have eggs, cheese, and beans in them which are pretty healthy I think and give you energy and stuff. They only cost like $1.50 to make which isn't that much money. It would be so awesome if we had these because way more students would eat breakfast and then they wouldn't be so hungry and could pay attention better in class.",
        isStrong: false
      },
      proposalB: {
        text: "The cafeteria should start serving breakfast burritos because they would get more students to eat breakfast while staying within the budget. Our survey found that 71% of students would eat school breakfast if there were better options. Breakfast burritos have protein from eggs, carbohydrates from tortillas, and fiber from beans - all for about $1.50 per serving. When students eat a good breakfast, research shows they can concentrate better and do better in their morning classes. This matches what the chef told us about wanting to help students succeed through better nutrition.",
        isStrong: true
      },
      feedback: {
        correct: "Proposal B is stronger because it uses professional language that makes it convincing to adults. Both proposals actually have similar information (71% survey data, $1.50 cost, helps with concentration), but Proposal A uses casual words like 'super good,' 'yummy,' 'so awesome' that make it sound unprofessional. When you're trying to convince the chef, formal language shows you're serious.",
        incorrect: "Proposal B is actually stronger. Proposal A has good evidence - it mentions the survey (71%), the cost ($1.50), and the benefit (better concentration). But the informal language ('so like,' 'super good,' 'yummy,' 'so awesome') makes it hard to take seriously. Proposal B uses the same evidence but presents it professionally, which is important when writing to adults in charge."
      }
    },

    // ROUND 4 - Fruit Salad Bar (A is STRONG, B is weak - vague claim and evidence)
    {
      proposalA: {
        text: "The cafeteria needs to add a fresh fruit salad bar because students want healthier choices and it would reduce the amount of food being wasted. Our survey data shows that 62% of students want more fresh fruits and vegetables. Right now, 54% of students throw away at least half their lunch because the food is too heavy. A fruit bar with strawberries, melon, grapes, and pineapple would cost about $0.75 per serving. This would help solve the chef's problem with food waste because students would actually want to eat lighter, healthier options instead of throwing food in the trash.",
        isStrong: true
      },
      proposalB: {
        text: "I was thinking maybe the cafeteria could have a fruit salad bar or something. Some kids said they might want healthier stuff to eat. Fruit has vitamins and is probably healthier than the other snacks. If there was a salad bar, students could pick what they want I guess. I think other schools might have something like this. It would probably be good for people who don't want to eat heavy food. Students could choose the fruits they like.",
        isStrong: false
      },
      feedback: {
        correct: "Proposal A is stronger because it has a clear, confident claim ('needs to add') and backs it up with specific numbers (62% want fruit, 54% throw away food, $0.75 cost). It also explains exactly how this solves the chef's waste problem. Proposal B is weak because it's uncertain ('maybe could have,' 'I guess,' 'probably') and uses vague evidence ('some kids,' 'might want') with no actual data.",
        incorrect: "Proposal A is actually stronger. Proposal B has a very weak, wishy-washy claim ('maybe could have or something') and gives no specific evidence - just vague statements like 'some kids said' and 'probably healthier.' Proposal A states clearly what should happen and proves it with real percentages from the survey, plus specific cost information. The confident claim and specific data make it much more convincing."
      }
    },

    // ROUND 5 - Tamales (Subtle - both decent but one has better reasoning and addresses concerns)
    {
      proposalA: {
        text: "The cafeteria should add tamales because they're an important Mexican food that a lot of students would like to eat. According to our survey, 73% of students want traditional Mexican dishes on the menu. Tamales are made with corn masa dough and filled with meat and vegetables, and they have both protein and carbs for energy. They're a big part of Mexican culture and heritage. If we had tamales at school, it would make students feel like their culture matters and is valued, which would probably get more people to buy school lunch.",
        isStrong: false
      },
      proposalB: {
        text: "Our cafeteria should add tamales because they give students the Mexican food they're asking for while also being practical for the kitchen to make. The survey shows 73% of students want traditional Mexican dishes, and tamales provide 18 grams of protein plus carbohydrates for energy throughout the day. I know the chef might be worried about prep time, but tamales can actually be made in big batches ahead of time and then just steamed quickly right before lunch, so they don't need a lot of last-minute work. This combination of meeting student demand, providing good nutrition, and working with the kitchen's schedule makes tamales a really smart choice.",
        isStrong: true
      },
      feedback: {
        correct: "Proposal B is stronger because it thinks ahead about problems the chef might have and solves them. Both proposals have the basic parts (claim, evidence, reasoning), but Proposal B is more sophisticated - it anticipates that the chef might worry about prep time and explains why that's not actually a problem. It also uses more specific details (18 grams of protein, big batches ahead of time) and shows deeper understanding of what matters to the chef.",
        incorrect: "Proposal B is actually stronger. This one was tricky! Proposal A has the basics - a claim, survey evidence (73%), and some reasoning about culture. But Proposal B goes further by anticipating a concern the chef might have (prep time takes too long) and addressing it directly with a solution (make in batches, steam quickly). This shows you really understand what the chef cares about and have thought through potential problems."
      }
    }
  ];

  useEffect(() => {
    if (showFeedback && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showFeedback, countdown]);

  const startGame = () => {
    setGameStarted(true);
    setCurrentRound(0);
    setScore(0);
    setShowFeedback(false);
    setSelectedChoice(null);
    resetChecklists();
  };

  const resetChecklists = () => {
    setChecklistA({
      claim: false,
      evidence: false,
      reasoning: false,
      professional: false
    });
    setChecklistB({
      claim: false,
      evidence: false,
      reasoning: false,
      professional: false
    });
    setRatingsA({
      claim: 0,
      evidence: 0,
      reasoning: 0,
      professional: 0
    });
    setRatingsB({
      claim: 0,
      evidence: 0,
      reasoning: 0,
      professional: 0
    });
  };

  const handleChoice = (choice) => {
    // If they chose A, check if A is strong. If they chose B, check if B is strong.
    const correct = (choice === 'A' && proposals[currentRound].proposalA.isStrong) ||
                    (choice === 'B' && proposals[currentRound].proposalB.isStrong);

    setSelectedChoice(choice);
    setIsCorrect(correct);
    setShowFeedback(true);
    setCountdown(3);

    if (correct) {
      setScore(score + 1);
    }
  };

  const nextRound = () => {
    if (currentRound < proposals.length - 1) {
      setCurrentRound(currentRound + 1);
      setShowFeedback(false);
      setSelectedChoice(null);
      resetChecklists();
    } else {
      // Game complete - go to results screen
      setGameStarted(false);
      setShowFeedback(false);
      setCurrentRound(0);
      // Keep score to show on results screen
    }
  };

  const toggleChecklistA = (item) => {
    setChecklistA({ ...checklistA, [item]: !checklistA[item] });
  };

  const toggleChecklistB = (item) => {
    setChecklistB({ ...checklistB, [item]: !checklistB[item] });
  };

  const setRatingA = (item, rating) => {
    setRatingsA({ ...ratingsA, [item]: rating });
  };

  const setRatingB = (item, rating) => {
    setRatingsB({ ...ratingsB, [item]: rating });
  };

  const StarRating = ({ rating, onRate, label }) => {
    return (
      <div className="flex items-center gap-2 my-2">
        <span className="text-sm text-gray-700 w-32">{label}:</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => onRate(star)}
              className="transition-all hover:scale-110"
            >
              <Star
                className="w-5 h-5"
                fill={star <= rating ? '#fbbf24' : 'none'}
                stroke={star <= rating ? '#fbbf24' : '#d1d5db'}
              />
            </button>
          ))}
        </div>
        {rating > 0 && (
          <span className="text-sm font-bold ml-2" style={{ color: '#fbbf24' }}>
            {rating}/5
          </span>
        )}
      </div>
    );
  };

  if (!gameStarted && currentRound === 0 && score === 0) {
    // Landing Page
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full border-4 border-yellow-400">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ color: '#1e3a8a' }}>
              🍽️ Proposal Judge
            </h1>
            <p className="text-xl mb-6 text-gray-700">
              Can you identify the stronger proposal to convince the chef?
            </p>
            <div className="bg-blue-50 rounded-lg p-6 mb-6 border-2 border-blue-900">
              <p className="text-lg mb-4 text-gray-800">
                You'll evaluate <strong>5 pairs</strong> of proposals.
              </p>
              <p className="text-lg text-gray-800">
                Use the checklist to analyze each one, then pick the stronger proposal!
              </p>
            </div>
            <button
              onClick={startGame}
              className="text-2xl font-bold px-12 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              style={{ backgroundColor: '#1e3a8a', color: '#fbbf24' }}
            >
              Start Game 🎮
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!gameStarted && score > 0) {
    // Final Results Screen (after completing game)
    const percentage = Math.round((score / proposals.length) * 100);
    let message = "";
    let emoji = "";
    let shouldPlayAgain = score < 4;

    if (percentage === 100) {
      message = "Perfect score! You're a persuasion expert!";
      emoji = "🏆";
    } else if (percentage >= 80) {
      message = "Excellent work! You have a strong eye for quality writing!";
      emoji = "⭐";
    } else if (percentage >= 60) {
      message = "Good job! Keep practicing to sharpen your skills!";
      emoji = "👍";
    } else {
      message = "Keep learning! Pay close attention to the checklist criteria.";
      emoji = "📚";
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full border-4 border-yellow-400">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ color: '#1e3a8a' }}>
              🎉 Game Complete!
            </h1>
            <div className="text-7xl mb-4">{emoji}</div>
            <div className="text-6xl font-bold mb-4" style={{ color: '#fbbf24' }}>
              {score}/{proposals.length}
            </div>
            <p className="text-2xl mb-6 text-gray-700">
              {message}
            </p>

            {shouldPlayAgain && (
              <div className="bg-red-50 border-2 border-red-400 rounded-lg p-4 mb-6">
                <p className="text-lg font-bold text-red-800 mb-2">
                  ⚠️ You need at least 4 out of 5 to pass!
                </p>
                <p className="text-red-700">
                  Review the checklist and try again. Pay close attention to the star ratings!
                </p>
              </div>
            )}

            {!shouldPlayAgain && (
              <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4 mb-6">
                <p className="text-lg font-bold text-green-800 mb-2">
                  ✅ Great job! You passed!
                </p>
                <p className="text-green-700">
                  You can identify strong persuasive writing. Now apply these skills to your own proposal!
                </p>
              </div>
            )}

            <div className="bg-blue-50 rounded-lg p-6 mb-6 border-2 border-blue-900">
              <p className="text-lg font-semibold mb-2" style={{ color: '#1e3a8a' }}>
                💪 Remember:
              </p>
              <ul className="text-left text-gray-700 space-y-2">
                <li>✓ Strong proposals have clear claims with "because"</li>
                <li>✓ They include specific evidence (data, percentages)</li>
                <li>✓ They explain WHY evidence matters to the chef</li>
                <li>✓ They use professional, formal language</li>
              </ul>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={startGame}
                className="text-xl font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2"
                style={{ backgroundColor: '#1e3a8a', color: '#fbbf24' }}
              >
                <RotateCcw className="w-5 h-5" />
                {shouldPlayAgain ? 'Try Again' : 'Play Again'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentProposal = proposals[currentRound];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6 border-2" style={{ borderColor: '#fbbf24' }}>
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold flex items-center gap-2" style={{ color: '#1e3a8a' }}>
              🍽️ Proposal Judge
            </h1>
            <div className="flex items-center gap-6">
              <div className="text-xl font-bold" style={{ color: '#1e3a8a' }}>
                Round {currentRound + 1}/5
              </div>
              <div className="text-2xl font-bold px-4 py-2 rounded-lg" style={{ backgroundColor: '#fbbf24', color: '#1e3a8a' }}>
                Score: {score}/{currentRound + (showFeedback ? 1 : 0)} 🔥
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        {!showFeedback ? (
          <>
            {/* Proposals Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Proposal A */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-4" style={{ borderColor: '#1e3a8a' }}>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: '#1e3a8a' }}>
                  📄 Proposal A
                </h2>
                <div className="text-gray-800 mb-6 leading-relaxed" style={{ minHeight: '200px' }}>
                  {currentProposal.proposalA.text}
                </div>

                {/* Checklist for A */}
                <div className="border-t-2 pt-4" style={{ borderColor: '#fbbf24' }}>
                  <p className="font-bold mb-3" style={{ color: '#1e3a8a' }}>Evaluate this proposal:</p>

                  {/* Checkboxes */}
                  <div className="space-y-2 mb-4">
                    {[
                      { key: 'claim', label: 'Has clear claim?' },
                      { key: 'evidence', label: 'Has specific evidence?' },
                      { key: 'reasoning', label: 'Has reasoning?' },
                      { key: 'professional', label: 'Professional language?' }
                    ].map(item => (
                      <button
                        key={item.key}
                        onClick={() => toggleChecklistA(item.key)}
                        className="flex items-center gap-2 w-full text-left p-2 rounded hover:bg-blue-50 transition-colors"
                      >
                        {checklistA[item.key] ? (
                          <CheckCircle className="w-5 h-5" style={{ color: '#1e3a8a' }} />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400" />
                        )}
                        <span className="text-gray-700">{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Star Ratings */}
                  <div className="bg-gray-50 rounded-lg p-3 border-2 border-gray-200">
                    <p className="font-bold mb-2 text-sm" style={{ color: '#1e3a8a' }}>Rate the quality:</p>
                    <StarRating
                      rating={ratingsA.claim}
                      onRate={(rating) => setRatingA('claim', rating)}
                      label="Claim"
                    />
                    <StarRating
                      rating={ratingsA.evidence}
                      onRate={(rating) => setRatingA('evidence', rating)}
                      label="Evidence"
                    />
                    <StarRating
                      rating={ratingsA.reasoning}
                      onRate={(rating) => setRatingA('reasoning', rating)}
                      label="Reasoning"
                    />
                    <StarRating
                      rating={ratingsA.professional}
                      onRate={(rating) => setRatingA('professional', rating)}
                      label="Professional"
                    />
                  </div>
                </div>
              </div>

              {/* Proposal B */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-4" style={{ borderColor: '#1e3a8a' }}>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: '#1e3a8a' }}>
                  📄 Proposal B
                </h2>
                <div className="text-gray-800 mb-6 leading-relaxed" style={{ minHeight: '200px' }}>
                  {currentProposal.proposalB.text}
                </div>

                {/* Checklist for B */}
                <div className="border-t-2 pt-4" style={{ borderColor: '#fbbf24' }}>
                  <p className="font-bold mb-3" style={{ color: '#1e3a8a' }}>Evaluate this proposal:</p>

                  {/* Checkboxes */}
                  <div className="space-y-2 mb-4">
                    {[
                      { key: 'claim', label: 'Has clear claim?' },
                      { key: 'evidence', label: 'Has specific evidence?' },
                      { key: 'reasoning', label: 'Has reasoning?' },
                      { key: 'professional', label: 'Professional language?' }
                    ].map(item => (
                      <button
                        key={item.key}
                        onClick={() => toggleChecklistB(item.key)}
                        className="flex items-center gap-2 w-full text-left p-2 rounded hover:bg-blue-50 transition-colors"
                      >
                        {checklistB[item.key] ? (
                          <CheckCircle className="w-5 h-5" style={{ color: '#1e3a8a' }} />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400" />
                        )}
                        <span className="text-gray-700">{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Star Ratings */}
                  <div className="bg-gray-50 rounded-lg p-3 border-2 border-gray-200">
                    <p className="font-bold mb-2 text-sm" style={{ color: '#1e3a8a' }}>Rate the quality:</p>
                    <StarRating
                      rating={ratingsB.claim}
                      onRate={(rating) => setRatingB('claim', rating)}
                      label="Claim"
                    />
                    <StarRating
                      rating={ratingsB.evidence}
                      onRate={(rating) => setRatingB('evidence', rating)}
                      label="Evidence"
                    />
                    <StarRating
                      rating={ratingsB.reasoning}
                      onRate={(rating) => setRatingB('reasoning', rating)}
                      label="Reasoning"
                    />
                    <StarRating
                      rating={ratingsB.professional}
                      onRate={(rating) => setRatingB('professional', rating)}
                      label="Professional"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist Reference */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border-2" style={{ borderColor: '#fbbf24' }}>
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ color: '#1e3a8a' }}>
                📋 Strong Proposal Checklist:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Clear claim with "because" or specific reason</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Specific evidence (survey data, facts, percentages)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Reasoning that connects evidence to chef's priorities</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Professional, formal language (no slang)</span>
                </div>
              </div>
            </div>

            {/* Choice Buttons */}
            <div className="flex gap-6 justify-center">
              <button
                onClick={() => handleChoice('A')}
                className="text-2xl font-bold px-12 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-3"
                style={{ backgroundColor: '#1e3a8a', color: '#fbbf24' }}
              >
                A is Stronger 💪
              </button>
              <button
                onClick={() => handleChoice('B')}
                className="text-2xl font-bold px-12 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-3"
                style={{ backgroundColor: '#1e3a8a', color: '#fbbf24' }}
              >
                B is Stronger 💪
              </button>
            </div>
          </>
        ) : (
          // Feedback Screen
          <div className="bg-white rounded-xl shadow-lg p-8 border-4" style={{ borderColor: isCorrect ? '#10b981' : '#ef4444' }}>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">
                {isCorrect ? '✅' : '❌'}
              </div>
              <h2 className="text-4xl font-bold mb-4" style={{ color: isCorrect ? '#10b981' : '#ef4444' }}>
                {isCorrect ? 'Correct!' : 'Not quite.'}
              </h2>
              {isCorrect && (
                <div className="text-2xl font-bold mb-4" style={{ color: '#fbbf24' }}>
                  +1 point
                </div>
              )}
            </div>

            <div className="bg-blue-50 rounded-lg p-6 mb-6 border-2" style={{ borderColor: '#1e3a8a' }}>
              <p className="text-lg leading-relaxed text-gray-800">
                {isCorrect ? currentProposal.feedback.correct : currentProposal.feedback.incorrect}
              </p>
            </div>

            <div className="text-center">
              {countdown > 0 ? (
                <div className="text-gray-600 mb-4">
                  Read the feedback... ({countdown})
                </div>
              ) : null}
              <button
                onClick={nextRound}
                disabled={countdown > 0}
                className={`text-2xl font-bold px-12 py-4 rounded-xl shadow-lg transition-all flex items-center gap-3 mx-auto ${
                  countdown > 0
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:shadow-xl transform hover:scale-105'
                }`}
                style={{
                  backgroundColor: '#1e3a8a',
                  color: '#fbbf24'
                }}
              >
                {currentRound < proposals.length - 1 ? (
                  <>
                    Next Round <ChevronRight className="w-6 h-6" />
                  </>
                ) : (
                  <>
                    See Results <Award className="w-6 h-6" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
