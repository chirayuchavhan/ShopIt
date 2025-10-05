import React from 'react';
import { Link } from 'react-router-dom';

const CheckoutSteps = ({ shipping, confirmOrder, payment }) => {
    return (
        <div className="checkout-progress d-flex justify-content-center mt-5">
            <div className="d-flex align-items-center">
                {/* Shipping Step */}
                <div className="checkout-step">
                    {shipping ? (
                        <Link to="/shipping" className="text-decoration-none">
                            <div className="triangle2-active"></div>
                            <div className="step active-step">Shipping</div>
                            <div className="triangle-active"></div>
                        </Link>
                    ) : (
                        <Link to="#!" className="text-decoration-none" disabled>
                            <div className="triangle2-incomplete"></div>
                            <div className="step incomplete">Shipping</div>
                            <div className="triangle-incomplete"></div>
                        </Link>
                    )}
                </div>

                {/* Confirm Order Step */}
                <div className="checkout-step">
                    {confirmOrder ? (
                        <Link to="/confirm_order" className="text-decoration-none">
                            <div className="triangle2-active"></div>
                            <div className="step active-step">Confirm Order</div>
                            <div className="triangle-active"></div>
                        </Link>
                    ) : (
                        <Link to="#!" className="text-decoration-none" disabled>
                            <div className="triangle2-incomplete"></div>
                            <div className="step incomplete">Confirm Order</div>
                            <div className="triangle-incomplete"></div>
                        </Link>
                    )}
                </div>

                {/* Payment Step */}
                <div className="checkout-step">
                    {payment ? (
                        <Link to="/payment_method" className="text-decoration-none">
                            <div className="triangle2-active"></div>
                            <div className="step active-step">Payment</div>
                            <div className="triangle-active"></div>
                        </Link>
                    ) : (
                        <Link to="#!" className="text-decoration-none" disabled>
                            <div className="triangle2-incomplete"></div>
                            <div className="step incomplete">Payment</div>
                            <div className="triangle-incomplete"></div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CheckoutSteps;
