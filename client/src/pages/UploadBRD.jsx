
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { extractTextFromFile } from '../services/TextExtracter';
import api from '../services/api';

const UploadBRD = () => {
    const navigate = useNavigate();

    const [selectedFile, setSelectedFile] = useState(null);
    const [projectName, setProjectName] = useState('');
    const [error, setError] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [isExtracting, setIsExtracting] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [extractedText, setExtractedText] = useState('');

    // File Validation
    const validateFile = (file) => {
        if (!file) return;

        const allowedTypes = ['pdf', 'docx', 'txt'];
        const fileExtension = file.name.split('.').pop().toLowerCase();

        if (!allowedTypes.includes(fileExtension)) {
            setError('Only PDF, DOCX and TXT files are allowed.');
            setSelectedFile(null);
            setExtractedText('');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            setError('File size must be less than 10MB.');
            setSelectedFile(null);
            setExtractedText('');
            return;
        }

        setError('');
        setSelectedFile(file);
        setExtractedText('');
    };

    // Browse File
    const handleFileChange = (e) => {
        validateFile(e.target.files[0]);
        e.target.value = '';
    };

    // Remove File
    const handleRemoveFile = () => {
        setSelectedFile(null);
        setExtractedText('');
        setError('');
    };

    // Drag Over
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    // Drag Leave
    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    // Drop File
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        validateFile(e.dataTransfer.files[0]);
    };

    // Extract Text
    const handleGenerate = async (e) => {
        e.preventDefault();

        if (!selectedFile) {
            setError('Please upload a BRD document first!');
            return;
        }

        try {
            setError('');
            setExtractedText('');
            setIsExtracting(true);

            const text = await extractTextFromFile(selectedFile);

            if (!text.trim()) {
                setError('No text found in this document.');
                return;
            }

            setExtractedText(text);

        } catch (err) {
            console.error('Text Extraction Error:', err);
            setError('Unable to extract text. Please try another file.');
        } finally {
            setIsExtracting(false);
        }
    };

    // Save BRD to Backend and Continue
    const handleContinue = async () => {
        if (!selectedFile || !extractedText.trim()) {
            setError('Please extract BRD text first.');
            return;
        }

        try {
            setError('');
            setIsSaving(true);

            const response = await api.post('/brd/create', {
                projectName: projectName || 'Untitled Project',
                fileName: selectedFile.name,
                extractedText: extractedText
            });

            const brdId = response.data.data._id;

            const brdData = {
                brdId: brdId,
                projectName: projectName || 'Untitled Project',
                fileName: selectedFile.name,
                extractedText: extractedText,
                uploadedAt: new Date().toISOString()
            };

            sessionStorage.setItem(
                'brdData',
                JSON.stringify(brdData)
            );

            navigate('/requirements');

        } catch (error) {
            console.error('BRD Save Error:', error);

            setError(
                error.response?.data?.message ||
                'Unable to save BRD. Please try again.'
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-[85vh] bg-[#0A0910] text-[#F8FAFC] px-5 py-14 font-sans flex flex-col items-center justify-center">

            <div className="w-full max-w-4xl mx-auto bg-[#161424] border border-[#262338] rounded-2xl px-6 py-9 md:px-12 md:py-12 shadow-xl">

                {/* Heading */}
                <div className="text-center mb-10">
                    <p className="text-[#CCFF00] text-xs font-semibold tracking-[2px] mb-3">
                        DOCUMENT UPLOAD
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold mb-4">
                        Upload <span className="text-[#CCFF00]">BRD</span> Document
                    </h1>

                    <p className="text-[#A1A0AE] text-sm md:text-base leading-7 max-w-xl mx-auto">
                        Upload your Business Requirement Document to generate AI-powered test cases.
                    </p>
                </div>

                <form onSubmit={handleGenerate}>

                    {/* Project Name */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium mb-3">
                            Project / Module Name (Optional)
                        </label>

                        <input
                            type="text"
                            placeholder="e.g., E-Commerce Checkout Flow"
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                            className="w-full px-4 py-3.5 bg-[#0A0910] border border-[#262338] rounded-lg text-white text-sm focus:outline-none focus:border-[#CCFF00] transition"
                        />
                    </div>

                    {/* File Upload */}
                    <div className="mb-7">
                        <label className="block text-sm font-medium mb-3">
                            Requirement Document *
                        </label>

                        <label
                            htmlFor="brd-file-input"
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`flex flex-col items-center justify-center min-h-[220px] px-5 py-10 bg-[#0A0910] border-2 border-dashed rounded-xl cursor-pointer text-center transition-all duration-300 ${
                                isDragging || selectedFile
                                    ? 'border-[#CCFF00] bg-[#CCFF00]/5'
                                    : 'border-[#262338] hover:border-[#CCFF00]/50'
                            }`}
                        >
                            <div className="text-4xl mb-5">📄</div>

                            {selectedFile ? (
                                <div className="w-full">
                                    <p className="text-[#CCFF00] text-base font-semibold mb-2 break-all">
                                        {selectedFile.name}
                                    </p>

                                    <p className="text-[#A1A0AE] text-sm">
                                        {(selectedFile.size / 1024).toFixed(2)} KB
                                        {' '}• Click to change file
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    <p className="text-white text-base font-medium mb-3">
                                        Click to browse or drag & drop your file here
                                    </p>

                                    <p className="text-[#A1A0AE] text-sm mb-5">
                                        Supports PDF, DOCX, TXT (Max 10MB)
                                    </p>

                                    <span className="inline-block bg-[#CCFF00] text-[#0A0910] font-semibold px-7 py-3 rounded-lg text-sm">
                                        Browse Files
                                    </span>
                                </div>
                            )}

                            <input
                                id="brd-file-input"
                                type="file"
                                accept=".pdf,.docx,.txt"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>
                    </div>

                    {/* Remove File */}
                    {selectedFile && (
                        <div className="mb-6">
                            <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="bg-transparent border-none text-[#FF6B6B] cursor-pointer text-sm font-medium hover:underline"
                            >
                                Remove File ✕
                            </button>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 rounded-lg">
                            <p className="text-[#FF6B6B] text-sm font-medium">
                                {error}
                            </p>
                        </div>
                    )}

                    {/* Extract Button */}
                    <button
                        type="submit"
                        disabled={isExtracting || !!extractedText}
                        className="w-full bg-[#CCFF00] text-[#0A0910] font-bold py-4 px-6 rounded-lg text-base cursor-pointer hover:bg-[#b3e600] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isExtracting
                            ? 'Extracting Text...'
                            : extractedText
                                ? 'Text Extracted Successfully ✓'
                                : 'Extract BRD Text →'}
                    </button>

                </form>

                {/* Extracted Text Preview */}
                {extractedText && (
                    <div className="mt-10 p-6 bg-[#0A0910] border border-[#262338] rounded-xl">

                        <h2 className="text-xl font-bold text-[#CCFF00] mb-2">
                            Extracted BRD Text
                        </h2>

                        <p className="text-[#A1A0AE] text-sm mb-4">
                            Text extracted successfully from your document.
                        </p>

                        <textarea
                            value={extractedText}
                            readOnly
                            rows={12}
                            className="w-full bg-[#161424] border border-[#262338] rounded-lg p-4 text-white text-sm leading-6 resize-y focus:outline-none"
                        />

                        <p className="text-[#A1A0AE] text-xs mt-3 mb-6">
                            Project: {projectName || 'Untitled Project'}
                        </p>

                        {/* Continue Button */}
                        <button
                            type="button"
                            onClick={handleContinue}
                            disabled={isSaving}
                            className="w-full bg-[#CCFF00] text-[#0A0910] font-bold py-4 px-6 rounded-lg hover:bg-[#b3e600] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSaving
                                ? 'Saving BRD...'
                                : 'Continue to Requirements →'}
                        </button>

                    </div>
                )}

            </div>
        </div>
    );
};

export default UploadBRD;

