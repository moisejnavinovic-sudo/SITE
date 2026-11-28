# from flask import Flask
#
# app = Flask(__name__)
#
# @app.route('/')
# def hello():
#     return 'Привет Незнакомец'
#
# @app.route('/Mark/')
# def mark_name():
#     return 'Привет Марк'
#
# @app.route('/Dan/')
# def dan_name():
#     return 'Привет Дэн'
#
# @app.route('/bye/')
# def bye():
#     return 'Пока'
#
# @app.route('/goodbay/')
# def goodbay():
#     return 'Хорошего дня'

# @app.route('/<number>/')
# def say_number(number):
#     return f'Ты выбрал число {number}'

# @app.route('/<name>/')
# def hello_name(name):
#     return f'Привет {name}'
# @app.route('/<name>/')
# def hello_name(name):
#     return f' Привет {name}'
# @app.route('/<name>/')
# def hello_name_name(name):
#     return f' Привет {name}'
# @app.route('/<name>/')
# def hello_name(name):
#     return f' Привет {name}'
# @app.route('/<name>/')
# def hello_name(name):
#     return f' Привет {name}'
#
#
# if __name__ == '__main__':
#     from flask import Flask
#
#     app = Flask(__name__)
#
#
#     @app.route('/')
#     def hello_world():
#         return 'Привет незнакомец.Введи что ты ищешь'
#
#
#     @app.route('/healf/')
#     def food():
#         return 'Ведёшь здоровый образ жизни? Тогда тебе сюда'
#
#
#     @app.route('/satisfactory/')
#     def game():
#         return 'Игра для тех кто хочет шевелить мозгами'
#
#
#     @app.route('/Голос монстра/')
#     def movie():
#         return ('Отличный фильм,рекомендую')
#
#
#     @app.route('/<name>/')
#     def hello_namae(name):
#         return f' Привет {name}'
#
#
#     if __name__ == '__main__':
#         app.run()
from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')

def hello():
    return 'Введи название  игры'


@app.route('/<answer>/')
def info_answer(answer):
    if answer == 'Satisfactory':
        return render_template('satisfactory.html')

    elif answer ==  'Spacemarine':
        return render_template('spacemarine.html')

    else:
        return 'Вы товарисч сами не знаете что хотите'

@app.route('/blog/')
def blog():
    return render_template('blog.html')




# @app.route('/<name>/')
# def name(name):
#     return f' Привет {name}'

# @app.route('/hello/')
# def hey():
#     return 'Good Arvo'
#
# @app.route('/cobber/')
# def cobber():
#     return 'How is it going mate'

# @app.route('/<name>/')
# def name(name):
#     return f' Good arvo mate {name}'

# @app.route('/ben/')
# def ben():
#     return 'Good day Ben'

# @app.route('/Голос_монстра/')
# def voise():
#     return 'Отличный фильм об думах'

# @app.route('/')
# @app.route('/hello/')
# @app.route('/Привет/')
# @app.route('/hey/')
# def hello():
#     return 'Good Day mate'



if __name__ == '__main__':
    app.run()

