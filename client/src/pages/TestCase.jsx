
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import api from '../services/api';

const TestCase = () => {
    const navigate = useNavigate();

    // BRD Data
    const [brdData] = useState(() => {
        const savedData = sessionStorage.getItem('brdData');
        return savedData ? JSON.parse(savedData) : null;
    });

    // States
    const [testCases, setTestCases] = useState([]);
    const [requirements, setRequirements] = useState([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');

    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    // Add / Edit Modal
    const [showModal, setShowModal] = useState(false);
    const [editingCase, setEditingCase] = useState(null);

    const [formData, setFormData] = useState({
        requirement: '',
        title: '',
        description: '',
        testSteps: '',
        testData: '',
        expectedResult: '',
        status: 'Not Run'
    });

    // Fetch Requirements and Test Cases
    const fetchData = async () => {
        try {
            setError('');
            setLoading(true);

            const [requirementResponse, testCaseResponse] =
                await Promise.all([
                    api.get('/requirements/all'),
                    api.get('/testcases/all')
                ]);

            const allRequirements =
                requirementResponse.data.data || [];

            const currentRequirements = allRequirements.filter(
                (item) =>
                    String(item.brdId?._id || item.brdId) ===
                    String(brdData?.brdId)
            );

            const allTestCases = testCaseResponse.data.data || [];

            const currentTestCases = allTestCases.filter(
                (item) =>
                    String(item.brdId?._id || item.brdId) ===
                    String(brdData?.brdId)
            );

            setRequirements(currentRequirements);
            setTestCases(currentTestCases);

        } catch (err) {
            console.error('Fetch Data Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to fetch test cases.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (brdData?.brdId) {
            fetchData();
        } else {
            setLoading(false);
        }
    }, [brdData?.brdId]);

    // Get Requirement Details
    const getRequirement = (requirementId) => {
        return requirements.find(
            (item) =>
                String(item._id) ===
                String(requirementId?._id || requirementId)
        );
    };

    // Open Add Modal
    const handleAdd = () => {
        if (requirements.length === 0) {
            setError('Please add requirements before creating test cases.');
            return;
        }

        setError('');
        setEditingCase(null);

        setFormData({
            requirement: requirements[0]._id,
            title: '',
            description: '',
            testSteps: '',
            testData: '',
            expectedResult: '',
            status: 'Not Run'
        });

        setShowModal(true);
    };

    // Open Edit Modal
    const handleEdit = (item) => {
        setError('');
        setEditingCase(item);

        setFormData({
            requirement: String(item.requirement?._id || item.requirement),
            title: item.title || '',
            description: item.description || '',
            testSteps: item.testSteps || '',
            testData: item.testData || '',
            expectedResult: item.expectedResult || '',
            status: item.status || 'Not Run'
        });

        setShowModal(true);
    };

    // Handle Form Input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add / Update Test Case
    const handleSave = async (e) => {
        e.preventDefault();

        if (
            !formData.requirement ||
            !formData.title.trim() ||
            !formData.testSteps.trim() ||
            !formData.expectedResult.trim()
        ) {
            setError('Please fill all required fields.');
            return;
        }

        try {
            setError('');
            setIsSaving(true);

            if (editingCase) {
                // Update Existing Test Case
                await api.put(
                    `/testcases/${editingCase._id}`,
                    {
                        title: formData.title,
                        description: formData.description,
                        testSteps: formData.testSteps,
                        testData: formData.testData,
                        expectedResult: formData.expectedResult
                    }
                );

            } else {
                // Create New Test Case
                const nextNumber = testCases.length + 1;

                const newTestCase = {
                    brdId: brdData.brdId,
                    requirement: formData.requirement,
                    testCaseId: `TC-${String(nextNumber).padStart(3, '0')}`,
                    title: formData.title,
                    description: formData.description,
                    testSteps: formData.testSteps,
                    testData: formData.testData,
                    expectedResult: formData.expectedResult,
                    actualResult: '',
                    status: 'Not Run'
                };

                await api.post('/testcases/create', newTestCase);
            }

            setShowModal(false);
            setEditingCase(null);

            await fetchData();

        } catch (err) {
            console.error('Save Test Case Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to save test case.'
            );
        } finally {
            setIsSaving(false);
        }
    };

    // Delete Test Case
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this test case?'
        );

        if (!confirmDelete) return;

        try {
            setError('');

            await api.delete(`/testcases/${id}`);

            setTestCases((previous) =>
                previous.filter((item) => item._id !== id)
            );

        } catch (err) {
            console.error('Delete Test Case Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to delete test case.'
            );
        }
    };

    // Update Status
    const handleStatusChange = async (id, newStatus) => {
        try {
            setError('');

            await api.put(`/testcases/${id}`, {
                status: newStatus
            });

            setTestCases((previous) =>
                previous.map((item) =>
                    item._id === id
                        ? { ...item, status: newStatus }
                        : item
                )
            );

        } catch (err) {
            console.error('Status Update Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to update status.'
            );
        }
    };

    // Search and Filter
    const filteredCases = testCases.filter((item) => {
        const matchesSearch =
            (item.testCaseId || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.title || '').toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            filterStatus === 'All' || item.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // Statistics
    const passedCount = testCases.filter(
        (item) => item.status === 'Passed'
    ).length;

    const failedCount = testCases.filter(
        (item) => item.status === 'Failed'
    ).length;

    const notRunCount = testCases.filter(
        (item) => item.status === 'Not Run'
    ).length;

    // Export CSV
    const handleExport = () => {
        if (testCases.length === 0) return;

        const headers = [
            'Test Case ID',
            'Requirement',
            'Scenario',
            'Description',
            'Steps',
            'Test Data',
            'Expected Result',
            'Priority',
            'Status'
        ];

        const rows = testCases.map((item) => {
            const requirement = getRequirement(item.requirement);

            return [
                item.testCaseId,
                requirement?.requirementId || '',
                item.title,
                item.description || '',
                item.testSteps,
                item.testData || '',
                item.expectedResult,
                requirement?.priority || '',
                item.status
            ];
        });

        const escapeCSV = (value) =>
            `"${String(value ?? '').replace(/"/g, '""')}"`;

        const csvContent = [
            headers.map(escapeCSV).join(','),
            ...rows.map((row) =>
                row.map(escapeCSV).join(',')
            )
        ].join('\n');

        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'TestGenAI-TestCases.csv';
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen bg-[#0A0910] text-[#F8FAFC] px-5 py-12 md:px-10">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

                    <div>
                        <p className="text-[#CCFF00] text-xs font-semibold tracking-[2px] mb-3">
                            TEST MANAGEMENT
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold mb-3">
                            Generated <span className="text-[#CCFF00]">Test Cases</span>
                        </h1>

                        <p className="text-[#A1A0AE] text-sm md:text-base">
                            Review, manage and export your test cases.
                        </p>
                    </div>

                    <button
                        onClick={handleExport}
                        disabled={testCases.length === 0}
                        className="bg-[#CCFF00] text-[#0A0910] px-6 py-3 rounded-lg font-bold text-sm hover:bg-[#B3E600] transition disabled:opacity-50"
                    >
                        ↓ Export CSV
                    </button>

                </div>

                {/* BRD Details */}
                {brdData ? (
                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-5 mb-8">

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                            <div>
                                <p className="text-[#CCFF00] text-xs font-semibold tracking-wider mb-2">
                                    CURRENT PROJECT
                                </p>

                                <h2 className="text-lg font-bold">
                                    {brdData.projectName}
                                </h2>

                                <p className="text-[#A1A0AE] text-sm mt-1">
                                    BRD File: {brdData.fileName}
                                </p>
                            </div>

                            <span className="text-green-400 bg-green-400/10 px-4 py-2 rounded-lg text-xs font-semibold w-fit">
                                BRD Uploaded
                            </span>

                        </div>

                    </div>
                ) : (
                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-5 mb-8">

                        <h2 className="font-semibold mb-2">
                            No BRD Uploaded
                        </h2>

                        <p className="text-[#A1A0AE] text-sm mb-4">
                            Upload a Business Requirement Document to start your project.
                        </p>

                        <button
                            onClick={() => navigate('/upload')}
                            className="bg-[#CCFF00] text-[#0A0910] px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-[#B3E600]"
                        >
                            Upload BRD
                        </button>

                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6">
                        <p className="text-red-400 text-sm">{error}</p>
                    </div>
                )}

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">Total Test Cases</p>
                        <h2 className="text-3xl font-bold text-[#CCFF00]">
                            {testCases.length}
                        </h2>
                    </div>

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">Passed</p>
                        <h2 className="text-3xl font-bold text-green-400">
                            {passedCount}
                        </h2>
                    </div>

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">Failed</p>
                        <h2 className="text-3xl font-bold text-red-400">
                            {failedCount}
                        </h2>
                    </div>

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">Not Run</p>
                        <h2 className="text-3xl font-bold text-yellow-400">
                            {notRunCount}
                        </h2>
                    </div>

                </div>

                {/* Test Cases Section */}
                <div className="bg-[#161424] border border-[#262338] rounded-2xl p-5 md:p-7">

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-7">

                        <div>
                            <h2 className="text-xl font-bold">All Test Cases</h2>

                            <p className="text-[#A1A0AE] text-sm mt-2">
                                Manage and review your test cases.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">

                            <input
                                type="text"
                                placeholder="Search test cases..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full sm:w-64 bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                            />

                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                            >
                                <option value="All">All Status</option>
                                <option value="Not Run">Not Run</option>
                                <option value="Passed">Passed</option>
                                <option value="Failed">Failed</option>
                            </select>

                            <button
                                onClick={handleAdd}
                                disabled={requirements.length === 0}
                                className="bg-[#CCFF00] text-[#0A0910] px-5 py-3 rounded-lg font-semibold text-sm whitespace-nowrap disabled:opacity-50"
                            >
                                + Add Test Case
                            </button>

                        </div>

                    </div>

                    <p className="text-yellow-400 text-xs mb-5">
                        Note: Test cases are currently added manually. AI-based test case generation will be integrated later.
                    </p>

                    {/* Table */}
                    {loading ? (
                        <div className="text-center py-12 text-[#A1A0AE]">
                            Loading test cases...
                        </div>
                    ) : !brdData?.brdId ? (
                        <div className="text-center py-12 text-[#A1A0AE]">
                            Please upload a BRD document first.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full text-left min-w-[900px]">

                                <thead>
                                    <tr className="border-b border-[#262338] text-[#A1A0AE] text-xs uppercase tracking-wider">
                                        <th className="px-4 py-4">Test ID</th>
                                        <th className="px-4 py-4">Scenario</th>
                                        <th className="px-4 py-4">Priority</th>
                                        <th className="px-4 py-4">Status</th>
                                        <th className="px-4 py-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filteredCases.length > 0 ? (
                                        filteredCases.map((item) => {
                                            const requirement = getRequirement(item.requirement);

                                            return (
                                                <tr
                                                    key={item._id}
                                                    className="border-b border-[#262338] hover:bg-[#252337]/40 transition"
                                                >

                                                    <td className="px-4 py-5 text-[#CCFF00] text-sm font-semibold">
                                                        {item.testCaseId}
                                                    </td>

                                                    <td className="px-4 py-5 text-sm max-w-xs">
                                                        <p>{item.title}</p>

                                                        <p className="text-[#A1A0AE] text-xs mt-2">
                                                            Requirement: {requirement?.requirementId || 'N/A'}
                                                        </p>
                                                    </td>

                                                    <td className="px-4 py-5">
                                                        <span className={`text-xs px-3 py-1 rounded-full ${
                                                            requirement?.priority === 'High'
                                                                ? 'bg-red-500/10 text-red-400'
                                                                : requirement?.priority === 'Medium'
                                                                    ? 'bg-yellow-500/10 text-yellow-400'
                                                                    : 'bg-green-500/10 text-green-400'
                                                        }`}>
                                                            {requirement?.priority || 'N/A'}
                                                        </span>
                                                    </td>

                                                    <td className="px-4 py-5">
                                                        <select
                                                            value={item.status}
                                                            onChange={(e) =>
                                                                handleStatusChange(item._id, e.target.value)
                                                            }
                                                            className="bg-[#0A0910] border border-[#262338] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#CCFF00]"
                                                        >
                                                            <option value="Not Run">Not Run</option>
                                                            <option value="Passed">Passed</option>
                                                            <option value="Failed">Failed</option>
                                                        </select>
                                                    </td>

                                                    <td className="px-4 py-5">
                                                        <div className="flex gap-2">

                                                            <button
                                                                onClick={() => handleEdit(item)}
                                                                className="px-3 py-2 text-xs border border-[#CCFF00]/40 text-[#CCFF00] rounded-lg hover:bg-[#CCFF00]/10"
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                onClick={() => handleDelete(item._id)}
                                                                className="px-3 py-2 text-xs border border-red-500/40 text-red-400 rounded-lg hover:bg-red-500/10"
                                                            >
                                                                Delete
                                                            </button>

                                                        </div>
                                                    </td>

                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center py-12 text-[#A1A0AE]">
                                                No test cases found. Click Add Test Case to create one.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

                {/* Continue to History */}
                <div className="flex justify-end mt-8">

                    <button
                        onClick={() => navigate('/history')}
                        disabled={testCases.length === 0}
                        className="bg-[#CCFF00] text-[#0A0910] px-6 py-3 rounded-lg font-bold text-sm hover:bg-[#B3E600] transition disabled:opacity-50"
                    >
                        Continue to History →
                    </button>

                </div>

                {/* Add / Edit Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-5 z-50">

                        <form
                            onSubmit={handleSave}
                            className="bg-[#161424] border border-[#262338] rounded-2xl p-7 w-full max-w-lg max-h-[90vh] overflow-y-auto"
                        >

                            <h2 className="text-xl font-bold mb-6">
                                {editingCase ? 'Edit Test Case' : 'Add Test Case'}
                            </h2>

                            {/* Requirement */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Select Requirement *
                                </label>

                                <select
                                    name="requirement"
                                    value={formData.requirement}
                                    onChange={handleChange}
                                    disabled={!!editingCase}
                                    required
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00] disabled:opacity-60"
                                >
                                    {requirements.map((item) => (
                                        <option key={item._id} value={item._id}>
                                            {item.requirementId} - {item.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Title */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Test Scenario *
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Verify login with valid credentials"
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00]"
                                />
                            </div>

                            {/* Description */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    rows="2"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter test case description"
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white resize-y focus:outline-none focus:border-[#CCFF00]"
                                />
                            </div>

                            {/* Steps */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Test Steps *
                                </label>

                                <textarea
                                    name="testSteps"
                                    rows="4"
                                    value={formData.testSteps}
                                    onChange={handleChange}
                                    required
                                    placeholder="1. Open login page&#10;2. Enter email&#10;3. Click Login"
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white resize-y focus:outline-none focus:border-[#CCFF00]"
                                />
                            </div>

                            {/* Test Data */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Test Data
                                </label>

                                <textarea
                                    name="testData"
                                    rows="2"
                                    value={formData.testData}
                                    onChange={handleChange}
                                    placeholder="e.g. Email: test@example.com"
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white resize-y focus:outline-none focus:border-[#CCFF00]"
                                />
                            </div>

                            {/* Expected Result */}
                            <div className="mb-6">
                                <label className="block text-sm mb-2">
                                    Expected Result *
                                </label>

                                <textarea
                                    name="expectedResult"
                                    rows="3"
                                    value={formData.expectedResult}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter expected result"
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white resize-y focus:outline-none focus:border-[#CCFF00]"
                                />
                            </div>

                            <div className="flex justify-end gap-3">

                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    disabled={isSaving}
                                    className="px-5 py-2.5 border border-[#262338] rounded-lg text-sm hover:bg-[#262338]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="px-5 py-2.5 bg-[#CCFF00] text-[#0A0910] font-semibold rounded-lg text-sm hover:bg-[#B3E600] disabled:opacity-50"
                                >
                                    {isSaving
                                        ? 'Saving...'
                                        : editingCase
                                            ? 'Save Changes'
                                            : 'Add Test Case'}
                                </button>

                            </div>

                        </form>

                    </div>
                )}

            </div>

        </div>
    );
};

export default TestCase;
