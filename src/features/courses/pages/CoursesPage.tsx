import {Form, useActionData, useLoaderData, useRevalidator} from "react-router";
import {useRef} from "react";
import axios from "axios";

export default function CoursesPage() {
  const data = useLoaderData();
  const action = useActionData();
  const form = useRef<HTMLFormElement | null>(null);
  const revalidator = useRevalidator();

  if (action) {
    form.current?.reset();
  }

  return <>
    <Form method={'post'} ref={form}>
      <label>Full name:
        <input type="text" name='fullName'/>
      </label>
      <button type='submit'>Create</button>
    </Form>
    {action && <p>Created</p>}
    {data && data.map(x => <div key={x.id}>
      <h1>{x.fullName}</h1>
      <button onClick={async () => {
        const response = await axios.delete('http://10.10.1.190:8888/admin/author/' + x.id);
        await revalidator.revalidate();
      }}>X
      </button>
    </div>)}
  </>
}