import { useState, useEffect } from 'react'

interface Question {
  id: number
  question: string
  options: string[]
}

const questions: Question[] = [
  {
    id: 1,
    question: "Como você descreveria seu nível atual de inglês?",
    options: [
      "Iniciante - Preciso começar do básico",
      "Básico - Entendo algumas coisas, mas tenho dificuldades",
      "Intermediário - Consigo me comunicar, mas com limitações",
      "Avançado - Falo bem, mas quero alcançar a fluência"
    ]
  },
  {
    id: 2,
    question: "Quanto tempo você consegue dedicar para melhorar seu inglês?",
    options: [
      "Tenho algumas horas livres por semana",
      "Consigo me dedicar regularmente",
      "Tenho tempo limitado, mas estou comprometido",
      "Estou disposto a investir o tempo necessário"
    ]
  },
  {
    id: 3,
    question: "O que te motiva a aprender inglês?",
    options: [
      "Crescimento profissional e novas oportunidades",
      "Comunicação em viagens e experiências internacionais",
      "Realizar um sonho pessoal de longa data",
      "Expandir meus horizontes e abrir novas portas"
    ]
  },
  {
    id: 4,
    question: "Você está pronto para dar o próximo passo?",
    options: [
      "Sim, estou determinado a melhorar",
      "Absolutamente, quero começar logo",
      "Claro, estou comprometido com isso",
      "Com certeza, é minha prioridade agora"
    ]
  }
]

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleAnswerSelect = (index: number) => {
    if (isTransitioning || isAnimating) return
    
    setSelectedAnswer(index)
    setIsAnimating(true)

    setTimeout(() => {
      setIsTransitioning(true)
      
      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1)
          setSelectedAnswer(null)
          setIsTransitioning(false)
          setIsAnimating(false)
        } else {
          setShowResult(true)
        }
      }, 300)
    }, 500)
  }

  useEffect(() => {
    if (showResult) {
      setTimeout(() => {
        window.location.href = 'https://pay.kiwify.com.br/PX93PuI'
      }, 2000)
    }
  }, [showResult])

  if (showResult) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-indigo-600/20 blur-3xl"></div>
        <div className="text-center animate-bounce-in relative z-10">
          <div className="inline-block mb-6">
            <div className="text-6xl md:text-8xl mb-4 animate-pulse-slow filter drop-shadow-2xl">🎉</div>
            <div className="absolute inset-0 text-6xl md:text-8xl blur-2xl opacity-50 animate-pulse-slow">🎉</div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4 animate-fade-in drop-shadow-lg">
            Parabéns!
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-slide-up font-medium">
            Você está pronto para começar sua jornada!
          </p>
          <div className="flex items-center justify-center gap-2 text-lg md:text-xl text-gray-400 animate-fade-in">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            <p>Redirecionando...</p>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-8 relative overflow-hidden">
      {/* Glowing decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-20 w-28 h-28 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-indigo-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '0.5s' }}></div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-300 text-sm md:text-base font-semibold tracking-wide">
              Pergunta {currentQuestion + 1} de {questions.length}
            </span>
            <span className="text-gray-300 text-sm md:text-base font-semibold tracking-wide">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="relative w-full bg-gray-800/50 rounded-full h-4 md:h-5 overflow-hidden shadow-inner border border-gray-700/50">
            <div
              className="relative h-full rounded-full transition-all duration-500 ease-out shadow-lg bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div
          key={currentQuestion}
          className={`relative bg-gray-900/80 backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-2xl border border-gray-700/50 ${
            isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          } transition-all duration-300 ease-in-out`}
        >
          {/* Glow effect on card */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          
          <div className="relative">
            <div className="mb-8">
              <div className="inline-block px-4 py-1.5 mb-4 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full border border-purple-500/30">
                <span className="text-xs md:text-sm font-semibold text-purple-300 tracking-wider">
                  PERGUNTA {currentQuestion + 1}
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                {question.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index

                return (
                  <button
                    key={`${currentQuestion}-${index}`}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={isTransitioning || isAnimating || selectedAnswer !== null}
                    className={`relative w-full text-left p-5 md:p-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] disabled:hover:scale-100 disabled:cursor-not-allowed group ${
                      isSelected
                        ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-2xl scale-[1.02] ring-4 ring-purple-500/50'
                        : 'bg-gray-800/60 text-gray-200 hover:bg-gray-800/80 border-2 border-gray-700/50 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20'
                    }`}
                  >
                    {/* Glow effect on hover */}
                    {!isSelected && (
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                    )}
                    
                    <div className="relative flex items-center justify-between">
                      <span className={`text-base md:text-lg font-semibold pr-4 ${
                        isSelected ? 'text-white' : 'text-gray-200'
                      }`}>
                        {option}
                      </span>
                      {isSelected && (
                        <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                          <span className="text-xl font-bold">✓</span>
                        </div>
                      )}
                      {!isSelected && (
                        <div className="flex-shrink-0 w-6 h-6 border-2 border-gray-600 rounded-full group-hover:border-purple-400 transition-colors"></div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Quiz

