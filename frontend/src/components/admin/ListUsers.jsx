import React, { useEffect, useState } from 'react';
import Loader from '../layout/Loader';
import { toast } from 'react-hot-toast';
import { MDBTable, MDBTableHead, MDBTableBody, MDBBtn } from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
import AdminLayout from '../layout/AdminLayout';
import MetaData from '../layout/MetaData';
import { useDeleteUserMutation, useGetAdminUsersQuery } from '../../redux/api/userApi';

const ListUsers = () => {
    const { data, isLoading, error, refetch } = useGetAdminUsersQuery();
    const [deleteUser, { 
        error: deleteError, 
        isLoading: isDeleteLoading, 
        isSuccess 
    }] = useDeleteUserMutation();
    
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message);
        }
        if (deleteError) {
            toast.error(deleteError?.data?.message);
        }
        if (isSuccess) {
            toast.success("User Deleted");
            // Optionally refetch data if cache invalidation doesn't work
            refetch();
        }
    }, [error, deleteError, isSuccess, refetch]);

    const deleteUserHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(id).unwrap();
            } catch (error) {
                console.error('Delete failed:', error);
            }
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedUsers = React.useMemo(() => {
        if (!data?.users || !sortConfig.key) return data?.users || [];
        
        return [...data.users].sort((a, b) => {
            const aValue = a[sortConfig.key] || '';
            const bValue = b[sortConfig.key] || '';

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data?.users, sortConfig]);

    const getSortIcon = (columnKey) => {
        if (sortConfig.key === columnKey) {
            return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
        }
        return '';
    };

    if (isLoading) return <Loader />;

    return (
        <AdminLayout>
            <MetaData title={"All Users"} />
            <h1 className='my-5'>{data?.users?.length} Users</h1>
            <MDBTable striped bordered hover className='px-3'>
                <MDBTableHead>
                    <tr>
                        <th 
                            scope='col' 
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('_id')}
                        >
                            ID{getSortIcon('_id')}
                        </th>
                        <th 
                            scope='col'
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('name')}
                        >
                            Name{getSortIcon('name')}
                        </th>
                        <th 
                            scope='col'
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('email')}
                        >
                            Email{getSortIcon('email')}
                        </th>
                        <th 
                            scope='col'
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSort('role')}
                        >
                            Role{getSortIcon('role')}
                        </th>
                        <th scope='col'>Actions</th>
                    </tr>
                </MDBTableHead>
                <MDBTableBody>
                    {sortedUsers?.map((user) => (
                        <tr key={user._id}>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <span className={`badge ${user.role === 'admin' ? 'bg-success' : 'bg-primary'}`}>
                                    {user.role?.toUpperCase()}
                                </span>
                            </td>
                            <td>
                                <Link 
                                    to={`/admin/users/${user._id}`} 
                                    className='btn btn-outline-primary btn-sm me-2'
                                >
                                    <i className='fa fa-pencil'></i>
                                </Link>
                                <MDBBtn 
                                    className='btn btn-outline-danger btn-sm'
                                    onClick={() => deleteUserHandler(user._id)}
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

export default ListUsers;
