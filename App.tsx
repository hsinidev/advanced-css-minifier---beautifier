import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import EditorPanel from './components/EditorPanel';
import ControlPanel from './components/ControlPanel';
import SeoArticle from './components/SeoArticle';
import { beautifyCss, minifyCss } from './services/cssProcessor';

const App: React.FC = () => {
    const [inputCss, setInputCss] = useState<string>('');
    const [outputCss, setOutputCss] = useState<string>('');
    const [indent, setIndent] = useState<string>('2');
    const [autoUpdate, setAutoUpdate] = useState<boolean>(false);
    const [lastAction, setLastAction] = useState<'minify' | 'beautify' | null>(null);

    const processCss = useCallback(() => {
        if (!inputCss) {
            setOutputCss('');
            return;
        }
        if (lastAction === 'minify') {
            setOutputCss(minifyCss(inputCss));
        } else if (lastAction === 'beautify') {
            const indentSize = parseInt(indent, 10);
            setOutputCss(beautifyCss(inputCss, indentSize));
        }
    }, [inputCss, indent, lastAction]);

    useEffect(() => {
        if (autoUpdate) {
            const timer = setTimeout(() => {
                processCss();
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [inputCss, autoUpdate, processCss]);

    const handleMinify = () => {
        setLastAction('minify');
        setOutputCss(minifyCss(inputCss));
    };

    const handleBeautify = () => {
        setLastAction('beautify');
        const indentSize = parseInt(indent, 10);
        setOutputCss(beautifyCss(inputCss, indentSize));
    };
    
    const placeholderCss = `/* Paste your CSS here */\n\nbody {\n  font-family: 'Arial', sans-serif;\n  line-height: 1.6;\n  background-color: #f0f2f5;\n}\n\na:hover {\n  color: #0056b3; text-decoration: underline;\n}\n`;

    return (
        <div className="flex flex-col min-h-screen relative">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-16 relative z-10">
                <div className="max-w-7xl mx-auto bg-gray-900/40 backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-2xl border border-white/10 ring-1 ring-white/5">
                    <div className="text-center mb-12">
                        <div className="inline-block mb-3 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                            Free Online Tool
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 tracking-tight drop-shadow-sm mb-6">
                            Advanced CSS Minifier
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
                            Optimize your stylesheets for peak performance. Minify to reduce load times or beautify for cleaner code. <span className="text-white font-medium">Privacy-first, secure, and fast.</span>
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-6 items-stretch mb-16">
                        <EditorPanel 
                            title="Input CSS"
                            value={inputCss}
                            onChange={setInputCss}
                            placeholder={placeholderCss}
                        />
                        <ControlPanel
                            onBeautify={handleBeautify}
                            onMinify={handleMinify}
                            outputCss={outputCss}
                            indent={indent}
                            setIndent={setIndent}
                            autoUpdate={autoUpdate}
                            setAutoUpdate={setAutoUpdate}
                        />
                        <EditorPanel 
                            title="Output CSS"
                            value={outputCss}
                            readOnly={true}
                            placeholder="Processed result will appear here..."
                        />
                    </div>

                    <div className="border-t border-white/10 pt-10">
                         <SeoArticle />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;