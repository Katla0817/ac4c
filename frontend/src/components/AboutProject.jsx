import React from 'react';

const AboutProject = () => {
    return (
        <div>
            <div className="content-section">
                <h1>项目介绍</h1>
                <p className="project-description">
                    ac4C（N4 - 乙酰胞苷）是一种重要的 RNA 修饰形式，它调控病毒复制与致病性、参与癌症相关过程、维持翻译准确性、增强 RNA 稳定性。
                    因此，如何准确识别ac4C修饰位点至关重要，这支持了分子生物学的进一步研究，并指导了靶向疗法的开发。
                    然而现有的模型所需实验成本昂贵且所需实验量极大。为解决成本等问题并增强对ac4C的识别，我们提出了SNN-ac4C的深度学习模型。
                </p>
                <p className="project-description">
                    SNN-ac4C模型是一种基于对比学习的神经网络模型，可准确识别ac4C修饰位点。该模型集成了双路径结构，该结构结合了BiLSTM和多头自我注意，以捕获远程依赖和全局上下文。同时该模型使用CNN提取局部生物序列特征。模型使用的对比学习模块通过增加阳性和阴性样本之间的分离，进一步增强了ac4C和非ac4C站点的辨别能力。与现有模型相比，SNN-ac4C有着各方面显著优秀的表现，在基准数据集中达到84.60%的准确率和69.34%的MCC。
                </p>
            </div>
            <div style={{ height: '20px' }}></div>
            <div className="card-section">
                <div className="features-grid">
                    <h1>项目亮点</h1>
                    <div className="feature-card">
                        <div className="feature-title">✨引入嵌入增强对比学习</div>
                        <ul>
                            <li>提升模型处理复杂数据的能力</li>
                            <li>生成更具鉴别性的特征代表</li>
                        </ul>
                    </div>
                    <div className="feature-card">
                        <div className="feature-title">🤖集成最新的深度学习预测模型</div>
                        <ul>
                            <li>增强模型对位点的精准识别能力</li>
                        </ul>
                    </div>
                    <div className="feature-card">
                        <div className="feature-title">🧬不同数据集的模型稳健性</div>
                        <ul>
                            <li>更全面地反映真实生物学场景下的位点特征多样性</li>
                            <li>在不同的实验数据集中产生更稳定的性能</li>
                            <li>真实地反映模型在实际应用中的表现</li>
                        </ul>
                    </div>
                    <div className="feature-card">
                        <div className="feature-title">📊可视化展示预测结果，便于理解与后续研究</div>
                        <ul>
                            <li>提供直观易懂的预测结果展示</li>
                            <li>帮助研究人员快速理解模型预测结果</li>
                            <li>促进后续研究的深入分析</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutProject;