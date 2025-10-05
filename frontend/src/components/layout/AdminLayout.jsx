import React from 'react';
import SideMenu from './SideMenu';

const AdminLayout = ({ children }) => {

    const menuItem = [
        {
            name : "Dashboard",
            url : "/admin/dashboard",
            icon : "fas fa-tachometer-alt",
        },
         {
            name : "New Product",
            url : "/admin/product/new",
            icon : "fas fa-plus",
        },
         {
            name : "Products",
            url : "/admin/products",
            icon : "fab fa-product-hunt",
        },
        {
            name : "Orders",
            url : "/admin/orders",
            icon : "fas fa-receipt",
        },
        {
            name : "Users",
            url : "/admin/users",
            icon : "fas fa-user",
        },
        {
            name : "Reviews",
            url : "/admin/reviews",
            icon : "fas fa-star",
        },
    ]

    return (
        <div>
            {/* Header Section */}
            <div className='mt-2 mb-4 py-3'>
                <h2 className='text-center fw-bolder fs-4'>Admin Setting</h2>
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

export default AdminLayout;
