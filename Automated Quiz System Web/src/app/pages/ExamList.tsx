import { Link } from "react-router";
import { Clock, FileText, Search, Award } from "lucide-react";
import { useState } from "react";

const exams = [
  {
    id: 1,
    title: "Đề thi học kỳ I - Toán 12",
    subject: "Toán học",
    duration: 90,
    questions: 50,
    difficulty: "Khó",
    bestScore: 8.5,
    attempted: true,
  },
  {
    id: 2,
    title: "Ôn tập chương Điện học",
    subject: "Vật lý",
    duration: 45,
    questions: 30,
    difficulty: "Trung bình",
    bestScore: null,
    attempted: false,
  },
  {
    id: 3,
    title: "Ngữ pháp tiếng Anh cơ bản",
    subject: "Tiếng Anh",
    duration: 60,
    questions: 40,
    difficulty: "Dễ",
    bestScore: 9.0,
    attempted: true,
  },
  {
    id: 4,
    title: "Hóa hữu cơ - Phần 1",
    subject: "Hóa học",
    duration: 50,
    questions: 35,
    difficulty: "Khó",
    bestScore: null,
    attempted: false,
  },
  {
    id: 5,
    title: "Lịch sử Việt Nam 1930-1945",
    subject: "Lịch sử",
    duration: 45,
    questions: 30,
    difficulty: "Trung bình",
    bestScore: 7.5,
    attempted: true,
  },
  {
    id: 6,
    title: "Di truyền học phân tử",
    subject: "Sinh học",
    duration: 60,
    questions: 40,
    difficulty: "Khó",
    bestScore: null,
    attempted: false,
  },
];

export function ExamList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");

  const filteredExams = exams.filter((exam) => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = !selectedSubject || exam.subject === selectedSubject;
    const matchesStatus =
      !selectedStatus ||
      (selectedStatus === "done" && exam.attempted) ||
      (selectedStatus === "new" && !exam.attempted);
    const matchesDifficulty = !selectedDifficulty || exam.difficulty === selectedDifficulty;

    return matchesSearch && matchesSubject && matchesStatus && matchesDifficulty;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Danh sách đề thi</h1>
        <p className="text-gray-600">Luyện tập với hàng trăm đề thi chất lượng cao</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm đề thi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Tất cả môn học</option>
            <option value="Toán học">Toán học</option>
            <option value="Vật lý">Vật lý</option>
            <option value="Hóa học">Hóa học</option>
            <option value="Sinh học">Sinh học</option>
            <option value="Tiếng Anh">Tiếng Anh</option>
            <option value="Lịch sử">Lịch sử</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="new">Chưa làm</option>
            <option value="done">Đã làm</option>
          </select>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Tất cả độ khó</option>
            <option value="Dễ">Dễ</option>
            <option value="Trung bình">Trung bình</option>
            <option value="Khó">Khó</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((exam) => (
          <div
            key={exam.id}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {exam.subject}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    exam.difficulty === "Dễ"
                      ? "bg-green-100 text-green-700"
                      : exam.difficulty === "Trung bình"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {exam.difficulty}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-4 text-lg min-h-[3.5rem]">{exam.title}</h3>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{exam.duration} phút</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  <span>{exam.questions} câu</span>
                </div>
              </div>

              {exam.attempted && exam.bestScore && (
                <div className="mb-4 p-3 bg-green-50 rounded-lg flex items-center gap-2">
                  <Award className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700">Điểm cao nhất: <strong>{exam.bestScore}</strong></span>
                </div>
              )}

              <Link
                to={`/exams/${exam.id}/preview`}
                className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                {exam.attempted ? "Làm lại" : "Làm bài"}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Không tìm thấy đề thi nào</p>
        </div>
      )}
    </div>
  );
}
