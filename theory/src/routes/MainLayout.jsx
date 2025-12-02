import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/nav/Navbar";

const MainLayout = () => {
    return (
        <>
            <div className="layout-container">
                <Navbar />
                <Outlet />
            </div>
        </>
    );
};

export default MainLayout;
