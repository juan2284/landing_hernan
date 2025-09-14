import ScrollToTop from "@/components/global/ScrollToTop";
import PrincipalLayout from "@/layouts/PrincipalLayout";
import PrincipalView from "@/views/PrincipalView";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";

export default function Router() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/*" element={
            <Outlet />
          }>

          <Route element={<PrincipalLayout />}>
            <Route path="" element={<PrincipalView />} index />
          </Route>
          {/* <Route element={<GlobalLayout />}>
            <Route path="nosotros" element={<AboutUsView />} />
            <Route path="libros" element={<BookShopView />} />
          </Route> */}
        </Route>

      </Routes>
    </BrowserRouter>
  );
}