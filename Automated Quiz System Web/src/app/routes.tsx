import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { ForgotPassword } from "./pages/auth/ForgotPassword";
import { SubjectList } from "./pages/SubjectList";
import { SubjectDetail } from "./pages/SubjectDetail";
import { ExamList } from "./pages/ExamList";
import { ExamPreview } from "./pages/ExamPreview";
import { ExamTaking } from "./pages/ExamTaking";
import { ExamResult } from "./pages/ExamResult";
import { Profile } from "./pages/Profile";
import { AdminDashboard } from "./pages/admin/Dashboard";
import { AdminUsers } from "./pages/admin/Users";
import { AdminSubjects } from "./pages/admin/Subjects";
import { AdminQuestions } from "./pages/admin/Questions";
import { AdminExams } from "./pages/admin/Exams";
import { UserLayout } from "./layouts/UserLayout";
import { AdminLayout } from "./layouts/AdminLayout";

export const router = createBrowserRouter([
  {
    path: "/auth/login",
    Component: Login,
  },
  {
    path: "/auth/register",
    Component: Register,
  },
  {
    path: "/auth/forgot-password",
    Component: ForgotPassword,
  },
  {
    path: "/",
    Component: UserLayout,
    children: [
      { index: true, Component: Home },
      { path: "subjects", Component: SubjectList },
      { path: "subjects/:id", Component: SubjectDetail },
      { path: "exams", Component: ExamList },
      { path: "exams/:id/preview", Component: ExamPreview },
      { path: "profile", Component: Profile },
    ],
  },
  {
    path: "/exam/:id",
    Component: ExamTaking,
  },
  {
    path: "/exam/:id/result",
    Component: ExamResult,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "users", Component: AdminUsers },
      { path: "subjects", Component: AdminSubjects },
      { path: "questions", Component: AdminQuestions },
      { path: "exams", Component: AdminExams },
    ],
  },
]);
