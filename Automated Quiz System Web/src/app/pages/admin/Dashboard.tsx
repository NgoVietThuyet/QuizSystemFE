import { Users, FileText, FileQuestion, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const stats = [
  { label: "Tổng học viên", value: "1,234", icon: Users, color: "bg-blue-100 text-blue-600" },
  { label: "Tổng đề thi", value: "156", icon: FileText, color: "bg-green-100 text-green-600" },
  { label: "Tổng câu hỏi", value: "3,456", icon: FileQuestion, color: "bg-purple-100 text-purple-600" },
  { label: "Lượt thi hôm nay", value: "89", icon: TrendingUp, color: "bg-orange-100 text-orange-600" },
];

const chartData = [
  { name: "T2", value: 45 },
  { name: "T3", value: 67 },
  { name: "T4", value: 52 },
  { name: "T5", value: 89 },
  { name: "T6", value: 76 },
  { name: "T7", value: 95 },
  { name: "CN", value: 58 },
];

const recentExams = [
  { student: "Nguyễn Văn A", exam: "Toán 12 - HK1", score: 8.5, time: "10 phút trước" },
  { student: "Trần Thị B", exam: "Vật lý 11", score: 7.0, time: "25 phút trước" },
  { student: "Lê Văn C", exam: "Hóa học 12", score: 9.0, time: "1 giờ trước" },
  { student: "Phạm Thị D", exam: "Sinh học 10", score: 6.5, time: "2 giờ trước" },
  { student: "Hoàng Văn E", exam: "Tiếng Anh 12", score: 8.0, time: "3 giờ trước" },
];

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Tổng quan hệ thống</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Số lượt thi 7 ngày gần nhất</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Các lượt thi mới nhất</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Học viên</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Đề thi</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Điểm</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentExams.map((exam, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-4 px-6">{exam.student}</td>
                  <td className="py-4 px-6">{exam.exam}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`font-semibold ${
                        exam.score >= 8 ? "text-green-600" : exam.score >= 6.5 ? "text-yellow-600" : "text-red-600"
                      }`}
                    >
                      {exam.score}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{exam.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
