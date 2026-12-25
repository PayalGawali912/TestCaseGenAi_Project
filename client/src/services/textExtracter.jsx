
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// Main function to extract text
export const extractTextFromFile = async (file) => {
    const fileExtension = file.name.split('.').pop().toLowerCase();

    // TXT file
    if (fileExtension === 'txt') {
        return await file.text();
    }

    // PDF file
    if (fileExtension === 'pdf') {
        const arrayBuffer = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(arrayBuffer)
        }).promise;

        let extractedText = '';

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
            const page = await pdf.getPage(pageNumber);
            const content = await page.getTextContent();

            const pageText = content.items
                .map((item) => item.str)
                .join(' ');

            extractedText += pageText + '\n';
        }

        return extractedText;
    }

    // DOCX file
    if (fileExtension === 'docx') {
        const arrayBuffer = await file.arrayBuffer();

        const result = await mammoth.extractRawText({
            arrayBuffer: arrayBuffer
        });

        return result.value;
    }

    throw new Error('Unsupported file format.');
};
