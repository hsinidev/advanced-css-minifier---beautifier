import React, { useState } from 'react';
import Modal from './Modal';

const Header: React.FC = () => {
    const [activeModal, setActiveModal] = useState<string | null>(null);
    
    const navItems = ['About', 'Contact', 'Guide', 'Privacy Policy', 'Terms of Service', 'DMCA'];

    const getModalContent = (modalName: string) => {
        switch(modalName) {
            case 'About': return (
                <div className="space-y-6 text-gray-300">
                    <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 mb-4">
                        <p className="font-semibold text-blue-200">PROJECT OVERVIEW</p>
                    </div>
                    <p>Welcome to <strong>doodax.com</strong>, a state-of-the-art web utility engineered for developers, designers, and SEO specialists. We provide a robust, browser-based solution for CSS optimization, bridging the gap between development convenience and production performance.</p>
                    <p>Founded and maintained by <strong>HSINI MOHAMED</strong>, this project operates on a philosophy of "Privacy by Design." Unlike server-side compressors that require file uploads, our tool runs entirely in your browser memory. This guarantees that your proprietary code, intellectual property, and client data never leave your device.</p>
                    <p>Our mission is to make the web faster, one stylesheet at a time. Whether you are reducing payload for mobile users or cleaning up legacy code, doodax.com is your reliable partner.</p>
                </div>
            );
            case 'Contact': return (
                <div className="space-y-6 text-gray-300">
                     <div className="bg-green-500/10 border-l-4 border-green-500 p-4 mb-4">
                        <p className="font-semibold text-green-200">GET IN TOUCH</p>
                    </div>
                    <p>We believe in open communication with our user base. If you have encountered a bug, have a suggestion for a new feature, or need clarification on our policies, please do not hesitate to contact us.</p>
                    
                    <div className="grid gap-4">
                        <div className="bg-gray-700/40 p-5 rounded-xl border border-gray-600/50">
                            <h5 className="font-bold text-white mb-1">Official Support Email</h5>
                            <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:text-blue-300 break-all">hsini.web@gmail.com</a>
                            <p className="text-xs text-gray-500 mt-2">Response time: 24-48 hours</p>
                        </div>
                        
                        <div className="bg-gray-700/40 p-5 rounded-xl border border-gray-600/50">
                            <h5 className="font-bold text-white mb-1">Project Website</h5>
                            <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">doodax.com</a>
                        </div>
                    </div>
                </div>
            );
            case 'Guide': return (
                <div className="space-y-6 text-gray-300">
                    <h4 className="text-xl font-bold text-white">User Manual & Best Practices</h4>
                    <p>Maximize your efficiency with our tool by following this quick guide:</p>
                    
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">1</div>
                            <div>
                                <h5 className="font-bold text-white">Input Your Code</h5>
                                <p className="text-sm">Paste your CSS into the left panel. The editor supports syntax highlighting to help you spot errors before processing.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">2</div>
                            <div>
                                <h5 className="font-bold text-white">Choose Your Action</h5>
                                <p className="text-sm">
                                    <span className="text-purple-400 font-bold">Minify:</span> Removes whitespace/comments for production.<br/>
                                    <span className="text-blue-400 font-bold">Beautify:</span> Formats code for readability. Select indentation preference (2, 4, or 8 spaces).
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">3</div>
                            <div>
                                <h5 className="font-bold text-white">Output & Export</h5>
                                <p className="text-sm">The result appears in the right panel. Use "Copy" for clipboard access or "Download" to save a <code>.css</code> file locally.</p>
                            </div>
                        </div>
                    </div>
                </div>
            );
            case 'Privacy Policy': return (
                <div className="space-y-4 text-sm text-gray-300">
                    <div className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg mb-4">
                        <p className="font-bold text-red-200 uppercase tracking-wide flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                            Strict Privacy Notice
                        </p>
                        <p className="mt-1">We take data protection seriously. Please read this document carefully.</p>
                    </div>
                    
                    <p><strong>Effective Date:</strong> October 27, 2023</p>
                    <p>At <strong>doodax.com</strong>, accessible from https://doodax.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by doodax.com and how we use it.</p>
                    
                    <h5 className="font-bold text-white mt-4">1. No Server-Side Storage</h5>
                    <p>Unlike many other online tools, <strong>we do not store your code.</strong> All processing (minification and beautification) occurs locally within your web browser using JavaScript. Your CSS data is never transmitted to our servers, ensuring it remains confidential and secure.</p>

                    <h5 className="font-bold text-white mt-4">2. Log Files</h5>
                    <p>doodax.com follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.</p>

                    <h5 className="font-bold text-white mt-4">3. Advertising Partners Privacy Policies</h5>
                    <p>Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on doodax.com, which are sent directly to users' browser. They automatically receive your IP address when this occurs. Note that doodax.com has no access to or control over these cookies that are used by third-party advertisers.</p>
                    
                    <h5 className="font-bold text-white mt-4">4. GDPR & CCPA Compliance</h5>
                    <p>We respect your rights under the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA). Users are entitled to access, rectify, or erase their personal data. Since we do not store personal user data, we are inherently compliant by minimization.</p>

                    <p className="mt-4 pt-4 border-t border-gray-700">If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at <strong>hsini.web@gmail.com</strong>.</p>
                </div>
            );
            case 'Terms of Service': return (
                <div className="space-y-4 text-sm text-gray-300">
                    <div className="bg-yellow-900/30 border border-yellow-500/50 p-4 rounded-lg mb-4">
                         <p className="font-bold text-yellow-200 uppercase tracking-wide">Legal Agreement</p>
                         <p>By accessing this website, you agree to be bound by these Terms and Conditions.</p>
                    </div>

                    <p><strong>Last Updated:</strong> October 27, 2023</p>
                    
                    <h5 className="font-bold text-white mt-4">1. Acceptance of Terms</h5>
                    <p>By accessing doodax.com, you agree to comply with these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
                    
                    <h5 className="font-bold text-white mt-4">2. Use License</h5>
                    <p>Permission is granted to temporarily download one copy of the materials (information or software) on doodax.com's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
                    
                    <h5 className="font-bold text-white mt-4">3. Disclaimer</h5>
                    <p>The materials on doodax.com's website are provided on an 'as is' basis. doodax.com makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
                    
                    <h5 className="font-bold text-white mt-4">4. Limitations</h5>
                    <p>In no event shall doodax.com or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on doodax.com's website.</p>
                    
                    <p className="mt-4 pt-4 border-t border-gray-700">Contact: <strong>hsini.web@gmail.com</strong></p>
                </div>
            );
            case 'DMCA': return (
                <div className="space-y-4 text-sm text-gray-300">
                     <div className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg mb-4">
                        <p className="font-bold text-red-200 uppercase tracking-wide">Copyright Infringement Notice</p>
                    </div>
                    <p><strong>Digital Millennium Copyright Act Notification Guidelines</strong></p>
                    <p>We respect the intellectual property rights of others. It is our policy to respond to any claim that Content posted on the Service infringes the copyright or other intellectual property infringement of any person.</p>
                    <p>If You are a copyright owner, or authorized on behalf of one, and You believe that the copyrighted work has been copied in a way that constitutes copyright infringement that is taking place through the Service, You must submit Your notice in writing to the attention of our copyright agent via email at <strong>hsini.web@gmail.com</strong> and include in Your notice a detailed description of the alleged infringement.</p>
                    
                    <ul className="list-disc pl-5 space-y-2">
                        <li>An electronic or physical signature of the person authorized to act on behalf of the owner of the copyright's interest.</li>
                        <li>A description of the copyrighted work that You claim has been infringed, including the URL (i.e., web page address) of the location where the copyrighted work exists or a copy of the copyrighted work.</li>
                        <li>Identification of the URL or other specific location on the Service where the material that You claim is infringing is located.</li>
                        <li>Your address, telephone number, and email address.</li>
                    </ul>

                    <p className="mt-4 font-bold text-red-400">WARNING: You may be held accountable for damages (including costs and attorneys' fees) for misrepresenting that any Content is infringing Your copyright.</p>
                </div>
            );
            default: return null;
        }
    };

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050510]/80 backdrop-blur-xl">
                <div className="container mx-auto px-4">
                    <nav className="flex items-center justify-center py-5">
                        <ul className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-10 gap-y-3 text-sm font-medium tracking-wide">
                            {navItems.map(item => (
                                <li key={item}>
                                    <button 
                                        onClick={() => setActiveModal(item)}
                                        className="text-gray-400 hover:text-white transition-all duration-300 relative group uppercase text-xs md:text-sm"
                                    >
                                        {item}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </header>
            {activeModal && (
                <Modal title={activeModal} isOpen={!!activeModal} onClose={() => setActiveModal(null)}>
                    {getModalContent(activeModal)}
                </Modal>
            )}
        </>
    );
};

export default Header;