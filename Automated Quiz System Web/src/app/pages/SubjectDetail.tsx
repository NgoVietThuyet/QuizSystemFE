import { Link, useParams } from "react-router";
import { ChevronRight, Play, FileText, CheckCircle, Circle } from "lucide-react";
import { useState } from "react";

const lessons = [
  {
    id: 1,
    chapter: "Chương 1: Đại số",
    topics: [
      { id: 1, title: "Bài 1: Hàm số bậc nhất", type: "video", completed: true },
      { id: 2, title: "Bài 2: Hàm số bậc hai", type: "text", completed: true },
      { id: 3, title: "Bài 3: Bất phương trình", type: "video", completed: false },
      { id: 4, title: "Bài 4: Phương trình mũ", type: "text", completed: false },
    ],
  },
  {
    id: 2,
    chapter: "Chương 2: Hình học",
    topics: [
      { id: 5, title: "Bài 1: Vectơ trong không gian", type: "video", completed: false },
      { id: 6, title: "Bài 2: Tích vô hướng", type: "text", completed: false },
      { id: 7, title: "Bài 3: Phương trình đường thẳng", type: "video", completed: false },
    ],
  },
];

export function SubjectDetail() {
  const { id } = useParams();
  const [expandedChapter, setExpandedChapter] = useState<number | null>(1);

  const toggleChapter = (chapterId: number) => {
    setExpandedChapter(expandedChapter === chapterId ? null : chapterId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:text-blue-600">Trang chủ</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/subjects" className="hover:text-blue-600">Ôn tập</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">Toán học</span>
      </nav>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl">
            📐
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">Toán học</h1>
            <p className="text-blue-100">Chương trình Toán học lớp 12 - Chuẩn bị cho kỳ thi THPT</p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span>Tiến độ ôn tập</span>
            <span className="font-semibold">65%</span>
          </div>
          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: "65%" }} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Danh sách bài học</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {lessons.map((chapter) => (
            <div key={chapter.id}>
              <button
                onClick={() => toggleChapter(chapter.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{chapter.chapter}</span>
                <ChevronRight
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    expandedChapter === chapter.id ? "rotate-90" : ""
                  }`}
                />
              </button>

              {expandedChapter === chapter.id && (
                <div className="bg-gray-50">
                  {chapter.topics.map((topic) => (
                    <Link
                      key={topic.id}
                      to={`/subjects/${id}/lessons/${topic.id}`}
                      className="flex items-center gap-4 px-12 py-4 hover:bg-gray-100 transition-colors border-t border-gray-200"
                    >
                      {topic.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      )}

                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{topic.title}</div>
                      </div>

                      {topic.type === "video" ? (
                        <Play className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      ) : (
                        <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
