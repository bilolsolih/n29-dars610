import {Link, useNavigate} from "react-router";
import {useEffect} from "react";

export default function CoursesPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      navigate('/newsss')
    }, 3000)

    return () => clearTimeout(timeoutId);
  }, []);

  return <>
    <h1>Courses page</h1>
    <main className="flex flex-col gap-4">
      <Link to='/courses/1'>Course 1</Link>
      <Link to='/courses/2'>Course 2</Link>
      <Link to='/courses/3'>Course 3</Link>
    </main>
  </>
}