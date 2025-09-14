import Menu from "@/components/global/Menu";
import { Outlet } from "react-router-dom";

export default function PrincipalLayout() {
  return (
    <>
      <Menu />
      
      <main className={``}>
        <Outlet />
      </main>

      {/* <Footer /> */}
    </>
  );
}