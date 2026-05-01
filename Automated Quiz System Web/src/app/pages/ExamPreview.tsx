import { Link, useParams, useNavigate } from "react-router";
import { Clock, FileText, AlertCircle, Play } from "lucide-react";

export function ExamPreview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const exam = {
    id: 1,
    title: "Đề thi học kỳ I - Toán 12",
    subject: "Toán học",
    duration: 90,
    questions: 50,
    difficulty: "Khó",
    description: "Đề thi tổng hợp kiến thức học kỳ I môn Toán lớp 12, bao gồm các chương: Hàm số, Đạo hàm, Tích phân, Hình học không gian.",
  };

  const rules = [
    "Không được làm mới trang trong quá trình làm bài",
    "Hệ thống sẽ tự động nộp bài khi hết thời gian",
    "Bạn có thể đánh dấu câu hỏi để xem lại sau",
    "Có thể chuyển qua lại giữa các câu hỏi tự do",
    "Kết quả sẽ được hiển thị ngay sau khi nộp bài",
  ];

  const handleStartExam = () => {
    navigate(`/exam/${id}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-lg rounded-full text-sm font-medium mb-4">
            {exam.subject}
          </div>
          <h1 className="text-3xl font-bold mb-4">{exam.title}</h1>
          <p className="text-blue-100">{exam.description}</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">{exam.duration}</div>
              <div className="text-sm text-gray-600">Phút</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">{exam.questions}</div>
              <div className="text-sm text-gray-600">Câu hỏi</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <AlertCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 mb-1">{exam.difficulty}</div>
              <div className="text-sm text-gray-600">Độ khó</div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quy chế thi</h2>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <ul className="space-y-3">
                {rules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/exams"
              className="flex-1 text-center px-6 py-4 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Quay lại
            </Link>
            <button
              onClick={handleStartExam}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <Play className="w-5 h-5" />
              BẮT ĐẦU LÀM BÀI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
