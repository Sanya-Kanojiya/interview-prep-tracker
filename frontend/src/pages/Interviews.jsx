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
        <div className="flex min-h-screen bg-gray-100">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-6">

                    {/* ========================= */}
                    {/* 📌 TITLE */}
                    {/* ========================= */}
                    <h1 className="text-3xl font-bold mb-6">
                        Interview Scheduler 📅
                    </h1>

                    {/* ========================= */}
                    {/* 📌 ANALYTICS DASHBOARD (FIXED LAYOUT) */}
                    {/* ========================= */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

                        <div className="bg-white p-5 rounded-xl shadow border hover:shadow-lg transition">
                            <h2 className="text-gray-500">Total</h2>
                            <p className="text-2xl font-bold">{total}</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow border hover:shadow-lg transition">
                            <h2 className="text-blue-500">Upcoming</h2>
                            <p className="text-2xl font-bold">{upcoming}</p>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow border hover:shadow-lg transition">
                            <h2 className="text-green-600">Done</h2>
                            <p className="text-2xl font-bold">{done}</p>
                        </div>

                        {/* ✅ FIXED: Rejected moved inside grid */}
                        <div className="bg-white p-5 rounded-xl shadow border hover:shadow-lg transition">
                            <h2 className="text-red-500">Rejected</h2>
                            <p className="text-2xl font-bold">{rejected}</p>
                        </div>

                    </div>

                    {/* ========================= */}
                    {/* 📌 SUCCESS RATE BAR */}
                    {/* ========================= */}
                    <div className="bg-white p-5 rounded-xl shadow border mb-6">
                        <h2 className="text-red-500 font-semibold">
                            Success Rate
                        </h2>

                        <p className="text-2xl font-bold">
                            {successRate.toFixed(0)}%
                        </p>

                        <div className="w-full bg-gray-200 h-2 mt-2 rounded">
                            <div
                                className="bg-green-500 h-2 rounded"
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
                                    className="bg-blue-50 border border-blue-200 p-3 rounded mb-2"
                                >
                                    <p className="font-semibold">
                                        {i.company}
                                    </p>
                                    <p className="text-sm text-gray-600">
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
                        className="bg-white p-4 rounded-xl shadow mb-6 grid md:grid-cols-2 gap-4"
                    >
                        <input
                            name="company"
                            placeholder="Company Name"
                            value={form.company}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />

                        <input
                            name="date"
                            type="datetime-local"
                            value={form.date}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />

                        <select
                            name="round"
                            value={form.round}
                            onChange={handleChange}
                            className="border p-2 rounded"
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
                            className="border p-2 rounded"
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
                            className="border p-2 rounded md:col-span-2"
                        />

                        <button
                            type="submit"
                            className="bg-black text-white py-2 rounded md:col-span-2"
                        >
                            Add Interview
                        </button>
                    </form>

                    {/* ========================= */}
                    {/* 📌 LIST (SORTED FIX APPLIED) */}
                    {/* ========================= */}
                    <div className="grid md:grid-cols-2 gap-4">

                        {sortedInterviews.map((i) => (
                            <div
                                key={i._id}
                                className="bg-white p-5 rounded-xl shadow border hover:shadow-lg transition"
                            >
                                <h2 className="text-xl font-bold">
                                    {i.company}
                                </h2>

                                <p className="text-gray-600">
                                    Role: {i.role}
                                </p>

                                <p>
                                    Round:{" "}
                                    <span className="font-semibold">
                                        {i.round}
                                    </span>
                                </p>

                                <p className="text-sm text-gray-500">
                                    {new Date(i.date).toLocaleString()}
                                </p>

                                {/* STATUS */}
                                <p
                                    className={`mt-2 font-semibold px-3 py-1 inline-block rounded ${
                                        i.status === "Upcoming"
                                            ? "bg-blue-100 text-blue-700"
                                            : i.status === "Done"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    {i.status}
                                </p>

                                {/* NOTES */}
                                {i.notes && (
                                    <p className="text-gray-600 mt-2">
                                        {i.notes}
                                    </p>
                                )}

                                {/* ACTIONS */}
                                <div className="flex gap-2 mt-4 flex-wrap">

                                    <button
                                        onClick={() => updateStatus(i, "Done")}
                                        className="bg-green-600 text-white px-3 py-1 rounded"
                                    >
                                        Done
                                    </button>

                                    <button
                                        onClick={() => updateStatus(i, "Rejected")}
                                        className="bg-yellow-600 text-white px-3 py-1 rounded"
                                    >
                                        Reject
                                    </button>

                                    <button
                                        onClick={() => updateStatus(i, "Upcoming")}
                                        className="bg-blue-600 text-white px-3 py-1 rounded"
                                    >
                                        Reset
                                    </button>

                                    <button
                                        onClick={() => deleteInterview(i._id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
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
                        <p className="text-center mt-10 text-gray-500">
                            No interviews scheduled 📅
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Interviews;