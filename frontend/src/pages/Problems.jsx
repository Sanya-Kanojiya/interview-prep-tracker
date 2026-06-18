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
        <div className="flex bg-gray-100 min-h-screen">
            <Sidebar />

            <div className="flex-1">
                <Navbar />

                <div className="p-6">
                    <h1 className="text-3xl font-bold mb-6">
                        DSA Tracker
                    </h1>

                    <input
                        type="text"
                        placeholder="Search problem..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full mb-4 p-2 border rounded"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

                        <div className="bg-white p-4 rounded shadow">
                            <h2 className="text-gray-500">Total</h2>
                            <p className="text-2xl font-bold">{total}</p>
                        </div>

                        <div className="bg-white p-4 rounded shadow">
                            <h2 className="text-green-600">Solved</h2>
                            <p className="text-2xl font-bold">{solved}</p>
                        </div>

                        <div className="bg-white p-4 rounded shadow">
                            <h2 className="text-red-500">Unsolved</h2>
                            <p className="text-2xl font-bold">{unsolved}</p>
                        </div>

                        <div className="bg-white p-4 rounded shadow">
                            <h2 className="text-blue-500">Progress</h2>
                            <p className="text-2xl font-bold">
                                {progress.toFixed(0)}%
                            </p>

                            <div className="w-full bg-gray-200 h-2 mt-2 rounded">
                                <div
                                    className="bg-blue-500 h-2 rounded"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>

                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={addProblem}
                        className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-2 gap-4"
                    >
                        <input
                            name="title"
                            placeholder="Problem Title"
                            value={form.title}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />

                        <input
                            name="topic"
                            placeholder="Topic (Array, DP...)"
                            value={form.topic}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />

                        <select
                            name="platform"
                            value={form.platform}
                            onChange={handleChange}
                            className="border p-2 rounded"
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
                            className="border p-2 rounded"
                        >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>

                        <button
                            type="submit"
                            className="col-span-2 bg-black text-white py-2 rounded"
                        >
                            Add Problem
                        </button>
                    </form>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

                        <select
                            onChange={(e) =>
                                setFilter({ ...filter, topic: e.target.value })
                            }
                            className="p-2 border rounded"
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
                            className="p-2 border rounded"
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
                            className="p-2 border rounded"
                        >
                            <option>All</option>
                            <option>LeetCode</option>
                            <option>GFG</option>
                            <option>CodeStudio</option>
                        </select>

                    </div>

                    {/* LIST */}
                    <div className="grid md:grid-cols-2 gap-4">
                        {filteredProblems.map((p) => (
                            <div
                                key={p._id}
                                className="bg-white p-4 rounded-xl shadow"
                            >
                                <h2 className="text-xl font-semibold">
                                    {p.title}
                                </h2>

                                <p className="text-gray-600">
                                    {p.topic} | {p.platform}
                                </p>

                                <p className="mt-1">
                                    Difficulty: {p.difficulty}
                                </p>

                                <p
                                    className={`mt-2 font-semibold ${p.status === "Solved"
                                        ? "text-green-600"
                                        : "text-red-500"
                                        }`}
                                >
                                    {p.status}
                                </p>

                                <div className="flex gap-2 mt-4">
                                    <button
                                        onClick={() => toggleStatus(p)}
                                        className="bg-blue-500 text-white px-3 py-1 rounded"
                                    >
                                        Toggle
                                    </button>

                                    <button
                                        onClick={() => deleteProblem(p._id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* EMPTY STATE */}
                    {filteredProblems.length === 0 && (
                        <p className="text-center mt-10 text-gray-500">
                            No problems added yet 🚀
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Problems;