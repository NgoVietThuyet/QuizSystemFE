import { Link, useParams } from "react-router";
import { CheckCircle, XCircle, Circle, Clock, Award, RotateCcw, ArrowLeft } from "lucide-react";

const mockResults = {
  score: 8.5,
  correct: 34,
  incorrect: 4,
  skipped: 2,
  totalQuestions: 40,
  timeSpent: 75,
  answers: Array.from({ length: 40 }, (_, i) => ({
    questionNumber: i + 1,
    question: `Câu ${i + 1}: Cho hàm số y = f(x) có đạo hàm f'(x) = x² - 3x + 2. Hỏi hàm số đồng biến trên khoảng nào?`,
    options: [
      { id: "A", text: "(-∞; 1) và (2; +∞)" },
      { id: "B", text: "(1; 2)" },
      { id: "C", text: "(-∞; 1)" },
      { id: "D", text: "(2; +∞)" },
    ],
    userAnswer: i % 5 === 0 ? null : ["A", "B", "C", "D"][i % 4],
    correctAnswer: ["A", "B", "C", "D"][(i + 1) % 4],
    explanation:
      "Hàm số đồng biến khi f'(x) > 0. Ta có f'(x) = x² - 3x + 2 = (x-1)(x-2). Lập bảng xét dấu, ta thấy f'(x) > 0 khi x < 1 hoặc x > 2.",
  })),
};

export function ExamResult() {
  const { id } = useParams();

  const getAnswerClass = (option: string, userAnswer: string | null, correctAnswer: string) => {
    if (option === correctAnswer) {
      return "border-green-600 bg-green-50";
    }
    if (option === userAnswer && option !== correctAnswer) {
      return "border-red-600 bg-red-50";
    }
    return "border-gray-200";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/exams" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" />
            <span>Quay về danh sách đề</span>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white text-center">
            <h1 className="text-3xl font-bold mb-4">Kết quả bài thi</h1>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-white/20"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(mockResults.score / 10) * 352} 352`}
                    className="text-white"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold">{mockResults.score}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{mockResults.correct}</div>
              <div className="text-sm text-gray-600">Câu đúng</div>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{mockResults.incorrect}</div>
              <div className="text-sm text-gray-600">Câu sai</div>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Circle className="w-6 h-6 text-gray-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{mockResults.skipped}</div>
              <div className="text-sm text-gray-600">Bỏ qua</div>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{mockResults.timeSpent}</div>
              <div className="text-sm text-gray-600">Phút</div>
            </div>
          </div>

          <div className="border-t border-gray-200 p-6 flex flex-col sm:flex-row gap-4">
            <Link
              to={`/exams/${id}/preview`}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Làm lại đề này
            </Link>
            <Link
              to="/exams"
              className="flex-1 text-center px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Quay về danh sách đề
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Chi tiết bài làm</h2>

          {mockResults.answers.map((answer, index) => {
            const isCorrect = answer.userAnswer === answer.correctAnswer;
            const isSkipped = answer.userAnswer === null;

            return (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isCorrect
                        ? "bg-green-100"
                        : isSkipped
                        ? "bg-gray-100"
                        : "bg-red-100"
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : isSkipped ? (
                      <Circle className="w-5 h-5 text-gray-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="text-gray-900 font-medium mb-4">{answer.question}</p>

                    <div className="space-y-2 mb-4">
                      {answer.options.map((option) => (
                        <div
                          key={option.id}
                          className={`p-3 rounded-lg border-2 ${getAnswerClass(
                            option.id,
                            answer.userAnswer,
                            answer.correctAnswer
                          )}`}
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-medium">{option.id}.</span>
                            <span className="flex-1">{option.text}</span>
                            {option.id === answer.correctAnswer && (
                              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                            )}
                            {option.id === answer.userAnswer &&
                              option.id !== answer.correctAnswer && (
                                <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                              )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="font-medium text-blue-900 mb-2">Giải thích chi tiết:</div>
                      <p className="text-blue-800">{answer.explanation}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
