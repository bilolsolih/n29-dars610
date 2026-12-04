import {createContext, type Dispatch, type SetStateAction} from "react";

export interface IPermissionsContext {
  isAuthenticated: boolean;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
  permissions: Set<string>;
  setPermissions: Dispatch<SetStateAction<Set<string>>>;
}

export const PermissionsContext = createContext<IPermissionsContext>({
  isAuthenticated: false,
  setIsAuthenticated: _ => null,
  permissions: new Set(),
  setPermissions: _ => null,
});