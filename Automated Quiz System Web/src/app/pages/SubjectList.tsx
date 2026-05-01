import { Link } from "react-router";
import { Search, Filter } from "lucide-react";
import { useState } from "react";

const subjects = [
  { id: 1, name: "Toán học", icon: "📐", exams: 120, lessons: 45, progress: 65, color: "bg-blue-100 text-blue-600" },
  { id: 2, name: "Vật lý", icon: "⚛️", exams: 85, lessons: 38, progress: 42, color: "bg-purple-100 text-purple-600" },
  { id: 3, name: "Hóa học", icon: "🧪", exams: 78, lessons: 35, progress: 58, color: "bg-green-100 text-green-600" },
  { id: 4, name: "Sinh học", icon: "🧬", exams: 65, lessons: 30, progress: 73, color: "bg-pink-100 text-pink-600" },
  { id: 5, name: "Tiếng Anh", icon: "🇬🇧", exams: 95, lessons: 50, progress: 88, color: "bg-orange-100 text-orange-600" },
  { id: 6, name: "Lịch sử", icon: "📜", exams: 45, lessons: 25, progress: 45, color: "bg-yellow-100 text-yellow-600" },
  { id: 7, name: "Địa lý", icon: "🌍", exams: 52, lessons: 28, progress: 52, color: "bg-teal-100 text-teal-600" },
  { id: 8, name: "Văn học", icon: "📚", exams: 68, lessons: 32, progress: 38, color: "bg-red-100 text-red-600" },
  { id: 9, name: "Tin học", icon: "💻", exams: 55, lessons: 40, progress: 62, color: "bg-indigo-100 text-indigo-600" },
];

export function SubjectList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("");

  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Danh sách môn học</h1>
        <p className="text-gray-600">Chọn môn học để bắt đầu ôn tập</p>
      </div>

      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm môn học..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">Tất cả khối lớp</option>
          <option value="10">Khối 10</option>
          <option value="11">Khối 11</option>
          <option value="12">Khối 12</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((subject) => (
          <Link
            key={subject.id}
            to={`/subjects/${subject.id}`}
            className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-16 h-16 rounded-full ${subject.color} flex items-center justify-center text-3xl flex-shrink-0`}>
                {subject.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-900 mb-1">{subject.name}</h3>
                <div className="text-sm text-gray-600">
                  {subject.lessons} bài học • {subject.exams} đề thi
                </div>
              </div>
            </div>

            <div className="mb-2">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600">Tiến độ</span>
                <span className="font-medium text-gray-900">{subject.progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${subject.progress}%` }}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2">
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
          Trước
        </button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Sau</button>
      </div>
    </div>
  );
}
