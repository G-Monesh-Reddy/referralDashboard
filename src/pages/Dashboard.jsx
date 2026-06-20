import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
    FiDollarSign,
    FiPercent,
    FiUsers,
    FiGift,
    FiTrendingUp,
    FiSearch,
    FiChevronLeft,
    FiChevronRight,
} from "react-icons/fi";
import { FaUniversity, FaCoins } from "react-icons/fa";

const Dashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [metrics, setMetrics] = useState([]);
    const [serviceSummary, setServiceSummary] = useState(null);
    const [referralShare, setReferralShare] = useState({ link: "", code: "" });
    const [referrals, setReferrals] = useState([]);

    // Search & Sort filters
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("desc");

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fetchData = async (searchVal = searchQuery, sortVal = sortBy) => {
        setLoading(true);
        setError(null);
        const token = Cookies.get("jwt_token");

        try {
            const url = new URL(
                "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals",
            );
            if (searchVal.trim() !== "") {
                url.searchParams.append("search", searchVal);
            }
            url.searchParams.append("sort", sortVal);

            const response = await fetch(url.toString(), {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                let errMessage = `Error ${response.status}: Failed to retrieve data`;
                try {
                    const errData = await response.json();
                    if (errData.message)
                        errMessage = `${errMessage} - ${errData.message}`;
                } catch (_) {}
                throw new Error(errMessage);
            }

            const json = await response.json();
            if (json.success && json.data) {
                const { metrics, serviceSummary, referral, referrals } =
                    json.data;
                if (metrics) setMetrics(metrics);
                if (serviceSummary) setServiceSummary(serviceSummary);
                if (referral) setReferralShare(referral);
                if (referrals) setReferrals(referrals);
                setCurrentPage(1); // Reset to page 1 on new query
            } else {
                throw new Error(json.message || "Retrieval was unsuccessful.");
            }
        } catch (err) {
            setError(err.message || "An error occurred while loading data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchData(searchQuery, sortBy);
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    const handleSortChange = (e) => {
        const newSort = e.target.value;
        setSortBy(newSort);
        fetchData(searchQuery, newSort);
    };

    const getMetricIcon = (id) => {
        switch (id) {
            case "balance":
                return <FiDollarSign />;
            case "discountPct":
                return <FiPercent />;
            case "totalRef":
                return <FiUsers />;
            case "discountAmt":
                return <FiGift />;
            case "commissionAmt":
                return <FaCoins />;
            case "totalEarn":
                return <FiTrendingUp />;
            case "commissionDisc":
                return <FiPercent />;
            case "bankTransfer":
                return <FaUniversity />;
            default:
                return <FiDollarSign />;
        }
    };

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

    const totalEntries = referrals.length;
    const totalPages = Math.ceil(totalEntries / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalEntries);
    const displayedReferrals = referrals.slice(startIndex, endIndex);

    return (
        <div className="dashboard-wrapper">
            <Navbar />

            <main className="dashboard-container">
                <section className="dashboard-header-section">
                    <h1 className="dashboard-main-heading">
                        Referral Dashboard
                    </h1>
                    <p className="dashboard-subtitle">
                        Track your referrals, earnings, and partner activity in
                        one place.
                    </p>
                </section>

                {error && (
                    <div className="dashboard-error-alert" role="alert">
                        <span className="error-icon">⚠</span>
                        <span className="error-text">{error}</span>
                    </div>
                )}

                {metrics && metrics.length > 0 && (
                    <section
                        className="dashboard-section"
                        role="region"
                        aria-label="Overview metrics"
                    >
                        <h2 className="section-title">Overview</h2>
                        <div className="metrics-grid">
                            {metrics.map((metric) => (
                                <div key={metric.id} className="metric-card">
                                    <div className="metric-icon-wrapper">
                                        {getMetricIcon(metric.id)}
                                    </div>
                                    <div className="metric-content">
                                        <p className="metric-value">
                                            {metric.value}
                                        </p>
                                        <p className="metric-label">
                                            {metric.label}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Service Summary Section */}
                {serviceSummary && (
                    <section
                        className="dashboard-section"
                        aria-label="Service summary"
                    >
                        <h2 className="section-title">Service summary</h2>
                        <div className="service-summary-card">
                            <div className="summary-col">
                                <span className="summary-label">Service</span>
                                <span className="summary-value highlight-blue">
                                    {serviceSummary.service}
                                </span>
                            </div>
                            <div className="summary-col">
                                <span className="summary-label">
                                    Your Referrals
                                </span>
                                <span className="summary-value">
                                    {serviceSummary.yourReferrals}
                                </span>
                            </div>
                            <div className="summary-col">
                                <span className="summary-label">
                                    Active Referrals
                                </span>
                                <span className="summary-value">
                                    {serviceSummary.activeReferrals}
                                </span>
                            </div>
                            <div className="summary-col">
                                <span className="summary-label">
                                    Total Ref. Earnings
                                </span>
                                <span className="summary-value">
                                    {serviceSummary.totalRefEarnings}
                                </span>
                            </div>
                        </div>
                    </section>
                )}

                <section
                    className="dashboard-section"
                    aria-label="Share referral"
                >
                    <div className="share-referral-card">
                        <h2 className="share-panel-title">
                            Refer friends and earn more
                        </h2>
                        <div className="share-fields-row">
                            <div className="share-field-group">
                                <label className="share-field-label">
                                    Your Referral Link
                                </label>
                                <div className="copy-input-container">
                                    <input
                                        type="text"
                                        readOnly
                                        value={referralShare.link}
                                        className="copy-input-field"
                                    />
                                    <button className="btn-copy">Copy</button>
                                </div>
                            </div>

                            <div className="share-field-group">
                                <label className="share-field-label">
                                    Your Referral Code
                                </label>
                                <div className="copy-input-container">
                                    <input
                                        type="text"
                                        readOnly
                                        value={referralShare.code}
                                        className="copy-input-field"
                                    />
                                    <button className="btn-copy">Copy</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="dashboard-section">
                    <h2 className="section-title">All referrals</h2>

                    <div className="table-filter-bar">
                        <div className="search-wrapper">
                            <FiSearch className="search-icon-inside" />
                            <input
                                type="text"
                                placeholder="Name or service…"
                                aria-label="Search referrals"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="sort-wrapper">
                            <label className="sort-label">
                                Sort by date
                                <select
                                    value={sortBy}
                                    onChange={handleSortChange}
                                    className="sort-select"
                                >
                                    <option value="desc">Newest first</option>
                                    <option value="asc">Oldest first</option>
                                </select>
                            </label>
                        </div>
                    </div>

                    <div className="table-container">
                        {loading ? (
                            <div className="table-loading-spinner">
                                Loading referrals...
                            </div>
                        ) : (
                            <table className="referrals-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Service</th>
                                        <th>Date</th>
                                        <th>Profit</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayedReferrals.length > 0 ? (
                                        displayedReferrals.map((item) => (
                                            <tr
                                                key={item.id}
                                                onClick={() =>
                                                    navigate(
                                                        `/referral/${item.id}`,
                                                    )
                                                }
                                                className="clickable-row"
                                                tabIndex={0}
                                                onKeyDown={(e) => {
                                                    if (
                                                        e.key === "Enter" ||
                                                        e.key === " "
                                                    ) {
                                                        navigate(
                                                            `/referral/${item.id}`,
                                                        );
                                                    }
                                                }}
                                            >
                                                <td>{item.name}</td>
                                                <td>{item.serviceName}</td>
                                                <td>{formatDate(item.date)}</td>
                                                <td className="profit-column">
                                                    {formatProfit(item.profit)}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="empty-table-cell"
                                            >
                                                No matching entries
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>

                    {/* Pagination Footer */}
                    {!loading && totalEntries > 0 && (
                        <div className="table-pagination-footer">
                            <div className="pagination-summary">
                                Showing {startIndex + 1}–{endIndex} of{" "}
                                {totalEntries} entries
                            </div>
                            <div className="pagination-buttons">
                                <button
                                    className="btn-pagination-nav"
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((prev) =>
                                            Math.max(prev - 1, 1),
                                        )
                                    }
                                >
                                    <FiChevronLeft />
                                    <span>Previous</span>
                                </button>

                                {totalPages > 1 &&
                                    Array.from(
                                        { length: totalPages },
                                        (_, i) => i + 1,
                                    ).map((pageNumber) => (
                                        <button
                                            key={pageNumber}
                                            onClick={() =>
                                                setCurrentPage(pageNumber)
                                            }
                                            className={`btn-pagination-page ${currentPage === pageNumber ? "active" : ""}`}
                                        >
                                            {pageNumber}
                                        </button>
                                    ))}

                                <button
                                    className="btn-pagination-nav"
                                    disabled={
                                        currentPage === totalPages ||
                                        totalPages === 0
                                    }
                                    onClick={() =>
                                        setCurrentPage((prev) =>
                                            Math.min(prev + 1, totalPages),
                                        )
                                    }
                                >
                                    <span>Next</span>
                                    <FiChevronRight />
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
