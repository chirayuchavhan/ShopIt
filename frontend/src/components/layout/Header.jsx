import React from "react";
import Search from "./Search";
import { useGetMeQuery } from "../../redux/api/userApi";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useLazyLogoutQuery } from "../../redux/api/authApi";

const Header = () => {

    const navigate = useNavigate();

    const {isLoading} = useGetMeQuery();

    const [logout] = useLazyLogoutQuery();

    const {user} = useSelector((state) => state.auth);
    const {cartItems} = useSelector((state) => state.cart);

    
    const logoutHandler = () => {
        logout();
        navigate(0);
    };

    return (
        <nav className="navbar row py-2">
            <div className="col-12 col-lg-2 col-md-3 ps-4">
                <div className="navbar-brand">
                    <a href="/">
                        <img 
                            src="/images/shopit_logo.png" 
                            alt="ShopIT Logo" 
                            style={{maxHeight: "40px", width: "auto"}}
                        />
                    </a>
                </div>
            </div>
            
            <div className="col-12 col-lg-6 col-md-5 mt-2 mt-md-0">
                < Search />
            </div>
            
            <div className="col-12 col-lg-4 col-md-4 mt-3 mt-md-0 text-end">
                <div className="d-flex justify-content-end align-items-center">
                    <a href="/cart" style={{textDecoration: "none"}} className="me-3">
                        <span id="cart" className="text-decoration-none">Cart</span>
                        <span className="badge ms-1" id="cart_count">{cartItems.length}</span>
                    </a>

                {user ? (
                    <div className="dropdown me-3">
                        <button
                            className="btn btn-sm dropdown-toggle text-white d-flex align-items-center"
                            type="button"
                            id="dropDownMenuButton"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <figure className="avatar avatar-nav mb-0 me-2">
                                <img
                                    src={user?.avatar ? user?.avatar?.url :"/images/default_avatar.jpg"}
                                    alt="User Avatar"
                                    className="rounded-circle"
                                    style={{width: "30px", height: "30px"}}
                                />
                            </figure>
                            <span className="small">{user?.name}</span>
                        </button>
                        <div className="dropdown-menu dropdown-menu-end" aria-labelledby="dropDownMenuButton">
                            {user?.role === "admin" && (
                              <Link className="dropdown-item small" to="/admin/dashboard">Dashboard</Link>
                            )}
                            <Link className="dropdown-item small" to="/me/orders">Orders</Link>
                            <Link className="dropdown-item small" to="/me/profile">Profile</Link>
                            <hr className="dropdown-divider" />
                            <Link className="dropdown-item small text-danger" to="/" onClick={logoutHandler}>Logout</Link>
                        </div>
                    </div>
                ):(
                    !isLoading && (
                         <Link to="/login" className="btn btn-sm" id="login_btn">Login</Link>
                    )
                )}
                </div>
            </div>
        </nav>
    )
}

export default Header;
