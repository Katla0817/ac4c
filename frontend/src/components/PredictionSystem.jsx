import React, { useState } from 'react';

const PredictionSystem = () => {
    const [snnSeq, setSnnSeq] = useState('');
    const [snnResult, setSnnResult] = useState(null);
    const [snnLoading, setSnnLoading] = useState(false);
    const [snnError, setSnnError] = useState(null);

    // API基础URL：
    // - 生产环境默认同域（/api），由Nginx反向代理
    // - 本地开发（localhost）默认走后端5000端口
    // - 可通过 REACT_APP_API_URL 显式覆盖
    const ENV_API_BASE = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '');
    const isLocalDev = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const API_BASE_URL = ENV_API_BASE || (isLocalDev ? 'http://localhost:5000' : '');

    const handleSnnPredict = async () => {
        if (!snnSeq) {
            setSnnError('请填写RNA序列');
            return;
        }
        setSnnLoading(true);
        setSnnError(null);
        setSnnResult(null);
        try {
            const apiUrl = API_BASE_URL ? `${API_BASE_URL}/api/predict` : '/api/predict';
            const res = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sequence: snnSeq })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.error) {
                setSnnError(data.error || `请求失败（HTTP ${res.status}）`);
            } else {
                setSnnResult(data);
            }
        } catch (e) {
            setSnnError('请求失败，请检查网络连接');
        } finally {
            setSnnLoading(false);
        }
    };

    return (
        <div className="content-section">
            <h1>欢迎使用我们的ac4C位点预测系统</h1>
            <div style={{ height: '20px' }}></div>
            <p className="project-description">
                如果您想预测您的RNA序列是否存在ac4C位点，请输入RNA序列，我们将运用预测模型来帮助您进行分析，希望能为您的科研提供强有力的支持。
                预测概率越高，模型越确信其判断。
            </p>
            <div style={{ height: '20px' }}></div>
            <div className="prediction-form">
                <div className="form-group">
                    <label className="form-label">RNA序列</label>
                    <input
                        type="text"
                        value={snnSeq}
                        onChange={e => setSnnSeq(e.target.value)}
                        placeholder="如：AUGCUUACGGAU..."
                        className="form-input"
                    />
                </div>
                <button
                    onClick={handleSnnPredict}
                    disabled={snnLoading}
                    className="predict-button"
                >
                    {snnLoading ? '分析中...' : 'SNN 预测'}
                </button>
                {snnError && <div className="error-message">{snnError}</div>}
                {snnResult && (
                    <div className="result-section">
                        <h3>预测结果</h3>
                        <p className="result-message">
                            分类结果：{snnResult.label === 1 ? '正类（ac4C位点）' : '负类（非ac4C位点）'}<br />
                            概率：{snnResult.probability}%
                        </p>
                    </div>
                )}
            </div>
            <div style={{ height: '70px' }}></div>
            <div className="contact-info">
                <h2>联系我们</h2>
                <p>感谢您使用我们的预测系统，如果您有任何问题或建议，请随时联系我们。</p>
                <p>电子邮件：1739209610@qq.com</p>
                <p>欢迎与我们联系，共同探讨技术合作与学术交流。</p>
            </div>
            <div style={{ height: '20px' }}></div>
        </div>
    );
};

export default PredictionSystem;