import React from 'react';
import frameworkImg from './a.jpg';

const Framework = () => {
    // Download handler function
    const handleDownload = async (fileType, datasetType, subset = null) => {
        try {
            // 构建文件路径
            let fileName = '';
            if (datasetType === 'positive' || datasetType === 'negative') {
                fileName = `${datasetType}_${subset}.${fileType}`;
            } else {
                // 对于子集数据
                fileName = `${datasetType}_${subset}.${fileType}`;
            }
            
            const filePath = `/data/${fileName}`;
            
            // 尝试从public/data文件夹获取文件
            const response = await fetch(filePath);
            
            if (response.ok) {
                // 如果文件存在，直接下载
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            } else {
                // 如果文件不存在，创建示例文件
                const content = `This is a sample ${fileType} file for ${datasetType}${subset ? ` subset ${subset}` : ''}`;
                const blob = new Blob([content], { type: 'text/plain' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            }
        } catch (error) {
            console.error('Download failed:', error);
            // 出错时创建示例文件
            const content = `This is a sample ${fileType} file for ${datasetType}${subset ? ` subset ${subset}` : ''}`;
            const blob = new Blob([content], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${datasetType}_${fileType}${subset ? `_subset${subset}` : ''}.${fileType}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }
    };

    return (
        <div className="content-section">
            <h1>项目技术架构</h1>
            <p className="project-description">
                本模型系统由BiLSTM模块、MHSA模块、CNN模块、对比学习模块、连接模块组成。BiLSTM模块用于提取RNA序列的上下文信息，MHSA模块用于提取RNA序列的上下文信息，CNN模块用于提取RNA序列的上下文信息，对比学习模块用于提取RNA序列的上下文信息，连接模块用于将BiLSTM模块、多头注意力模块、CNN模块、对比学习模块的输出连接起来，得到最终的RNA序列的上下文信息。
            </p>
            <img src={frameworkImg} alt="Framework" className="framework-img" />
            <div style={{ height: '20px' }}></div>
            <div className="framework-row">
                <div className="framework-section">
                    <h2>BiLSTM模块</h2>
                    <div className="tech-list">
                        <div className="tech-item">
                            <span className="tech-name">两个独立LSTM网络</span>
                            <span className="tech-desc">双向读取序列，丰富语义信息</span>
                        </div>
                    </div>
                </div>
                <div className="framework-section">
                    <h2>MHSA模块</h2>
                    <div className="tech-list">
                        <div className="tech-item">
                            <span className="tech-name">多头注意机制</span>
                            <span className="tech-desc">捕获序列中不同位置的依赖关系</span>
                        </div>
                    </div>
                </div>
                <div className="framework-section">
                    <h2>CNN模块</h2>
                    <div className="tech-list">
                        <div className="tech-item">
                            <span className="tech-name">SCPseDNC1</span>
                            <span className="tech-desc">局部特征提取与全局序列依赖</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="framework-row">
                <div className="framework-section" style={{width: '100%'}}>
                    <h2>对比学习模块</h2>
                    <div className="workflow-steps">
                        <div className="workflow-step">
                            <div className="tech-item">
                                <div className="step-content">
                                    <h3>数据输入</h3>
                                    <p>用户输入RNA序列及相关参数</p>
                                </div>
                            </div>
                        </div>
                        <div className="workflow-arrow">→</div>
                        <div className="workflow-step">
                            <div className="tech-item">
                                <div className="step-content">
                                    <h3>数据处理</h3>
                                    <p>数据经过BiLSTM模块、MHSA模块、CNN模块、对比学习模块处理后，得到RNA序列的特征向量</p>
                                </div>
                            </div>
                        </div>
                        <div className="workflow-arrow">→</div>
                        <div className="workflow-step">
                            <div className="tech-item">
                                <div className="step-content">
                                    <h3>交叉学习</h3>                                        
                                    <p>构建正样本对和负样本对，进行对比学习</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="framework-row">
                <div className="framework-section" style={{width: '100%'}}>
                    <h2>全连接模块</h2>
                    <div className="workflow-step">
                        <div className="tech-item">
                            <div className="step-content">
                                <h3>整合特征向量</h3>
                                <p>聚合关联关系，并设置一定的丢弃率，并完成最终的二分类</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{ height: '40px' }}></div>
            <div className="framework-row">
                <div className="framework-section" style={{width: '100%'}}>
                <div style={{ height: '10px' }}></div>
                <h1>关于数据集</h1>
                <div style={{ height: '5px' }}></div>
                    <div className="dataset-info">
                        <div className="dataset-item">
                            <div className="data-table-container">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>数据类型</th>
                                            <th>训练集</th>
                                            <th>测试集</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>阳性样本</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('txt', 'positive', 'train')}
                                                >
                                                    下载数据(txt)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('txt', 'positive', 'test')}
                                                >
                                                    下载数据(txt)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>阴性样本</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('txt', 'negative', 'train')}
                                                >
                                                    下载数据(txt)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('txt', 'negative', 'test')}
                                                >
                                                    下载数据(txt)
                                                </button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ height: '35px' }}></div>
                            <p>上述数据集分为训练集和测试集，二者样本比例为4:1，训练集和测试集均包含阳性样本和阴性样本。</p>
                        </div>
                    </div>
                    <div className="dataset-info">
                        <div className="dataset-item">
                            <div className="data-table-container">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>数据类型</th>
                                            <th>训练集</th>
                                            <th>测试集</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>1</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset1', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset1', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>2</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset2', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset2', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>3</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset3', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset3', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>4</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset4', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset4', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>5</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset5', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset5', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>6</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset6', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset6', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>7</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset7', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset7', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>8</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset8', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset8', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>9</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset9', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset9', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>10</td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset10', 'train')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                            <td>
                                                <button 
                                                    className="download-btn"
                                                    onClick={() => handleDownload('fa', 'subset10', 'test')}
                                                >
                                                    下载数据(fa)
                                                </button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ height: '35px' }}></div>
                            <p>上述数据集对训练集和测试集分别用10个平衡子集来确保公平性，每个子集在训练集和测试集中都包含相同数量的正样本和负样本。其中1-10分别表示训练集和测试集的10个平衡子集。</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Framework;