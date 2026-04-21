from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
from snn import MyModel, rna_to_token
import sys
import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.append(os.path.join(BASE_DIR, 'feature_script'))
from feature_script import PseFeature, check_parameters, sequence_read_save

app = Flask(__name__)
CORS(app)

device = torch.device('cpu')

model = MyModel(5)
MODEL_PATH = os.path.join(BASE_DIR, 'model', 'resnet', 'snn.pth')
model.load_state_dict(torch.load(MODEL_PATH, map_location=device), strict=False)
model = model.to(device)
model.eval()

# 封装单序列特征提取函数
def extract_feature_vector(seq):
    fastas = [["query", seq.replace('U', 'T')]]
    my_property_name, my_property_value, lamada_value, weight, kmer = PseFeature.check_Pse_arguments(
        fastas, "SCPseDNC", "DNA", 0.1, 2, 5)
    encodings = PseFeature.make_SCPseDNC_vector(fastas, my_property_name, my_property_value, lamada_value, weight)
    # encodings[1]为特征（encodings[0]是header）
    feature = encodings[1][1:]
    # 转为float
    feature = [float(x) for x in feature]
    return feature

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.json
    if not data or 'sequence' not in data:
        return jsonify({'error': '缺少输入字段'}), 400
    
    seq = data['sequence'].upper().replace('U', 'T')
    
    # 验证序列格式
    valid_chars = set('ATCGU')
    if not all(char in valid_chars for char in seq):
        return jsonify({'error': '序列包含无效字符，请只输入A、T、C、G、U'}), 400
    
    try:
        sc = extract_feature_vector(seq)
        tokens = torch.tensor([rna_to_token(seq)]).to(device)
        scs = torch.tensor([sc]).to(device)
        with torch.no_grad():
            outputs = model.trainModel(tokens.long(), scs)
            prob_pos = outputs[0, 1].item()
            prob_neg = outputs[0, 0].item()
            label = int(prob_pos > 0.5)
            prob = prob_pos if label == 1 else prob_neg
            
        print('tokens:', tokens)
        print('sc:', sc)
        print('outputs:', outputs)
        print('prob_pos:', prob_pos, 'prob_neg:', prob_neg, 'label:', label)

        return jsonify({
            'probability': round(prob * 100, 2),
            'label': label,
            'message': '预测成功',
            'sequence': seq
        })
    except Exception as e:
        return jsonify({'error': f'预测过程中出现错误: {str(e)}'}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'API服务正常运行'})

@app.route('/', methods=['GET'])
def index():
    return jsonify({
        'message': 'RNA ac4C预测API服务',
        'version': '1.0.0',
        'endpoints': {
            'predict': '/api/predict',
            'health': '/api/health'
        }
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False) 