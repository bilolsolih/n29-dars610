import {createRoot} from "react-dom/client";
import './styles.css';
import {createBrowserRouter, NavLink, Outlet, RouterProvider} from "react-router";
import NewsPage from "./features/news/pages/NewsPage.tsx";
import CoursesPage from "./features/courses/pages/CoursesPage.tsx";
import CourseDetailPage from "./features/courses/pages/CoursesDetailPage.tsx";
import {useState} from "react";
import {PermissionsContext} from "./features/common/contexts/PermissionsContext.ts";
import axios from "axios";

export default function MainLayout() {
  const [permissions, setPermissions] = useState<Set<string>>(new Set());
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return <>
    <PermissionsContext value={{permissions, setPermissions, isAuthenticated, setIsAuthenticated}}>
      <header className="flex flex-row justify-center py-6 rounded-lg bg-black">
        <nav>
          <ul className="flex flex-row gap-4">
            <li><NavLink to="/courses" className={({isActive}) => isActive ? 'bg-blue-500' : ''}>Courses</NavLink></li>
            <li><NavLink to="/news" className={({isActive}) => isActive ? 'bg-blue-500' : ''}>News</NavLink></li>
          </ul>
        </nav>
      </header>
      <Outlet/>
    </PermissionsContext>
  </>
}


export function ErrorPage() {
  return <>
    <h1>Nimadur xato ketti</h1>
  </>
}

const router = createBrowserRouter([
  {
    path: '/', element: <MainLayout/>, children: [
      {path: 'news', element: <NewsPage/>},
      {
        path: 'courses', element: <CoursesPage/>, loader: async (_, __) => {
          const response = await axios.get('http://10.10.1.190:8888/admin/author');
          return response.data;
        }, action: async (args) => {
          const data = await args.request.formData();
          const response = await axios.post('http://10.10.1.190:8888/admin/author', {fullName: data.get('fullName')});
          return response.data;
        },
      },
      {path: 'courses/:id', element: <CourseDetailPage/>},
    ], errorElement: <ErrorPage/>
  },
]);

const root = createRoot(document.getElementById('root')!);
root.render(<RouterProvider router={router}/>);