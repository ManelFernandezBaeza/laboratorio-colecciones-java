"""Junta los ficheros de src/ en un único index.html autocontenido.
Uso: python3 build.py"""
from pathlib import Path
S = Path(__file__).parent / 'src'
r = lambda n: (S / n).read_text(encoding='utf-8')
ejercicios = '\n'.join(r(n) for n in ['exercises.js', 'whatif.js', 'whatif2.js', 'whatif3.js', 'inicio.js',
                                      'cinetren.js', 'metodos.js', 'metodos_info.js', 'metodos_conceptos.js',
                                      'examen.js', 'examen_page.js'])
html = (r('shell.html').replace('/*ENGINE*/', r('engine_inline.js')).replace('/*EXERCISES*/', ejercicios)
        .replace('/*TEORIA*/', r('teoria.js')).replace('/*CA*/', r('ca.js')).replace('/*I18N*/', r('i18n.js')))
(Path(__file__).parent / 'index.html').write_text(html, encoding='utf-8')
print('index.html generado')
