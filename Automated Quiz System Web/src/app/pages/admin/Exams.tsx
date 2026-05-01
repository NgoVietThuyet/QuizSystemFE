import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, X } from "lucide-react";

const mockExams = [
  {
    id: 1,
    title: "Đề thi học kỳ I - Toán 12",
    subject: "Toán học",
    duration: 90,
    questions: 50,
    status: "Published",
  },
  {
    id: 2,
    title: "Ôn tập chương Điện học",
    subject: "Vật lý",
    duration: 45,
    questions: 30,
    status: "Draft",
  },
];

export function AdminExams() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("config");
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    duration: "",
    totalQuestions: "",
    allowReview: true,
    shuffleQuestions: false,
  });

  const filteredExams = mockExams.filter((exam) =>
    exam.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(false);
    setFormData({
      title: "",
      subject: "",
      duration: "",
      totalQuestions: "",
      allowReview: true,
      shuffleQuestions: false,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý đề thi</h1>
          <p className="text-gray-600">Tạo và quản lý các đề thi trắc nghiệm</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Tạo đề thi mới
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm đề thi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Tên đề</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Môn học</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Thời gian</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Số câu</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Trạng thái</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-medium">{exam.title}</td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {exam.subject}
                    </span>
                  </td>
                  <td className="py-4 px-6">{exam.duration} phút</td>
                  <td className="py-4 px-6">{exam.questions} câu</td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        exam.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {exam.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-600 hover:bg-gray-50 rounded">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 max-w-4xl w-full my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Tạo đề thi mới</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-b border-gray-200 mb-6">
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab("config")}
                  className={`px-4 py-2 font-medium transition-colors ${
                    activeTab === "config"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Cấu hình chung
                </button>
                <button
                  onClick={() => setActiveTab("content")}
                  className={`px-4 py-2 font-medium transition-colors ${
                    activeTab === "content"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Xây dựng nội dung
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {activeTab === "config" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tên đề thi</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Môn học</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Chọn môn học</option>
                        <option value="Toán học">Toán học</option>
                        <option value="Vật lý">Vật lý</option>
                        <option value="Hóa học">Hóa học</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian (phút)
                      </label>
                      <input
                        type="number"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Số lượng câu hỏi
                    </label>
                    <input
                      type="number"
                      value={formData.totalQuestions}
                      onChange={(e) => setFormData({ ...formData, totalQuestions: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.allowReview}
                        onChange={(e) => setFormData({ ...formData, allowReview: e.target.checked })}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">Cho phép xem lại đáp án</span>
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.shuffleQuestions}
                        onChange={(e) =>
                          setFormData({ ...formData, shuffleQuestions: e.target.checked })
                        }
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">Đảo câu hỏi / Đảo đáp án</span>
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "content" && (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Chọn cách xây dựng đề</h4>

                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border-2 border-blue-500">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input type="radio" name="buildType" defaultChecked className="mt-1" />
                          <div>
                            <div className="font-medium text-gray-900 mb-1">Chọn câu thủ công</div>
                            <div className="text-sm text-gray-600">
                              Tự chọn từng câu hỏi từ ngân hàng câu hỏi
                            </div>
                          </div>
                        </label>
                      </div>

                      <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input type="radio" name="buildType" className="mt-1" />
                          <div>
                            <div className="font-medium text-gray-900 mb-1">
                              Sinh đề tự động
                            </div>
                            <div className="text-sm text-gray-600">
                              Hệ thống tự động chọn câu hỏi dựa trên độ khó
                            </div>
                          </div>
                        </label>

                        <div className="mt-4 grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Câu dễ</label>
                            <input
                              type="number"
                              placeholder="10"
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Câu trung bình</label>
                            <input
                              type="number"
                              placeholder="20"
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Câu khó</label>
                            <input
                              type="number"
                              placeholder="10"
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Lưu nháp
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Xuất bản đề thi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
