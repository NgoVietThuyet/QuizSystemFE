import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, Flag, X, Clock } from "lucide-react";

const mockQuestions = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  question: `Câu ${i + 1}: Cho hàm số y = f(x) có đạo hàm f'(x) = x² - 3x + 2. Hỏi hàm số đồng biến trên khoảng nào?`,
  options: [
    { id: "A", text: "(-∞; 1) và (2; +∞)" },
    { id: "B", text: "(1; 2)" },
    { id: "C", text: "(-∞; 1)" },
    { id: "D", text: "(2; +∞)" },
  ],
}));

export function ExamTaking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(90 * 60);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAutoSubmit = () => {
    navigate(`/exam/${id}/result`);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isTimeRunningOut = timeLeft < 5 * 60;

  const handleAnswerSelect = (answerId: string) => {
    setAnswers({ ...answers, [currentQuestion]: answerId });
  };

  const toggleFlag = (questionIndex: number) => {
    const newFlagged = new Set(flagged);
    if (newFlagged.has(questionIndex)) {
      newFlagged.delete(questionIndex);
    } else {
      newFlagged.add(questionIndex);
    }
    setFlagged(newFlagged);
  };

  const getQuestionStatus = (index: number) => {
    if (answers[index]) return "answered";
    return "unanswered";
  };

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = mockQuestions.length - answeredCount;

  const handleSubmit = () => {
    navigate(`/exam/${id}/result`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowExitModal(true)}
                className="text-gray-600 hover:text-gray-900 flex items-center gap-2"
              >
                <X className="w-5 h-5" />
                <span className="hidden sm:inline">Thoát</span>
              </button>
              <div className="h-6 w-px bg-gray-300" />
              <span className="font-medium text-gray-900">Đề thi Toán 12</span>
            </div>

            <div
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-semibold text-lg ${
                isTimeRunningOut ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
              }`}
            >
              <Clock className="w-5 h-5" />
              <span>
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </span>
            </div>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              NỘP BÀI
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        <div className="flex-1 lg:w-[70%] p-4 lg:p-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 lg:p-8 max-w-4xl">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Câu {currentQuestion + 1}/{mockQuestions.length}:
              </h2>
              <p className="text-gray-800 text-lg leading-relaxed">
                {mockQuestions[currentQuestion].question}
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {mockQuestions[currentQuestion].options.map((option) => (
                <label
                  key={option.id}
                  className={`
                    flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all
                    ${
                      answers[currentQuestion] === option.id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                    }
                  `}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    value={option.id}
                    checked={answers[currentQuestion] === option.id}
                    onChange={() => handleAnswerSelect(option.id)}
                    className="mt-1 w-5 h-5 text-blue-600"
                  />
                  <div className="flex-1">
                    <span className="font-medium text-gray-900 mr-2">{option.id}.</span>
                    <span className="text-gray-800">{option.text}</span>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              <button
                onClick={() => toggleFlag(currentQuestion)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  flagged.has(currentQuestion)
                    ? "bg-yellow-100 text-yellow-700 border border-yellow-300"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Flag className="w-4 h-4" />
                <span>{flagged.has(currentQuestion) ? "Đã đánh dấu" : "Đánh dấu"}</span>
              </button>

              <button
                onClick={() =>
                  setCurrentQuestion(Math.min(mockQuestions.length - 1, currentQuestion + 1))
                }
                disabled={currentQuestion === mockQuestions.length - 1}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Câu tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:block lg:w-[30%] bg-white border-l p-6">
          <div className="sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-4">Bảng câu hỏi</h3>

            <div className="flex items-center gap-4 text-sm mb-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                <span className="text-gray-600">Chưa làm</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                <span className="text-gray-600">Đã làm</span>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-6">
              {mockQuestions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`
                    relative aspect-square rounded-lg font-medium transition-all
                    ${
                      currentQuestion === index
                        ? "ring-2 ring-blue-600 ring-offset-2"
                        : ""
                    }
                    ${
                      getQuestionStatus(index) === "answered"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }
                  `}
                >
                  {index + 1}
                  {flagged.has(index) && (
                    <Flag className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500 fill-yellow-500" />
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Đã làm:</span>
                <span className="font-medium text-green-600">{answeredCount}/40</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Chưa làm:</span>
                <span className="font-medium text-gray-900">{unansweredCount}/40</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSubmitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Xác nhận nộp bài</h3>
            <p className="text-gray-600 mb-2">
              Bạn đã làm <strong>{answeredCount}/{mockQuestions.length}</strong> câu.
            </p>
            {unansweredCount > 0 && (
              <p className="text-gray-600 mb-4">
                Bạn còn <strong className="text-red-600">{unansweredCount} câu chưa làm</strong>.
              </p>
            )}
            <p className="text-gray-900 font-medium mb-6">Bạn có chắc chắn muốn nộp bài?</p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Đồng ý nộp
              </button>
            </div>
          </div>
        </div>
      )}

      {showExitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Cảnh báo</h3>
            <p className="text-gray-600 mb-6">
              Nếu bạn thoát bây giờ, bài làm của bạn sẽ không được lưu. Bạn có chắc chắn muốn thoát?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowExitModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Ở lại
              </button>
              <button
                onClick={() => navigate("/exams")}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Thoát
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
