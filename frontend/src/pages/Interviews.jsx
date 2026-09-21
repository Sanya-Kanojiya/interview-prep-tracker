import { useEffect, useState } from "react";
import api from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Interviews() {

    // =========================
    // 📌 STATE
    // =========================
    const [interviews, setInterviews] = useState([]);

    const [form, setForm] = useState({
        company: "",
        role: "SDE",
        round: "Technical",
        date: "",
        notes: "",
    });

    // =========================
    // 📌 ANALYTICS (FIXED)
    // =========================
    const total = interviews.length;

    const done = interviews.filter(
        (i) => i.status === "Done"
    ).length;

    const rejected = interviews.filter(
        (i) => i.status === "Rejected"
    ).length;

    const upcoming = interviews.filter(
        (i) => i.status === "Upcoming"
    ).length;

    const successRate =
        total === 0 ? 0 : (done / total) * 100;

    // =========================
    // 📌 FETCH DATA
    // =========================
    useEffect(() => {
        fetchInterviews();
    }, []);

    const fetchInterviews = async () => {
        try {
            const res = await api.get("/interviews");
            setInterviews(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    // =========================
    // 📌 FORM HANDLER
    // =========================
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addInterview = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/interviews", form);
            setInterviews([res.data, ...interviews]);

            setForm({
                company: "",
                role: "SDE",
                round: "Technical",
                date: "",
                notes: "",
            });
        } catch (err) {
            console.log(err);
        }
    };

    // =========================
    // 📌 DELETE
    // =========================
    const deleteInterview = async (id) => {
        try {
            await api.delete(`/interviews/${id}`);
            setInterviews(interviews.filter((i) => i._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    // =========================
    // 📌 UPDATE STATUS
    // =========================
    const updateStatus = async (interview, newStatus) => {
        try {
            const res = await api.put(`/interviews/${interview._id}`, {
                status: newStatus,
            });

            setInterviews(
                interviews.map((i) =>
                    i._id === interview._id ? res.data : i
                )
            );
        } catch (err) {
            console.log(err);
        }
    };

    // =========================
    // 📌 SORTING FIX (IMPORTANT)
    // =========================
    const sortedInterviews = [...interviews].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );

    return (
        <div className="app-shell">

            <Sidebar />

            <div className="page-wrap">

                <Navbar />

                <div className="page-body">

                    {/* ========================= */}
                    {/* 📌 TITLE */}
                    {/* ========================= */}
                    <p className="page-kicker">Conversation calendar</p>
                    <h1 className="page-title mb-8">
                        Interview Scheduler
                    </h1>

                    {/* ========================= */}
                    {/* 📌 ANALYTICS DASHBOARD (FIXED LAYOUT) */}
                    {/* ========================= */}
                    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">

                        <div className="card card-hover p-5">
                            <h2 className="stat-label">Total</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{total}</p>
                        </div>

                        <div className="card card-hover p-5">
                            <h2 className="stat-label">Upcoming</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{upcoming}</p>
                        </div>

                        <div className="card card-hover p-5">
                            <h2 className="stat-label text-[#1f7a4d]">Done</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{done}</p>
                        </div>

                        {/* ✅ FIXED: Rejected moved inside grid */}
                        <div className="card card-hover p-5">
                            <h2 className="stat-label text-[#b42318]">Rejected</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{rejected}</p>
                        </div>

                    </div>

                    {/* ========================= */}
                    {/* 📌 SUCCESS RATE BAR */}
                    {/* ========================= */}
                    <div className="card mb-6 p-5">
                        <h2 className="stat-label">
                            Success Rate
                        </h2>

                        <p className="mt-2 font-display text-2xl font-medium text-navy">
                            {successRate.toFixed(0)}%
                        </p>

                        <div className="progress-track">
                            <div
                                className="progress-fill bg-[#1f7a4d]"
                                style={{ width: `${successRate}%` }}
                            />
                        </div>
                    </div>

                    {/* ========================= */}
                    {/* 📌 UPCOMING INTERVIEWS */}
                    {/* ========================= */}
                    <div className="mb-6">
                        {interviews
                            .filter((i) => i.status === "Upcoming")
                            .slice(0, 3)
                            .map((i) => (
                                <div
                                    key={i._id}
                                    className="mb-2 rounded-2xl border border-[#dce6f2] bg-[#eef3f8] p-4"
                                >
                                    <p className="font-semibold text-navy">
                                        {i.company}
                                    </p>
                                    <p className="text-sm text-muted">
                                        {i.round} -{" "}
                                        {new Date(i.date).toLocaleString()}
                                    </p>
                                </div>
                            ))}
                    </div>

                    {/* ========================= */}
                    {/* 📌 FORM */}
                    {/* ========================= */}
                    <form
                        onSubmit={addInterview}
                        className="card mb-6 grid gap-4 p-5 md:grid-cols-2"
                    >
                        <input
                            name="company"
                            placeholder="Company Name"
                            value={form.company}
                            onChange={handleChange}
                            className="field"
                        />

                        <input
                            name="date"
                            type="datetime-local"
                            value={form.date}
                            onChange={handleChange}
                            className="field"
                        />

                        <select
                            name="round"
                            value={form.round}
                            onChange={handleChange}
                            className="field"
                        >
                            <option>Technical</option>
                            <option>HR</option>
                            <option>OA</option>
                            <option>System Design</option>
                        </select>

                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            className="field"
                        >
                            <option>SDE</option>
                            <option>SDE Intern</option>
                            <option>Frontend</option>
                            <option>Backend</option>
                        </select>

                        <textarea
                            name="notes"
                            placeholder="Notes..."
                            value={form.notes}
                            onChange={handleChange}
                            className="field-box md:col-span-2"
                        />

                        <button
                            type="submit"
                            className="btn-primary md:col-span-2"
                        >
                            Add Interview
                        </button>
                    </form>

                    {/* ========================= */}
                    {/* 📌 LIST (SORTED FIX APPLIED) */}
                    {/* ========================= */}
                    <div className="grid gap-4 md:grid-cols-2">

                        {sortedInterviews.map((i) => (
                            <div
                                key={i._id}
                                className="card card-hover p-5"
                            >
                                <h2 className="text-xl font-semibold tracking-tight text-navy">
                                    {i.company}
                                </h2>

                                <p className="mt-1 text-sm text-muted">
                                    Role: {i.role}
                                </p>

                                <p className="text-sm text-navy">
                                    Round:{" "}
                                    <span className="font-semibold">
                                        {i.round}
                                    </span>
                                </p>

                                <p className="text-sm text-muted">
                                    {new Date(i.date).toLocaleString()}
                                </p>

                                {/* STATUS */}
                                <p
                                    className={`badge mt-3 ${
                                        i.status === "Upcoming"
                                            ? "bg-[#e8eef6] text-navy"
                                            : i.status === "Done"
                                            ? "bg-[#e8f5ee] text-[#1f7a4d]"
                                            : "bg-[#f8e8e6] text-[#b42318]"
                                    }`}
                                >
                                    {i.status}
                                </p>

                                {/* NOTES */}
                                {i.notes && (
                                    <p className="mt-3 text-sm leading-6 text-muted">
                                        {i.notes}
                                    </p>
                                )}

                                {/* ACTIONS */}
                                <div className="mt-4 flex flex-wrap gap-2">

                                    <button
                                        onClick={() => updateStatus(i, "Done")}
                                        className="btn-success"
                                    >
                                        Done
                                    </button>

                                    <button
                                        onClick={() => updateStatus(i, "Rejected")}
                                        className="btn-warn"
                                    >
                                        Reject
                                    </button>

                                    <button
                                        onClick={() => updateStatus(i, "Upcoming")}
                                        className="btn-primary px-4 py-2"
                                    >
                                        Reset
                                    </button>

                                    <button
                                        onClick={() => deleteInterview(i._id)}
                                        className="btn-danger"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        ))}

                    </div>

                    {/* ========================= */}
                    {/* 📌 EMPTY STATE */}
                    {/* ========================= */}
                    {interviews.length === 0 && (
                        <div className="empty-state mt-4">
                            <p className="text-sm text-muted">
                                No interviews scheduled
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Interviews;
