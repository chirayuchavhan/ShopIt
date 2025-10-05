import React, { useEffect, useState } from 'react';
import Loader from '../layout/Loader';
import { toast } from 'react-hot-toast';
import { MDBTable, MDBTableHead, MDBTableBody, MDBBtn } from 'mdb-react-ui-kit';
import AdminLayout from '../layout/AdminLayout';
import MetaData from '../layout/MetaData';
import { useDeleteReviewMutation, useLazyGetProductReviewsQuery } from '../../redux/api/productsApi';

const ProductReviews = () => {
    const [productId, setProductId] = useState("");
    const [getProductReviews, { data, isLoading, error }] = useLazyGetProductReviewsQuery();
    const [deleteReview, { 
        error: deleteError, 
        isLoading: isDeleteLoading, 
        isSuccess 
    }] = useDeleteReviewMutation();
    
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message);
        }
        if (deleteError) {
            toast.error(deleteError?.data?.message);
        }
        if (isSuccess) {
            toast.success("Review Deleted");
            // Refetch reviews after deletion
            if (productId) {
                getProductReviews(productId);
            }
        }
    }, [error, deleteError, isSuccess, productId, getProductReviews]);

    const submitHandler = (e) => {
        e.preventDefault();
        if (!productId.trim()) {
            toast.error('Please enter a product ID');
            return;
        }
        getProductReviews(productId);
    };

    const deleteReviewHandler = async (reviewId) => {
        if (window.confirm('Are you sure you want to delete this review?')) {
            try {
                await deleteReview({ productId, id: reviewId }).unwrap();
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

    const sortedReviews = React.useMemo(() => {
        if (!data?.reviews || !sortConfig.key) return data?.reviews || [];
        
        return [...data.reviews].sort((a, b) => {
            const aValue = sortConfig.key === 'rating' ? a.rating :
                          sortConfig.key === 'comment' ? a.comment :
                          sortConfig.key === 'user' ? a.user?.name : a._id;
            const bValue = sortConfig.key === 'rating' ? b.rating :
                          sortConfig.key === 'comment' ? b.comment :
                          sortConfig.key === 'user' ? b.user?.name : b._id;

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data?.reviews, sortConfig]);

    const getSortIcon = (columnKey) => {
        if (sortConfig.key === columnKey) {
            return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
        }
        return '';
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <i
                    key={i}
                    className={`fa fa-star ${i <= rating ? 'text-warning' : 'text-muted'}`}
                    style={{ fontSize: '14px' }}
                ></i>
            );
        }
        return stars;
    };

    if (isLoading && !data) return <Loader />;

    return (
        <AdminLayout>
            <MetaData title={"Product Reviews"} />
            <div className="row justify-content-center my-5">
                <div className="col-md-6">
                    <form onSubmit={submitHandler}>
                        <div className="mb-3">
                            <label htmlFor="productId_field" className="form-label">
                                Enter Product ID
                            </label>
                            <input
                                type="text"
                                id="productId_field"
                                className="form-control"
                                value={productId}
                                onChange={(e) => setProductId(e.target.value)}
                                placeholder="Enter product ID to search reviews"
                                required
                            />
                        </div>
                        <button
                            id="search_button"
                            type="submit"
                            className="btn btn-primary w-100 py-2"
                            disabled={isLoading}
                        >
                            {isLoading ? 'SEARCHING...' : 'SEARCH'}
                        </button>
                    </form>
                </div>
            </div>

            {data?.reviews && data.reviews.length > 0 ? (
                <>
                    <h4 className="my-4">{data.reviews.length} Reviews Found</h4>
                    <MDBTable striped bordered hover className='px-3'>
                        <MDBTableHead>
                            <tr>
                                <th 
                                    scope='col' 
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSort('_id')}
                                >
                                    Review ID{getSortIcon('_id')}
                                </th>
                                <th 
                                    scope='col'
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSort('rating')}
                                >
                                    Rating{getSortIcon('rating')}
                                </th>
                                <th 
                                    scope='col'
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSort('comment')}
                                >
                                    Comment{getSortIcon('comment')}
                                </th>
                                <th 
                                    scope='col'
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSort('user')}
                                >
                                    User{getSortIcon('user')}
                                </th>
                                <th scope='col'>Actions</th>
                            </tr>
                        </MDBTableHead>
                        <MDBTableBody>
                            {sortedReviews?.map((review) => (
                                <tr key={review._id}>
                                    <td>{review._id}</td>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            {renderStars(review.rating)}
                                            <span className="ms-2">{review.rating}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ maxWidth: '300px', wordWrap: 'break-word' }}>
                                            {review.comment}
                                        </div>
                                    </td>
                                    <td>{review.user?.name || 'Unknown User'}</td>
                                    <td>
                                        <MDBBtn 
                                            className='btn btn-outline-danger btn-sm'
                                            onClick={() => deleteReviewHandler(review._id)}
                                            disabled={isDeleteLoading}
                                            title="Delete Review"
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
                </>
            ) : data?.reviews && data.reviews.length === 0 ? (
                <div className="alert alert-info text-center my-4">
                    <h5>No reviews found for this product</h5>
                    <p>Try searching with a different product ID</p>
                </div>
            ) : null}
        </AdminLayout>
    );
};

export default ProductReviews;
