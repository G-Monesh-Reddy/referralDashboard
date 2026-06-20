import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Cookies from "js-cookie";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ReferralDetail = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [referral, setReferral] = useState(null);

    useEffect(() => {
        const fetchReferralDetails = async () => {
            setLoading(true);
            setError(null);
            const token = Cookies.get("jwt_token");

            try {
                const response = await fetch(
                    `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    },
                );

                if (!response.ok) {
                    throw new Error(
                        `Referral not found (Status: ${response.status})`,
                    );
                }

                const json = await response.json();

                if (json.success && json.data) {
                    let foundReferral = null;

                    if (json.data.id && String(json.data.id) === String(id)) {
                        foundReferral = json.data;
                    } else if (
                        json.data.referral &&
                        String(json.data.referral.id) === String(id)
                    ) {
                        foundReferral = json.data.referral;
                    } else if (
                        json.data.referrals &&
                        Array.isArray(json.data.referrals)
                    ) {
                        foundReferral = json.data.referrals.find(
                            (r) => String(r.id) === String(id),
                        );
                    } else if (typeof json.data === "object") {
                        foundReferral = json.data;
                    }

                    if (foundReferral) {
                        setReferral(foundReferral);
                    } else {
                        setError("Referral not found");
                    }
                } else {
                    setError(json.message || "Referral not found");
                }
            } catch (err) {
                setError(err.message || "Referral not found");
            } finally {
                setLoading(false);
            }
        };

        fetchReferralDetails();
    }, [id]);

    // Format helpers
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        return dateStr.replace(/-/g, "/");
    };

    const formatProfit = (val) => {
        if (val === undefined || val === null) return "";
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
            minimumFractionDigits: 0,
        }).format(val);
    };

    return (
        <div className="detail-page-wrapper">
            <Navbar />

            <main className="detail-page-container">
                <div className="back-link-container">
                    <Link
                        to="/"
                        className="back-link"
                        aria-label="Back to dashboard"
                    >
                        ← Back to dashboard
                    </Link>
                </div>

                {loading ? (
                    <div className="detail-loading">
                        Loading referral details...
                    </div>
                ) : error ? (
                    <div className="detail-error-container">
                        <h1 className="not-found-heading">
                            Referral not found
                        </h1>
                        <p className="not-found-desc">
                            We couldn't retrieve the referral details for this
                            ID.
                        </p>
                    </div>
                ) : (
                    <div className="detail-content">
                        <h1 className="detail-main-heading">
                            Referral Details
                        </h1>
                        <p>Full information for this referral partner</p>
                        <div className="detail-card">
                            {/* Card Header */}
                            <div className="detail-card-header">
                                <h2 className="partner-name-heading">
                                    {referral.name}
                                </h2>
                                {referral.serviceName && (
                                    <span className="service-badge">
                                        {referral.serviceName}
                                    </span>
                                )}
                            </div>

                            <div className="detail-card-body">
                                <dl className="definition-list">
                                    <div className="definition-row">
                                        <dt className="definition-key">
                                            REFERRAL ID
                                        </dt>
                                        <dd className="definition-value">
                                            {referral.id}
                                        </dd>
                                    </div>
                                    <div className="definition-row">
                                        <dt className="definition-key">NAME</dt>
                                        <dd className="definition-value">
                                            {referral.name}
                                        </dd>
                                    </div>
                                    <div className="definition-row">
                                        <dt className="definition-key">
                                            SERVICE NAME
                                        </dt>
                                        <dd className="definition-value">
                                            {referral.serviceName}
                                        </dd>
                                    </div>
                                    <div className="definition-row">
                                        <dt className="definition-key">DATE</dt>
                                        <dd className="definition-value">
                                            {formatDate(referral.date)}
                                        </dd>
                                    </div>
                                    <div className="definition-row">
                                        <dt className="definition-key">
                                            PROFIT
                                        </dt>
                                        <dd className="definition-value highlight-blue">
                                            {formatProfit(referral.profit)}
                                        </dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default ReferralDetail;
