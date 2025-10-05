import React, { useEffect, useState } from 'react';
import Loader from '../layout/Loader';
import {toast} from 'react-hot-toast';
import {MDBTable, MDBTableHead, MDBTableBody} from 'mdb-react-ui-kit';
import MetaData from "../layout/MetaData";
import {Link} from 'react-router-dom';
import { useDeleteProductMutation, useGetAdminProductsQuery } from '../../redux/api/productsApi';
import AdminLayout from '../layout/AdminLayout';

const ListProducts = () => {
    const {data, isLoading, error} = useGetAdminProductsQuery();
    const [deleteProduct, {isLoading: isDeleteLoading, error: deleteError, isSuccess}] = useDeleteProductMutation();
    const [sortConfig, setSortConfig] = useState({key: '', direction: ''});

    useEffect(() =>{
        if(error) {
            toast.error(error?.data?.message);
        }
        if(deleteError) {
            toast.error(deleteError?.data?.message);
        }
        if(isSuccess){
            toast.success("Product Deleted");
        }
    },[error, deleteError, isSuccess]);

    const deleteProductHandler = (id) => {
        deleteProduct(id);
    }

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({key, direction});
    };

    const sortedProducts = React.useMemo(() => {
        if (!data?.products) return [];
        
        let sortableProducts = [...data.products];
        if (sortConfig.key) {
            sortableProducts.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableProducts;
    }, [data?.products, sortConfig]);

    if (isLoading) return <Loader />;
    
    return (
        <AdminLayout>
            <MetaData title={"All Products"} />
            <h1 className='my-5'>{data?.products?.length} Products</h1>
            <MDBTable className='px-3' bordered striped hover>
                <MDBTableHead>
                    <tr>
                        <th 
                            scope='col' 
                            onClick={() => handleSort('_id')}
                            style={{cursor: 'pointer'}}
                        >
                            ID {sortConfig.key === '_id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                        </th>
                        <th 
                            scope='col' 
                            onClick={() => handleSort('name')}
                            style={{cursor: 'pointer'}}
                        >
                            Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                        </th>
                        <th 
                            scope='col' 
                            onClick={() => handleSort('stock')}
                            style={{cursor: 'pointer'}}
                        >
                            Stock {sortConfig.key === 'stock' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                        </th>
                        <th scope='col'>Actions</th>
                    </tr>
                </MDBTableHead>
                <MDBTableBody>
                    {sortedProducts.map((product) => (
                        <tr key={product?._id}>
                            <td>{product?._id}</td>
                            <td>{product?.name}</td>
                            <td>{product?.stock}</td>
                            <td>
                                <Link to={`/admin/products/${product?._id}`} className='btn btn-outline-primary'>
                                    <i className='fa fa-pencil'></i>
                                </Link>
                                <Link to={`/admin/products/${product?._id}/upload_images`} className='btn btn-outline-success ms-2'>
                                    <i className='fa fa-image'></i>
                                </Link>
                                <button className='btn btn-outline-danger ms-2' 
                                    onClick={() => deleteProductHandler(product?._id)}
                                    disabled={isDeleteLoading}
                                    >
                                    <i className='fa fa-trash'></i>
                                </button>
                            </td>
                        </tr>
                    ))}
                </MDBTableBody>
            </MDBTable>
        </AdminLayout>
    );
}

export default ListProducts;
