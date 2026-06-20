import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="notfound-container">
            <div className="notfound-card">
                <h1 className="notfound-code">404</h1>
                <h2 className="notfound-title">Page not found</h2>

                <Link to="/" aria-label="Back to dashboard">
                    Back to dashboard
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
