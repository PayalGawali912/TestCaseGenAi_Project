
import { useEffect, useState } from 'react';
import api from '../services/api';

function History() {
    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all project history
    const fetchHistory = async () => {
        try {
            setError('');
            setLoading(true);

            const [brdResponse, requirementResponse, testCaseResponse] =
                await Promise.all([
                    api.get('/brd/all'),
                    api.get('/requirements/all'),
                    api.get('/testcases/all')
                ]);

            const brds = brdResponse.data.data || [];
            const requirements = requirementResponse.data.data || [];
            const testCases = testCaseResponse.data.data || [];

            // Prepare history data
            const historyData = brds.map((brd) => {
                const projectRequirements = requirements.filter(
                    (item) =>
                        String(item.brdId?._id || item.brdId) ===
                        String(brd._id)
                );

                const projectTestCases = testCases.filter(
                    (item) =>
                        String(item.brdId?._id || item.brdId) ===
                        String(brd._id)
                );

                return {
                    id: brd._id,
                    projectName: brd.projectName,
                    fileName: brd.fileName,
                    requirements: projectRequirements.length,
                    testCases: projectTestCases.length,
                    date: brd.uploadedAt
                        ? new Date(brd.uploadedAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                        })
                        : 'N/A',
                    status:
                        projectTestCases.length > 0
                            ? 'Completed'
                            : 'Pending'
                };
            });

            // Latest projects first
            historyData.sort(
                (a, b) => new Date(b.date) - new Date(a.date)
            );

            setHistory(historyData);

        } catch (err) {
            console.error('History Fetch Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load project history.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    // Delete Project
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this project and its related data?'
        );

        if (!confirmDelete) return;

        try {
            setError('');

            // Get related requirements
            const requirementResponse = await api.get('/requirements/all');

            const relatedRequirements = (
                requirementResponse.data.data || []
            ).filter(
                (item) =>
                    String(item.brdId?._id || item.brdId) === String(id)
            );

            // Get related test cases
            const testCaseResponse = await api.get('/testcases/all');

            const relatedTestCases = (
                testCaseResponse.data.data || []
            ).filter(
                (item) =>
                    String(item.brdId?._id || item.brdId) === String(id)
            );

            // Delete related test cases first
            for (const item of relatedTestCases) {
                await api.delete(`/testcases/${item._id}`);
            }

            // Delete related requirements
            for (const item of relatedRequirements) {
                await api.delete(`/requirements/${item._id}`);
            }

            // Delete BRD at the end
            await api.delete(`/brd/${id}`);

            setHistory((previous) =>
                previous.filter((item) => item.id !== id)
            );

        } catch (err) {
            console.error('Delete Project Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to delete project. Please try again.'
            );

            // Refresh data in case some related records were already deleted
            fetchHistory();
        }
    };

    // Search and Filter
    const filteredHistory = history.filter((item) => {
        const matchesSearch =
            item.projectName.toLowerCase().includes(search.toLowerCase()) ||
            item.fileName.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === 'All' || item.status === filter;

        return matchesSearch && matchesFilter;
    });

    // Statistics
    const completedProjects = history.filter(
        (item) => item.status === 'Completed'
    ).length;

    const totalTestCases = history.reduce(
        (total, item) => total + item.testCases,
        0
    );

    return (
        <div className="min-h-screen bg-[#100F1B] px-5 md:px-10 py-12 text-white">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="mb-10">
                    <p className="text-[#CCFF00] text-sm font-semibold mb-2">
                        YOUR WORKSPACE
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold mb-3">
                        Project History
                    </h1>

                    <p className="text-[#A1A0AE]">
                        View and manage your previously processed BRD projects.
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6">
                        <p className="text-red-400 text-sm">{error}</p>
                    </div>
                )}

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

                    <div className="bg-[#1B192A] border border-[#302D42] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm">
                            Total Projects
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {history.length}
                        </h2>
                    </div>

                    <div className="bg-[#1B192A] border border-[#302D42] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm">
                            Completed Projects
                        </p>

                        <h2 className="text-3xl font-bold text-[#CCFF00] mt-2">
                            {completedProjects}
                        </h2>
                    </div>

                    <div className="bg-[#1B192A] border border-[#302D42] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm">
                            Total Test Cases
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {totalTestCases}
                        </h2>
                    </div>

                </div>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

                    <input
                        type="text"
                        placeholder="Search project or BRD file..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full md:max-w-md bg-[#1B192A] border border-[#302D42] rounded-lg px-4 py-3 outline-none focus:border-[#CCFF00] text-white"
                    />

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-[#1B192A] border border-[#302D42] rounded-lg px-4 py-3 outline-none text-white"
                    >
                        <option value="All">All Projects</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                    </select>

                </div>

                {/* Project History List */}
                <div className="bg-[#1B192A] border border-[#302D42] rounded-xl overflow-hidden">

                    <div className="p-6 border-b border-[#302D42]">
                        <h2 className="text-xl font-semibold">
                            Previous Projects
                        </h2>
                    </div>

                    {loading ? (
                        <div className="text-center py-16 text-[#A1A0AE]">
                            Loading project history...
                        </div>
                    ) : filteredHistory.length > 0 ? (

                        <div className="divide-y divide-[#302D42]">

                            {filteredHistory.map((item) => (

                                <div
                                    key={item.id}
                                    className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                                >

                                    <div className="flex-1">

                                        <h3 className="font-semibold text-lg mb-2">
                                            {item.projectName}
                                        </h3>

                                        <p className="text-sm text-[#A1A0AE] mb-3">
                                            {item.fileName}
                                        </p>

                                        <div className="flex flex-wrap gap-4 text-sm text-[#A1A0AE]">

                                            <span>
                                                {item.requirements} Requirements
                                            </span>

                                            <span>
                                                {item.testCases} Test Cases
                                            </span>

                                            <span>
                                                {item.date}
                                            </span>

                                        </div>

                                    </div>

                                    <div className="flex items-center gap-4">

                                        <span
                                            className={`text-xs font-semibold px-3 py-2 rounded-full ${
                                                item.status === 'Completed'
                                                    ? 'bg-[#CCFF00]/10 text-[#CCFF00]'
                                                    : 'bg-yellow-500/10 text-yellow-400'
                                            }`}
                                        >
                                            {item.status}
                                        </span>

                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="text-red-400 hover:text-red-300 border border-red-400/30 px-4 py-2 rounded-lg transition"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="text-center py-16">
                            <p className="text-[#A1A0AE]">
                                No projects found.
                            </p>
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default History;
