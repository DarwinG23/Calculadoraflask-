from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    """Renderiza la página principal de la calculadora"""
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    """Endpoint para realizar los cálculos"""
    try:
        data = request.get_json()
        num1 = float(data.get('num1', 0))
        num2 = float(data.get('num2', 0))
        operation = data.get('operation', '').strip()

        if operation == '+':
            result = num1 + num2
        elif operation == '-':
            result = num1 - num2
        elif operation == '*':
            result = num1 * num2
        elif operation == '/':
            if num2 == 0:
                return jsonify({'success': False, 'error': 'No se puede dividir por cero'}), 400
            result = num1 / num2
        else:
            return jsonify({'success': False, 'error': 'Operación no válida'}), 400

        return jsonify({
            'success': True,
            'result': result,
            'expression': f"{num1} {operation} {num2}"
        })
    
    except ValueError:
        return jsonify({'success': False, 'error': 'Por favor ingrese números válidos'}), 400
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

