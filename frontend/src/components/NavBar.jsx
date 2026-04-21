import React from 'react';

const navItems = [
    { id: 'about', label: '项目介绍' },
    { id: 'framework', label: '技术架构' },
    { id: 'predict', label: '预测系统' },
];

const NavBar = ({ activeSection, onSectionChange, titleInNav }) => (
    <nav className="sidebar-nav">
        <div className="nav-header">
            <div className={`nav-title-container ${titleInNav ? 'title-visible' : ''}`}>
                <h1 className="nav-title">
                    捕捉mRNA的隐藏标记：通过对比学习预测N4-乙酰胞苷的双路径网络
                </h1>
                <div className="nav-subtitle">
                    Capturing Hidden Marks in mRNA: Dual-Path Network for N4-Acetylcytidine Prediction via Contrastive Learning
                </div>
            </div>
        </div>
        <ul className="nav-list">
            {navItems.map((item) => (
                <li key={item.id} className="nav-item">
                    <button 
                        className={`nav-button ${activeSection === item.id ? 'active' : ''}`}
                        onClick={() => onSectionChange(item.id)}
                    >
                        <span className="nav-label">{item.label}</span>
                    </button>
                </li>
            ))}
        </ul>
    </nav>
);

export default NavBar; 