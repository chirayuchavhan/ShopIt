import React, { useEffect, useState } from 'react';
import { useDeleteOrderMutation, useGetAdminOrdersQuery } from '../../redux/api/orderApi';
import Loader from '../layout/Loader';
import { toast } from 'react-hot-toast';
import { MDBTable, MDBTableHead, MDBTableBody, MDBBtn } from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
import AdminLayout from '../layout/AdminLayout';
import MetaData from '../layout/MetaData';

const ListOrders = () => {
    const { data, isLoading, error } = useGetAdminOrdersQuery();
    const [deleteOrder, { error: deleteError, isLoading: isDeleteLoading, isSuccess }] = useDeleteOrderMutation();
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message);
        }
        if (deleteError) {
            toast.error(deleteError?.data?.message);
        }
        if (isSuccess) {
            toast.success("Order Deleted");
        }
    }, [error, deleteError, isSuccess]);

    const deleteOrderHandler = (id) => {
        if (window.confirm('Are you sure you want to delete this order?')) {
            deleteOrder(id);
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedOrders = React.useMemo(() => {
        if (!data?.orders || !sortConfig.key) return data?.orders || [];
        
        return [...data.orders].sort((a, b) => {
            const aValue = sortConfig.key === 'paymentStatus' ? a.paymentInfo?.status :
                          sortConfig.key === 'orderStatus' ? a.orderStatus : a._id;
            const bValue = sortConfig.key === 'paymentStatus' ? b.paymentInfo?.status :
                          sortConfig.key === 'orderStatus' ? b.orderStatus : b._id;

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data?.orders, sortConfig]);

    const getSortIcon = (columnKey) => {
        if (sortConfig.key === columnKey) {
            return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
        }
        return '';
    };

    if (isLoading) return <Loader />;

    return (
        <AdminLayout>
            <MetaData title={"All Orders"} />
            <h1 className='my-5'>{data?.orders?.length} Orders</h1>
            <MDBTable striped bordered hover className='px-3'>
                <MDBTableHead>
                    <tr>
                        <th 
                            scope='col' 
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('id')}
                        >
                            ID{getSortIcon('id')}
                        </th>
                        <th 
                            scope='col'
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('paymentStatus')}
                        >
                            Payment Status{getSortIcon('paymentStatus')}
                        </th>
                        <th 
                            scope='col'
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('orderStatus')}
                        >
                            Order Status{getSortIcon('orderStatus')}
                        </th>
                        <th scope='col'>Actions</th>
                    </tr>
                </MDBTableHead>
                <MDBTableBody>
                    {sortedOrders?.map((order) => (
                        <tr key={order._id}>
                            <td>{order._id}</td>
                            <td>{order.paymentInfo?.status?.toUpperCase()}</td>
                            <td>{order.orderStatus}</td>
                            <td>
                                <Link 
                                    to={`/admin/orders/${order._id}`} 
                                    className='btn btn-outline-primary btn-sm me-2'
                                >
                                    <i className='fa fa-pencil'></i>
                                </Link>
                                <MDBBtn 
                                    className='btn btn-outline-danger btn-sm'
                                    onClick={() => deleteOrderHandler(order._id)}
                                    disabled={isDeleteLoading}
                                >
                                    {isDeleteLoading ? (
                                        <i className="fa fa-spinner fa-spin"></i>
                                    ) : (
                                        <i className="fa fa-trash"></i>
                                    )}
                                </MDBBtn>
                            </td>
                        </tr>
                    ))}
                </MDBTableBody>
            </MDBTable>
        </AdminLayout>
    );
};

export default ListOrders;
