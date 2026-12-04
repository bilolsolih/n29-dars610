import {useContext, useState} from "react";
import axios from 'axios';
import {PermissionsContext} from "../../common/contexts/PermissionsContext.ts";

export default function NewsPage() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const ctx = useContext(PermissionsContext);

  return <>
    <h1>News page</h1>

    {!ctx.isAuthenticated && <>
      <input type="text" value={login} onChange={(event) => setLogin(event.target.value)}/>
      <input type="text" value={password} onChange={(event) => setPassword(event.target.value)}/>
      <button onClick={async () => {
        const response = await axios.post(
          'http://localhost:8888/api/v1/users/sign-in',
          {login: login, password: password}
        );
        if (response.status == 200) {
          ctx.setIsAuthenticated(true);
          ctx.setPermissions(new Set(response.data.permissions));
        } else {
          // error message chiqarib berishimiz kerak
        }
      }}>Login
      </button>
    </>}

    {ctx.isAuthenticated && <>
      <button onClick={() => {
        ctx.setIsAuthenticated(false);
        ctx.setPermissions(new Set());
      }}>Logout
      </button>
    </>}


  </>
}