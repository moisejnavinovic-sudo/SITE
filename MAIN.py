# from flask import Flask, render_template
# app = Flask(__name__)
# @app.route('/')
# @app.route('/hello/<name>/')
# # def hello_name(name):
# #     return f'Привет, {name}'
#
# def hello_name(name = None):
#     if name is None:
#         return 'Доступ запрещён'
#     return f'Привет, {name.title()}'
#
# @app.route('/main/')
# def index():
#     return render_template('index.html')
#
#
#
# @app.route('/привет/')
# def hello_world():
#     return'Привет незнакомец!'
#
#
#
# @app.route('/bye/')
# def bye():
#     return 'Пока'
#
# @app.route('/goodbye/')
# def goodbye():
#     return "Хорошего дня'"
#
# @app.route('/mark/')
# def mark():
#     return 'Привет Марк'
#
# @app.route('/dan/')
# def dan():
#     return 'Привет Дэн'
#
# @app.route('/number/<number>/')
# def say_number(number):
#     return f'Ты выбрал число {number}'
#
#
#
#
#
# if __name__ == '__main__':
#     app.run()
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return 'Привет незнакомец'

@app.route('/bye/')
def bye():
    return 'Have a good day'

@app.route('/hello/')
def hey():
    return 'How is it going'

@app.route('/arvo/')
def arvo():
    return 'You are a little ripper'

@app.route('/good day/')
@app.route('/good arvo/')
@app.route('/cobber/')
def cobber():
    return 'Hi mate'

@app.route('/dan/')
def dan():
    return 'Hello Dan'

@app.route('/mark/')
def mark():
    return 'Hello Mark'

@app.route('/how are you/')
def how():
    return 'Всё на позитиве'

# @app.route('/<name>/')
# def name(name):
#     return f'Good day {name}'
# @app.route('/<name>/')
# def name(name):
#     return f' Как поживаешь? {name}'

@app.route('/')
@app.route('/<name>/')
def hello_name(name = None):
    if name is None:
        return 'Доступ запрещён'
    return f'Привет, {name.title()}'




if __name__ == '__main__':
    app.run()