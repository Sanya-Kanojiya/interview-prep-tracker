import { useEffect, useState } from "react";
import api from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Problems() {
    const [problems, setProblems] = useState([]);
    const [form, setForm] = useState({
        title: "",
        platform: "LeetCode",
        topic: "",
        difficulty: "Easy",
    });
    
    const [search, setSearch] = useState("");

    const [filter, setFilter] = useState({
        topic: "All",
        difficulty: "All",
        platform: "All",
    });


    useEffect(() => {
        fetchProblems();
    }, []);

    const fetchProblems = async () => {
        try {
            const res = await api.get("/problems");
            setProblems(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addProblem = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/problems", form);
            setProblems([res.data, ...problems]);

            setForm({
                title: "",
                platform: "LeetCode",
                topic: "",
                difficulty: "Easy",
            });
        } catch (err) {
            console.log(err);
        }
    };

    const deleteProblem = async (id) => {
        try {
            await api.delete(`/problems/${id}`);
            setProblems(problems.filter((p) => p._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    const toggleStatus = async (problem) => {
        try {
            const updated = await api.put(
                `/problems/${problem._id}`,
                {
                    status:
                        problem.status === "Solved"
                            ? "Unsolved"
                            : "Solved",
                }
            );

            setProblems(
                problems.map((p) =>
                    p._id === problem._id ? updated.data : p
                )
            );
        } catch (err) {
            console.log(err);
        }
    };


    const filteredProblems = problems.filter((p) => {
        const matchSearch =
            p.title.toLowerCase().includes(search.toLowerCase());

        const matchTopic =
            filter.topic === "All" || p.topic === filter.topic;

        const matchDifficulty =
            filter.difficulty === "All" ||
            p.difficulty === filter.difficulty;

        const matchPlatform =
            filter.platform === "All" ||
            p.platform === filter.platform;

        return matchSearch && matchTopic && matchDifficulty && matchPlatform;
    });

    
    const total = problems.length;

    const solved = problems.filter(
        (p) => p.status === "Solved"
    ).length;

    const unsolved = total - solved;

    const progress = total === 0 ? 0 : (solved / total) * 100;


    return (
        <div className="app-shell">
            <Sidebar />

            <div className="page-wrap">
                <Navbar />

                <div className="page-body">
                    <p className="page-kicker">Problem set</p>
                    <h1 className="page-title mb-8">
                        DSA Tracker
                    </h1>

                    <input
                        type="text"
                        placeholder="Search problem..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="field mb-6"
                    />

                    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">

                        <div className="card p-5">
                            <h2 className="stat-label">Total</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{total}</p>
                        </div>

                        <div className="card p-5">
                            <h2 className="stat-label text-[#1f7a4d]">Solved</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{solved}</p>
                        </div>

                        <div className="card p-5">
                            <h2 className="stat-label text-[#b42318]">Unsolved</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">{unsolved}</p>
                        </div>

                        <div className="card p-5">
                            <h2 className="stat-label">Progress</h2>
                            <p className="mt-2 font-display text-2xl font-medium text-navy">
                                {progress.toFixed(0)}%
                            </p>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>

                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={addProblem}
                        className="card mb-6 grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
                    >
                        <input
                            name="title"
                            placeholder="Problem Title"
                            value={form.title}
                            onChange={handleChange}
                            className="field"
                        />

                        <input
                            name="topic"
                            placeholder="Topic (Array, DP...)"
                            value={form.topic}
                            onChange={handleChange}
                            className="field"
                        />

                        <select
                            name="platform"
                            value={form.platform}
                            onChange={handleChange}
                            className="field"
                        >
                            <option>LeetCode</option>
                            <option>GFG</option>
                            <option>CodeStudio</option>
                            <option>Other</option>
                        </select>

                        <select
                            name="difficulty"
                            value={form.difficulty}
                            onChange={handleChange}
                            className="field"
                        >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>

                        <button
                            type="submit"
                            className="btn-primary md:col-span-2"
                        >
                            Add Problem
                        </button>
                    </form>


                    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

                        <select
                            onChange={(e) =>
                                setFilter({ ...filter, topic: e.target.value })
                            }
                            className="field"
                        >
                            <option>All</option>
                            <option>Arrays</option>
                            <option>DP</option>
                            <option>Graph</option>
                            <option>Tree</option>
                        </select>

                        <select
                            onChange={(e) =>
                                setFilter({ ...filter, difficulty: e.target.value })
                            }
                            className="field"
                        >
                            <option>All</option>
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>

                        <select
                            onChange={(e) =>
                                setFilter({ ...filter, platform: e.target.value })
                            }
                            className="field"
                        >
                            <option>All</option>
                            <option>LeetCode</option>
                            <option>GFG</option>
                            <option>CodeStudio</option>
                        </select>

                    </div>

                    {/* LIST */}
                    <div className="grid gap-4 md:grid-cols-2">
                        {filteredProblems.map((p) => (
                            <div
                                key={p._id}
                                className="card card-hover p-5"
                            >
                                <h2 className="text-xl font-semibold tracking-tight text-navy">
                                    {p.title}
                                </h2>

                                <p className="mt-1 text-sm text-muted">
                                    {p.topic} | {p.platform}
                                </p>

                                <p className="mt-2 text-sm text-navy">
                                    Difficulty: {p.difficulty}
                                </p>

                                <p
                                    className={`mt-3 text-sm font-semibold ${p.status === "Solved"
                                        ? "text-[#1f7a4d]"
                                        : "text-[#b42318]"
                                        }`}
                                >
                                    {p.status}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <button
                                        onClick={() => toggleStatus(p)}
                                        className="btn-primary px-4 py-2"
                                    >
                                        Toggle
                                    </button>

                                    <button
                                        onClick={() => deleteProblem(p._id)}
                                        className="btn-danger"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* EMPTY STATE */}
                    {filteredProblems.length === 0 && (
                        <div className="empty-state mt-4">
                            <p className="text-sm text-muted">
                                No problems added yet
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Problems;
