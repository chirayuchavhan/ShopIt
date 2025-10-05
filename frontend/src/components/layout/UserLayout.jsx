import React from 'react';
import SideMenu from './SideMenu';

const UserLayout = ({ children }) => {

    const menuItem = [
        {
            name : "Profile",
            url : "/me/profile",
            icon : "fas fa-user",
        },
         {
            name : "Update Profile",
            url : "/me/update_profile",
            icon : "fas fa-user",
        },
         {
            name : "Upload Avatar",
            url : "/me/upload_avatar",
            icon : "fas fa-user",
        },
         {
            name : "Update Password",
            url : "/me/update_password",
            icon : "fas fa-user",
        },
    ]

    return (
        <div>
            {/* Header Section */}
            <div className='mt-2 mb-4 py-3'>
                <h2 className='text-center fw-bolder fs-4'>User Setting</h2>
            </div>

            {/* Main Content */}
            <div className="container-fluid px-3">
                <div className="row justify-content-between">
                    <div className="col-12 col-md-3 col-lg-2">
                        <div className="sidebar-content">
                            <p className="mb-2 fw-semibold"><SideMenu menuItem={menuItem}/></p>
                            {/* Add your sidebar navigation items here */}
                        </div>
                    </div>
                    <div className="col-12 col-md-9 col-lg-10 user-dashboard">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserLayout;
