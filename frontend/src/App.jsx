import React, { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import AboutProject from './components/AboutProject';
import Framework from './components/Framework';
import PredictionSystem from './components/PredictionSystem';

function App() {
    const [activeSection, setActiveSection] = useState('about');
    const [showIntro, setShowIntro] = useState(true);
    const [titleInNav, setTitleInNav] = useState(false);

    useEffect(() => {
        // 开场动画
        const timer1 = setTimeout(() => {
            setTitleInNav(true);
        }, 3000);

        const timer2 = setTimeout(() => {
            setShowIntro(false);
        }, 4000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    const sections = {
        about: <AboutProject />,
        framework: <Framework />,
        predict: <PredictionSystem />
    };

    return (
        <div className="app-container">
            {showIntro && (
                <div className={`intro-overlay ${titleInNav ? 'slide-out' : ''}`}>
                    <div className="intro-content">
                        <h1 className="intro-title">
                            捕捉mRNA的隐藏标记：通过对比学习预测N4-乙酰胞苷的双路径网络
                        </h1>
                        <div className="intro-subtitle">
                            Capturing Hidden Marks in mRNA: Dual-Path Network for N4-Acetylcytidine Prediction via Contrastive Learning
                        </div>
                    </div>
                </div>
            )}
            
            <NavBar 
                activeSection={activeSection} 
                onSectionChange={setActiveSection}
                titleInNav={titleInNav}
            />
            <main className="main-content">
                <div className="content-section">
                    {sections[activeSection]}
                </div>
            </main>
        </div>
    );
}

export default App;