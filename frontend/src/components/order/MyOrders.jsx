import React, { useEffect, useState } from 'react';
import { useMyOrdersQuery } from '../../redux/api/orderApi';
import Loader from '../layout/Loader';
import { toast } from 'react-hot-toast';
import { MDBTable, MDBTableHead, MDBTableBody } from 'mdb-react-ui-kit';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import MetaData from "../layout/MetaData";
import { useDispatch } from 'react-redux';
import { clearCart } from '../../redux/features/cartSlice';


const MyOrders = () => {
    const { data, isLoading, error } = useMyOrdersQuery();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const orderSuccess = searchParams.get("order_success");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message);
        }

        if(orderSuccess){
            dispatch(clearCart());
            navigate("/me/orders")
        }
    }, [error, orderSuccess]);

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
            const aValue = sortConfig.key === 'amount' ? a.totalAmount : 
                          sortConfig.key === 'status' ? a.paymentInfo?.status :
                          sortConfig.key === 'orderStatus' ? a.orderStatus : a._id;
            const bValue = sortConfig.key === 'amount' ? b.totalAmount : 
                          sortConfig.key === 'status' ? b.paymentInfo?.status :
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
        <>
        < MetaData title={"My Order Details"} />
        
        <div>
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
                            onClick={() => handleSort('amount')}
                        >
                            Amount Paid{getSortIcon('amount')}
                        </th>
                        <th 
                            scope='col'
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('status')}
                        >
                            Payment Status{getSortIcon('status')}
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
                            <td>${order.totalAmount}</td>
                            <td>{order.paymentInfo?.status?.toUpperCase()}</td>
                            <td>{order.orderStatus}</td>
                            <td>
                                <Link 
                                    to={`/me/order/${order._id}`} 
                                    className='btn btn-primary btn-sm me-2'
                                >
                                    <i className='fa fa-eye'></i>
                                </Link>
                                <Link 
                                    to={`/invoice/order/${order._id}`} 
                                    className='btn btn-success btn-sm'
                                >
                                    <i className='fa fa-print'></i>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </MDBTableBody>
            </MDBTable>
        </div>
        </>
    );
};

export default MyOrders;
