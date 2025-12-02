import React, { useState } from 'react';

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-white/5 rounded-lg bg-white/5 overflow-hidden transition-all duration-300 hover:bg-white/10">
            <button
                className="w-full text-left flex justify-between items-center p-4 focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <span className="font-semibold text-lg text-gray-100">{question}</span>
                <span className={`transform transition-transform duration-300 text-blue-400 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
            <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="p-4 pt-0 text-gray-300 leading-relaxed border-t border-white/5">
                    {children}
                </div>
            </div>
        </div>
    );
};

const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div id="article" className="relative mt-8">
            {/* Collapsed View Container */}
            <div className={`relative transition-all duration-700 ease-in-out ${!isExpanded ? 'max-h-[180px] overflow-hidden mask-fade-bottom' : ''}`}>
                
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-white">
                    The Comprehensive Guide to CSS Minification & Optimization
                </h2>
                
                <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                    <p className="lead text-xl text-gray-300 mb-8 font-light">
                        In the modern digital ecosystem, website performance is not merely a luxury—it is a critical necessity. 
                        <strong>doodax.com</strong> provides the ultimate toolset for developers to master their stylesheets. 
                        From reducing First Contentful Paint (FCP) to improving SEO rankings through speed optimization, 
                        understanding the mechanics of CSS minification is essential for every web professional.
                    </p>

                    {/* Extended Content Block - Visible fully when expanded */}
                    <div className={!isExpanded ? 'opacity-50' : 'opacity-100 transition-opacity duration-500'}>
                        
                        <div className="bg-gray-800/50 p-6 rounded-2xl border border-white/10 my-10 backdrop-blur-sm">
                            <h3 className="text-xl font-bold text-blue-300 mt-0 mb-4 uppercase tracking-wider">Table of Contents</h3>
                            <nav>
                                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm font-medium">
                                    <li><a href="#intro" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">1</span> Introduction to CSS</a></li>
                                    <li><a href="#what-is-minification" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">2</span> What is Minification?</a></li>
                                    <li><a href="#beautification" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">3</span> Code Beautification</a></li>
                                    <li><a href="#seo-impact" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">4</span> SEO & Speed Impact</a></li>
                                    <li><a href="#how-it-works" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">5</span> How Our Tool Works</a></li>
                                    <li><a href="#best-practices" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">6</span> Developer Best Practices</a></li>
                                    <li><a href="#mobile" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">7</span> Mobile Optimization</a></li>
                                    <li><a href="#security" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">8</span> Security & Privacy</a></li>
                                    <li><a href="#faq" className="flex items-center text-gray-300 hover:text-white"><span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-2 text-xs">9</span> Frequently Asked Questions</a></li>
                                </ul>
                            </nav>
                        </div>

                        <section id="intro" className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-4">1. The Role of CSS in Modern Web Architecture</h3>
                            <p>Cascading Style Sheets (CSS) act as the visual skin of the web. While HTML provides the semantic skeleton, CSS determines layout, typography, colors, and animations. However, as web applications grow in complexity, so do their stylesheets. A typical enterprise-grade application might have thousands of lines of CSS.</p>
                            <p>This growth presents a challenge: <strong>Code Bloat</strong>. Developers write code for human readability—using whitespace, indentation, and comments to make maintenance easier. Browsers, however, do not need these human-friendly artifacts. They parse raw characters. The discrepancy between "human code" and "machine code" is where optimization tools like doodax.com become indispensable.</p>
                        </section>

                        <section id="what-is-minification" className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-4">2. Deep Dive: What is CSS Minification?</h3>
                            <p>Minification is the algorithmic process of removing non-essential characters from source code without altering its functionality. It is a form of lossless compression.</p>
                            <ul className="list-disc pl-6 space-y-2 my-4 text-gray-300">
                                <li><strong>Whitespace Removal:</strong> Stripping spaces, tabs, and newlines.</li>
                                <li><strong>Comment Erasure:</strong> Removing <code>/* comments */</code> which are ignored by the browser rendering engine.</li>
                                <li><strong>Shorthand Optimization:</strong> Converting <code>margin: 10px 10px 10px 10px;</code> to <code>margin: 10px;</code>.</li>
                                <li><strong>Color Compaction:</strong> Converting <code>#ffffff</code> to <code>#fff</code>.</li>
                            </ul>
                            <p>By implementing these changes, file sizes can often be reduced by 30% to 50%. On a high-traffic website, this bandwidth saving is massive.</p>
                        </section>

                        <section id="beautification" className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-4">3. The Importance of Beautification (Formatting)</h3>
                            <p>While minification is for production, beautification is for development. Often, developers inherit legacy projects where the source code is lost, and only the minified assets remain. Trying to debug a single line of CSS that is 50,000 characters long is impossible.</p>
                            <p><strong>doodax.com</strong>'s beautifier reverses the entropy. It parses the minified string, builds an Abstract Syntax Tree (AST), and re-prints the code with proper indentation (2, 4, or 8 spaces) and line breaks. This restores readability, allowing developers to debug, edit, and understand the styles structure efficiently.</p>
                        </section>

                        <section id="seo-impact" className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-4">4. SEO & Core Web Vitals</h3>
                            <p>Google's Core Web Vitals (LCP, FID, CLS) are direct ranking factors. CSS is a <strong>render-blocking resource</strong>. This means the browser stops rendering the page until it has downloaded and parsed your CSS. </p>
                            <p>Large, unoptimized CSS files delay the <strong>First Contentful Paint (FCP)</strong>. By minifying your CSS, you accelerate the rendering path. Faster sites rank higher in Google search results, have lower bounce rates, and higher conversion rates. Using doodax.com is a direct investment in your site's SEO performance.</p>
                        </section>

                        <section id="how-it-works" className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-4">5. How doodax.com Works</h3>
                            <p>Our tool utilizes an advanced client-side parsing engine. When you paste your code:</p>
                            <ol className="list-decimal pl-6 space-y-2 my-4 text-gray-300">
                                <li><strong>Tokenization:</strong> The engine breaks your string into tokens (selectors, braces, values).</li>
                                <li><strong>Transformation:</strong> Based on your selection (Minify or Beautify), rules are applied to these tokens.</li>
                                <li><strong>Reconstruction:</strong> The modified tokens are joined back into a string and displayed in the output panel.</li>
                            </ol>
                            <p>This happens in milliseconds, thanks to the efficiency of modern JavaScript engines.</p>
                        </section>

                        <section id="faq" className="mb-12">
                            <h3 className="text-2xl font-bold text-white mb-6">9. Frequently Asked Questions (FAQ)</h3>
                            <div className="space-y-4">
                                <FaqItem question="Will minifying CSS break my layout?">
                                    No. A correctly implemented minifier (like ours) only removes characters that are syntactically irrelevant to the browser. Your layout, colors, and fonts will remain exactly the same.
                                </FaqItem>
                                <FaqItem question="Can I undo minification?">
                                    Yes and No. You can use our "Beautify" tool to make the code readable again with proper indentation. However, original comments and specific variable names (if mangled by more aggressive tools, though we don't mangle names) cannot be recovered if they were deleted.
                                </FaqItem>
                                <FaqItem question="Is this tool free for commercial use?">
                                    Yes, doodax.com is completely free for both personal and commercial projects. There are no API limits or hidden costs.
                                </FaqItem>
                                <FaqItem question="How does this improve my Google PageSpeed score?">
                                    Minifying CSS reduces the "payload size" and "script execution time". Google PageSpeed Insights specifically recommends "Minify CSS" as a top optimization. This tool directly solves that warning.
                                </FaqItem>
                                <FaqItem question="Is my code sent to a server?">
                                    No. We are a privacy-first tool. All processing happens in your browser's memory. We do not store, save, or transmit your code.
                                </FaqItem>
                            </div>
                        </section>

                         <div className="mt-12 p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl border border-white/10 text-center">
                            <h4 className="text-2xl font-bold text-white mb-3">Ready to optimize your workflow?</h4>
                            <p className="text-gray-300 mb-6">Join thousands of developers who trust doodax.com for their daily CSS tasks.</p>
                            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-lg transition-colors">
                                Start Optimizing Now
                            </button>
                        </div>
                    </div>
                </div>

                {/* Gradient Overlay for collapsed state */}
                {!isExpanded && (
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d121f] via-[#0d121f]/90 to-transparent pointer-events-none flex items-end justify-center pb-8">
                    </div>
                )}
            </div>

            {/* Read More Button */}
            <div className="text-center mt-4 relative z-10">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="group inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-white transition-all duration-300 bg-white/10 border border-white/20 rounded-full hover:bg-blue-600 hover:border-blue-500 backdrop-blur-md hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
                >
                    {isExpanded ? 'Read Less' : 'Read Full Guide'}
                    <svg 
                        className={`w-4 h-4 ml-2 transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'animate-bounce'}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default SeoArticle;