import { Outlet } from "react-router";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import SideBar from "../components/SideBar";
import { useState, useRef, useEffect } from "react";

const Dashboard = () => {

    const [menuClick, setMenuClick] = useState(false);

    const menuRef = useRef(null);
    const sideBarRef = useRef(null);

    useEffect(() => {

        if (!menuClick) return;

        const handleOutsideClick = (e) => {

            if (menuRef.current.contains(e.target)) {
                return;
            }
            if (sideBarRef.current.contains(e.target)) {
                return;
            }
            setMenuClick(false);
        }

        document.addEventListener("pointerdown", handleOutsideClick);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
        }

    }, [menuClick]);

    const returnClick = () => {
        setMenuClick(prev => !prev);
    }

    return (
        <div>
            <Header click={returnClick} menuRef={menuRef} />
            <div className="dasboard-body">
                {menuClick && <SideBar isOpen={menuClick} sideBarRef={sideBarRef} />}
                <SearchBar />
            </div>
            <Outlet />
        </div>
    )
}
export default Dashboard;