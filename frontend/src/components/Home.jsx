import React, { useEffect } from 'react';
import MetaData from './layout/MetaData';
import {useGetProductsQuery} from "../redux/api/productsApi"
import ProductItem from './product/ProductItem';
import Loader from './layout/Loader';
import toast from "react-hot-toast";
import CustomPagination from './layout/customPagination';
import { useSearchParams } from 'react-router-dom';
import Filters from './layout/filters';


const Home = () => {

    let [searchParams] = useSearchParams();
    const page = searchParams.get("page") || 1;
    const keyword = searchParams.get("keyword") || "";
    const min = searchParams.get("min");
    const max = searchParams.get("max");
    const category = searchParams.get("category");
    const rating = searchParams.get("rating");

    const params = {page, keyword};

    min !== null && (params.min = min);
    max !== null && (params.max = max);
    category !== null && (params.category = category);
    rating !== null && (params.rating = rating);


    const {data, isLoading, error, isError} = useGetProductsQuery(params);

    useEffect(() =>{
        if(isError){
            toast.error(error?.data?.message);

        }
    },[isError])

    if(isLoading) return <Loader/>

    console.log(data, isLoading)
    return (
      <>
        <MetaData title={"Buy best product Online"} />
        <div className="container-fluid px-3">
            <div className="row justify-content-center">
                {keyword && (
                    <div className='col-6 col-lg-3 col-md-4 mt-3'>
                        <Filters/>
                    </div>
                )}
                <div className={keyword ? "col-6 col-lg-9":"col-12 col-lg-10 col-xl-8"}>
                    <h1 id="products_heading" className="text-secondary mb-4">
                        {keyword ? `${data?.products?.length} Products found with keyword: ${keyword}`:'Latest Products'}
                        
                    </h1>

                    <section id="products" className="mt-4">
                        <div className="row g-3">
                            {data?.products?.map((product)=>(
                                <ProductItem product={product} />
                            ))}
                            
                            {/* End Product Item 1 */}
                        </div>
                    </section>
                    <CustomPagination
                        resPerPage={data?.resPerPage}
                        filteredProductsCount={data?.filteredProductsCount} />
                </div>
            </div>
        </div>
      </>
    );
}

export default Home;
