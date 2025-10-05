import React from 'react';


const MetaData = ({ title }) => {
    const pageTitle = `${title} - ShopIT`;
    
    return (
        <>
            <title>{pageTitle}</title>
        </>
    );
};

export default MetaData;
