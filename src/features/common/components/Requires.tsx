import {useContext} from "react";
import {PermissionsContext} from "../contexts/PermissionsContext.ts";

export default function Requires({permission, children}: { permission: string, children: any }) {
  const ctx = useContext(PermissionsContext);
  return <>
    {ctx.permissions.has(permission) && children}
  </>
}