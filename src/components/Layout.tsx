import { NavLink, Outlet } from "react-router-dom";

function Layout(){
    return(
        <>
        <header>
            <nav aria-label= "Main navigation">
                <NavLink to = "/">My Tasks</NavLink>
                <NavLink to="/tasks/new">Add task</NavLink>
            </nav>
        </header>

        {/*Outlet is the hole where the current page appears*/}
        <main>
            <Outlet/>
        </main>
        </>
    );
}

export default Layout;