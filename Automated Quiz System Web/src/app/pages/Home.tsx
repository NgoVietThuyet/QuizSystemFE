import { Link } from "react-router";
import { BookOpen, FileText, Users, Award, ArrowRight, Clock, CheckCircle } from "lucide-react";

const stats = [
  { label: "Học viên", value: "10,000+", icon: Users },
  { label: "Đề thi", value: "500+", icon: FileText },
  { label: "Môn học", value: "50+", icon: BookOpen },
  { label: "Lượt thi", value: "100,000+", icon: Award },
];

const subjects = [
  { id: 1, name: "Toán học", icon: "📐", exams: 120, color: "bg-blue-100 text-blue-600" },
  { id: 2, name: "Vật lý", icon: "⚛️", exams: 85, color: "bg-purple-100 text-purple-600" },
  { id: 3, name: "Hóa học", icon: "🧪", exams: 78, color: "bg-green-100 text-green-600" },
  { id: 4, name: "Sinh học", icon: "🧬", exams: 65, color: "bg-pink-100 text-pink-600" },
  { id: 5, name: "Tiếng Anh", icon: "🇬🇧", exams: 95, color: "bg-orange-100 text-orange-600" },
  { id: 6, name: "Lịch sử", icon: "📜", exams: 45, color: "bg-yellow-100 text-yellow-600" },
  { id: 7, name: "Địa lý", icon: "🌍", exams: 52, color: "bg-teal-100 text-teal-600" },
  { id: 8, name: "Văn học", icon: "📚", exams: 68, color: "bg-red-100 text-red-600" },
];

const recentExams = [
  {
    id: 1,
    title: "Đề thi học kỳ I - Toán 12",
    subject: "Toán học",
    duration: 90,
    questions: 50,
    difficulty: "Khó",
  },
  {
    id: 2,
    title: "Ôn tập chương Điện học",
    subject: "Vật lý",
    duration: 45,
    questions: 30,
    difficulty: "Trung bình",
  },
  {
    id: 3,
    title: "Ngữ pháp tiếng Anh cơ bản",
    subject: "Tiếng Anh",
    duration: 60,
    questions: 40,
    difficulty: "Dễ",
  },
];

export function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Nền tảng ôn thi trắc nghiệm hàng đầu Việt Nam
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Hơn 500+ đề thi, 10,000+ câu hỏi chất lượng cao giúp bạn đạt điểm số tuyệt vời
              </p>
              <Link
                to="/exams"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Bắt đầu ôn thi ngay
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span>Đề thi cập nhật liên tục</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span>Giải thích chi tiết từng câu</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span>Theo dõi tiến độ học tập</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span>Hỗ trợ 24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Môn học nổi bật</h2>
            <p className="text-gray-600">Chọn môn học bạn muốn ôn tập</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                to={`/subjects/${subject.id}`}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className={`w-16 h-16 rounded-full ${subject.color} flex items-center justify-center text-3xl mb-4`}>
                  {subject.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{subject.name}</h3>
                <p className="text-sm text-gray-600">{subject.exams} đề thi</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/subjects"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Xem tất cả môn học
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Đề thi mới nhất</h2>
            <p className="text-gray-600">Luyện tập với những đề thi được cập nhật hàng ngày</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {recentExams.map((exam) => (
              <div
                key={exam.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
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

                  <h3 className="font-semibold text-gray-900 mb-4 text-lg">{exam.title}</h3>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{exam.duration} phút</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      <span>{exam.questions} câu</span>
                    </div>
                  </div>

                  <Link
                    to={`/exams/${exam.id}/preview`}
                    className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Làm bài
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/exams"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Xem tất cả đề thi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
