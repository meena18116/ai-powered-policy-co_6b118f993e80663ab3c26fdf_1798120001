import { createContext, useContext, useState, type ReactNode } from "react";
type Role = "Admin" | "Employee";
const Ctx = createContext<{ role: Role; setRole: (r: Role) => void }>({ role: "Admin", setRole: () => {} });
export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("Admin");
  return <Ctx.Provider value={{ role, setRole }}>{children}</Ctx.Provider>;
}
export const useRole = () => useContext(Ctx);
