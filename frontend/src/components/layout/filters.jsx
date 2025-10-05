import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getPriceQueryParams } from '../../helpers/helpers';
import {PRODUCT_CATEGORIES} from "../../constants/constants";
import { Rating } from 'react-simple-star-rating';

const Filters = () => {
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(0);

    const navigate = useNavigate();
    let [searchParams] = useSearchParams();

    useEffect(() => {
        searchParams.has("min") && setMin(searchParams.get("min"));
        searchParams.has("max") && setMax(searchParams.get("max"));
    },[]);

    // handle category and ratings filter
    const handleClick = (checkbox) => {
    const checkboxes = document.getElementsByName(checkbox.name);

    // Uncheck all other checkboxes with the same name (radio button behavior)
    checkboxes.forEach((item) => {
        if(item !== checkbox) item.checked = false;
    });

    if(checkbox.checked === true) {  // When checkbox is CHECKED
        // Set new filter value if already exists
        if(searchParams.has(checkbox.name)) {
            searchParams.set(checkbox.name, checkbox.value);
        } else {
            // Append new filter
            searchParams.append(checkbox.name, checkbox.value);
        }
        const path = window.location.pathname + "?" + searchParams.toString();
        navigate(path);
    } else {  // When checkbox is UNCHECKED
        // Delete filter from query
        if(searchParams.has(checkbox.name)) {
            searchParams.delete(checkbox.name);
            const path = window.location.pathname + "?" + searchParams.toString();
            navigate(path);
        }
    }
};


    // handle price filter
    const handleButtonClick = (e) =>{
        e.preventDefault();

        searchParams = getPriceQueryParams(searchParams,"min",min);
        searchParams = getPriceQueryParams(searchParams,"max",max);

        const path = window.location.pathname + "?" + searchParams.toString();
        navigate(path);
    };

    const defaultCheckHandler = (checkboxType, checkboxValue) => {
        const value = searchParams.get(checkboxType);
        if (checkboxValue === value) return true;
        return false;
    }

    return (
        <div className="border p-3 filter">
            <h3>Filters</h3>
            <hr />
            <h5 className="filter-heading mb-3">Price</h5>
            <form
                id="filter_form"
                className="px-2"
                onSubmit={handleButtonClick}
            >
                <div className="row g-2">
                    <div className="col-lg-4 col-md-12">
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Min ($)"
                            name="min"
                            value={min}
                            onChange={(e)=> setMin(e.target.value)}
                        />
                    </div>
                    <div className="col-lg-4 col-md-12">
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Max ($)"
                            name="max"
                            value={max}
                            onChange={(e)=> setMax(e.target.value)}
                        />
                    </div>
                    <div className="col-lg-4 col-md-12">
                        <button type="submit" className="btn btn-primary btn-sm w-100">
                            GO
                        </button>
                    </div>
                </div>
            </form>
            <hr />
            <h5 className="mb-3">Category</h5>
            {PRODUCT_CATEGORIES?.map((category)=>(
                <div className="form-check mb-2">
                <input
                    className="form-check-input"
                    type="checkbox"
                    name="category"
                    id="check4"
                    value={category}
                    defaultChecked = {defaultCheckHandler("category",category)}
                    onClick={(e)=>handleClick(e.target)}
                />
                <label className="form-check-label" htmlFor="check4">
                    {category}
                </label>
            </div>
            ))}

            <hr />
            <h5 className="mb-3">Ratings</h5>
            {[5, 4, 3, 2, 1].map((rating)=>(
                <div className="form-check mb-2">
                <input
                    className="form-check-input"
                    type="checkbox"
                    name="ratings"
                    id="check7"
                    value={rating}
                    defaultChecked = {defaultCheckHandler("ratings",rating?.toString())}
                    onClick={(e)=>handleClick(e.target)}
                />
                <label className="form-check-label" htmlFor="check7">
                     <Rating
                        initialValue={rating}
                        fillColor="#ffb829"
                        emptyColor="#e4e5e9"
                        size={22}
                        readonly={true}
                        allowFraction={true}
                    />
                </label>
            </div>
            ))}
            
            
        </div>
    );
}

export default Filters;
