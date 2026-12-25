import React from 'react';

const Footer = () => {
    return (
        <footer style={{ width: '100%', backgroundColor: '#161424', borderTop: '1px solid #262338', padding: '40px 40px', boxSizing: 'border-box', fontFamily: 'sans-serif', marginTop: 'auto' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                
                {/* Brand / Logo & Tagline */}
                <div>
                    <div style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '8px' }}>
                        <a href="/" style={{ color: '#ffffff', textDecoration: 'none' }}>
                            TestGen<span style={{ color: '#CCFF00' }}>AI</span>
                        </a>
                    </div>
                    <p style={{ color: '#A1A0AE', fontSize: '14px', margin: 0 }}>
                        Next-generation AI-powered test case generation for modern software teams.
                    </p>
                </div>

                {/* Footer Quick Links */}
                <div style={{ display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <a href="/" style={{ color: '#A1A0AE', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>Home</a>
                    <a href="/upload" style={{ color: '#A1A0AE', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>Upload BRD</a>
                    <a href="/test-cases" style={{ color: '#A1A0AE', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>Test Cases</a>
                    <a href="/history" style={{ color: '#A1A0AE', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>History</a>
                </div>

            </div>

            {/* Divider Line */}
            <div style={{ width: '100%', height: '1px', backgroundColor: '#262338', margin: '30px 0 20px 0' }}></div>

            {/* Copyright */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <p style={{ color: '#A1A0AE', fontSize: '13px', margin: 0 }}>
                    © {new Date().getFullYear()} TestGenAI. All rights reserved.
                </p>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <a href="/privacy" style={{ color: '#A1A0AE', textDecoration: 'none', fontSize: '13px' }}>Privacy Policy</a>
                    <a href="/terms" style={{ color: '#A1A0AE', textDecoration: 'none', fontSize: '13px' }}>Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;


