import {useParams} from "react-router";
import Requires from "../../common/components/Requires.tsx";


export default function CourseDetailPage() {
  const params = useParams();
  return <>
    <h1>CourseDetail page</h1>
    <p>Course {params.id} haqida batafsil</p>

    <Requires permission={'permission:get-all'}>
      <h1>O'ta maxfiy ma'lumot, ko'rish uchun permission:get-all kerak</h1>
    </Requires>

    <Requires permission={'permission:create'}>
      <h1>O'ta maxfiy ma'lumot, ko'rish uchun permission:create kerak</h1>
    </Requires>

    <Requires permission={'role:create'}>
      <h1>O'ta maxfiy ma'lumot, ko'rish uchun role:create kerak</h1>
    </Requires>
  </>
}