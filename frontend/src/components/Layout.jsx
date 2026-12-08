import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

export default function Layout() {
    return (
        <div className="relative flex min-h-screen w-full">
            <Sidebar />
            <Outlet />
        </div>

    )
}