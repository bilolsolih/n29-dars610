import {createContext, type Dispatch, type SetStateAction} from "react";

export const AuthContext = createContext<{ token: string | null, setToken: Dispatch<SetStateAction<string | null>> }>({token: null, setToken: _ => null});