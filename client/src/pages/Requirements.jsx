
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import api from '../services/api';

const Requirements = () => {
    const navigate = useNavigate();

    // BRD Data
    const [brdData] = useState(() => {
        const savedData = sessionStorage.getItem('brdData');
        return savedData ? JSON.parse(savedData) : null;
    });

    // Requirements States
    const [requirements, setRequirements] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Add / Edit Modal
    const [showModal, setShowModal] = useState(false);
    const [editingRequirement, setEditingRequirement] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: 'Functional',
        priority: 'Medium'
    });

    // Fetch Requirements from Backend
    const fetchRequirements = async () => {
        try {
            setError('');
            setLoading(true);

            const response = await api.get('/requirements/all');

            const allRequirements = response.data.data || [];

            // Show only requirements belonging to current BRD
            const currentRequirements = allRequirements.filter(
                (item) => item.brdId === brdData?.brdId ||
                    item.brdId?._id === brdData?.brdId
            );

            setRequirements(currentRequirements);

        } catch (err) {
            console.error('Fetch Requirements Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to fetch requirements.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (brdData?.brdId) {
            fetchRequirements();
        } else {
            setLoading(false);
        }
    }, [brdData?.brdId]);

    // Open Add Modal
    const handleAdd = () => {
        setEditingRequirement(null);

        setFormData({
            title: '',
            description: '',
            type: 'Functional',
            priority: 'Medium'
        });

        setShowModal(true);
    };

    // Open Edit Modal
    const handleEdit = (item) => {
        setEditingRequirement(item);

        setFormData({
            title: item.title,
            description: item.description || '',
            type: item.type,
            priority: item.priority
        });

        setShowModal(true);
    };

    // Input Changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Create / Update Requirement
    const handleSave = async (e) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.description.trim()) {
            setError('Please fill all required fields.');
            return;
        }

        try {
            setError('');
            setIsSaving(true);

            if (editingRequirement) {
                // Update Existing Requirement
                await api.put(
                    `/requirements/${editingRequirement._id}`,
                    formData
                );
            } else {
                // Create New Requirement
                const nextNumber = requirements.length + 1;

                const newRequirement = {
                    brdId: brdData.brdId,
                    requirementId: `REQ-${String(nextNumber).padStart(3, '0')}`,
                    ...formData
                };

                await api.post(
                    '/requirements/create',
                    newRequirement
                );
            }

            setShowModal(false);
            setEditingRequirement(null);

            await fetchRequirements();

        } catch (err) {
            console.error('Save Requirement Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to save requirement.'
            );
        } finally {
            setIsSaving(false);
        }
    };

    // Delete Requirement
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this requirement?'
        );

        if (!confirmDelete) return;

        try {
            setError('');

            await api.delete(`/requirements/${id}`);

            setRequirements((previous) =>
                previous.filter((item) => item._id !== id)
            );

        } catch (err) {
            console.error('Delete Requirement Error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to delete requirement.'
            );
        }
    };

    // Search and Filter
    const filteredRequirements = requirements.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.requirementId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.description || '').toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType =
            filterType === 'All' || item.type === filterType;

        return matchesSearch && matchesType;
    });

    // Statistics
    const functionalCount = requirements.filter(
        (item) => item.type === 'Functional'
    ).length;

    const nonFunctionalCount = requirements.filter(
        (item) => item.type === 'Non-Functional'
    ).length;

    return (
        <div className="min-h-screen bg-[#0A0910] text-[#F8FAFC] px-5 py-12 md:px-10">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="mb-10">
                    <p className="text-[#CCFF00] text-xs font-semibold tracking-[2px] mb-3">
                        REQUIREMENT ANALYSIS
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold mb-3">
                        Identified <span className="text-[#CCFF00]">Requirements</span>
                    </h1>

                    <p className="text-[#A1A0AE] text-sm md:text-base">
                        Review and manage the requirements identified from your BRD document.
                    </p>
                </div>

                {/* BRD Details */}
                {brdData ? (
                    <div className="bg-[#161424] border border-[#CCFF00]/30 rounded-xl p-6 mb-10">

                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-5">

                            <div>
                                <p className="text-[#CCFF00] text-xs font-semibold tracking-wider mb-2">
                                    UPLOADED DOCUMENT
                                </p>

                                <h2 className="text-xl font-bold">
                                    {brdData.projectName}
                                </h2>

                                <p className="text-[#A1A0AE] text-sm mt-2">
                                    {brdData.fileName}
                                </p>
                            </div>

                            <span className="text-xs bg-[#CCFF00]/10 text-[#CCFF00] px-4 py-2 rounded-full w-fit">
                                Text Extracted ✓
                            </span>

                        </div>

                        <details className="border-t border-[#302D42] pt-4">
                            <summary className="text-[#CCFF00] text-sm cursor-pointer font-medium">
                                View Extracted BRD Text
                            </summary>

                            <div className="mt-4 bg-[#0A0910] rounded-lg p-4">
                                <p className="text-[#A1A0AE] text-sm whitespace-pre-wrap leading-7 max-h-72 overflow-y-auto">
                                    {brdData.extractedText}
                                </p>
                            </div>
                        </details>

                    </div>
                ) : (
                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6 mb-10">
                        <p className="text-[#A1A0AE] text-sm mb-4">
                            No BRD document found. Upload a document to get started.
                        </p>

                        <button
                            onClick={() => navigate('/upload')}
                            className="bg-[#CCFF00] text-[#0A0910] px-5 py-3 rounded-lg font-semibold text-sm"
                        >
                            Upload BRD →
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
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">
                            Total Requirements
                        </p>

                        <h2 className="text-3xl font-bold text-[#CCFF00]">
                            {requirements.length}
                        </h2>
                    </div>

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">
                            Functional Requirements
                        </p>

                        <h2 className="text-3xl font-bold">
                            {functionalCount}
                        </h2>
                    </div>

                    <div className="bg-[#161424] border border-[#262338] rounded-xl p-6">
                        <p className="text-[#A1A0AE] text-sm mb-3">
                            Non-Functional Requirements
                        </p>

                        <h2 className="text-3xl font-bold">
                            {nonFunctionalCount}
                        </h2>
                    </div>

                </div>

                {/* Requirements Section */}
                <div className="bg-[#161424] border border-[#262338] rounded-2xl p-5 md:p-7">

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-7">

                        <div>
                            <h2 className="text-xl font-bold">
                                All Requirements
                            </h2>

                            <p className="text-[#A1A0AE] text-sm mt-2">
                                Review, search and manage your requirements.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">

                            <input
                                type="text"
                                placeholder="Search requirements..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full sm:w-64 bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                            />

                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                            >
                                <option value="All">All Types</option>
                                <option value="Functional">Functional</option>
                                <option value="Non-Functional">Non-Functional</option>
                            </select>

                            <button
                                onClick={handleAdd}
                                className="bg-[#CCFF00] text-[#0A0910] px-5 py-3 rounded-lg font-semibold text-sm whitespace-nowrap"
                            >
                                + Add Requirement
                            </button>

                        </div>
                    </div>

                    <p className="text-yellow-400 text-xs mb-5">
                        Note: Requirements are currently managed manually. AI-based identification will be integrated later.
                    </p>

                    {/* Requirements List */}
                    {loading ? (
                        <div className="text-center py-12 text-[#A1A0AE]">
                            Loading requirements...
                        </div>
                    ) : !brdData?.brdId ? (
                        <div className="text-center py-12 text-[#A1A0AE]">
                            Please upload a BRD document first.
                        </div>
                    ) : filteredRequirements.length > 0 ? (

                        <div className="space-y-4">

                            {filteredRequirements.map((item) => (

                                <div
                                    key={item._id}
                                    className="bg-[#0A0910] border border-[#262338] rounded-xl p-5 hover:border-[#CCFF00]/40 transition-all"
                                >

                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

                                        <div className="flex-1">

                                            <div className="flex flex-wrap items-center gap-3 mb-3">

                                                <span className="text-[#CCFF00] text-xs font-semibold">
                                                    {item.requirementId}
                                                </span>

                                                <span className={`text-xs px-3 py-1 rounded-full ${
                                                    item.type === 'Functional'
                                                        ? 'bg-blue-500/10 text-blue-400'
                                                        : 'bg-purple-500/10 text-purple-400'
                                                }`}>
                                                    {item.type}
                                                </span>

                                                <span className={`text-xs px-3 py-1 rounded-full ${
                                                    item.priority === 'High'
                                                        ? 'bg-red-500/10 text-red-400'
                                                        : item.priority === 'Medium'
                                                            ? 'bg-yellow-500/10 text-yellow-400'
                                                            : 'bg-green-500/10 text-green-400'
                                                }`}>
                                                    {item.priority} Priority
                                                </span>

                                            </div>

                                            <h3 className="text-lg font-semibold mb-2">
                                                {item.title}
                                            </h3>

                                            <p className="text-[#A1A0AE] text-sm leading-6">
                                                {item.description}
                                            </p>

                                        </div>

                                        <div className="flex gap-3">

                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="px-4 py-2 text-sm border border-[#CCFF00]/40 text-[#CCFF00] rounded-lg hover:bg-[#CCFF00]/10 transition"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="px-4 py-2 text-sm border border-red-500/40 text-red-400 rounded-lg hover:bg-red-500/10 transition"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (
                        <div className="text-center py-12">
                            <p className="text-[#A1A0AE] mb-3">
                                No requirements found for this BRD.
                            </p>

                            <p className="text-[#A1A0AE] text-sm">
                                Click Add Requirement to add your first requirement.
                            </p>
                        </div>
                    )}

                    {/* Continue */}
                    <div className="mt-8 pt-6 border-t border-[#262338] flex justify-end">

                        <button
                            onClick={() => navigate('/test-cases')}
                            disabled={requirements.length === 0}
                            className="bg-[#CCFF00] text-[#0A0910] font-bold px-6 py-3 rounded-lg hover:bg-[#B3E600] transition disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Continue to Test Cases →
                        </button>

                    </div>

                </div>

                {/* Add / Edit Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-5 z-50">

                        <form
                            onSubmit={handleSave}
                            className="bg-[#161424] border border-[#262338] rounded-2xl p-7 w-full max-w-lg"
                        >

                            <h2 className="text-xl font-bold mb-6">
                                {editingRequirement
                                    ? 'Edit Requirement'
                                    : 'Add Requirement'}
                            </h2>

                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Requirement Title *
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00]"
                                    placeholder="Enter requirement title"
                                />
                            </div>

                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Description *
                                </label>

                                <textarea
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white resize-y focus:outline-none focus:border-[#CCFF00]"
                                    placeholder="Describe the requirement"
                                />
                            </div>

                            <div className="mb-5">
                                <label className="block text-sm mb-2">
                                    Requirement Type
                                </label>

                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00]"
                                >
                                    <option value="Functional">Functional</option>
                                    <option value="Non-Functional">Non-Functional</option>
                                </select>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm mb-2">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    className="w-full bg-[#0A0910] border border-[#262338] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00]"
                                >
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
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
                                        : editingRequirement
                                            ? 'Save Changes'
                                            : 'Add Requirement'}
                                </button>

                            </div>

                        </form>

                    </div>
                )}

            </div>
        </div>
    );
};

export default Requirements;
