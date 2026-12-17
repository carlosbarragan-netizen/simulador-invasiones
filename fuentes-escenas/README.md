# Fuentes de las escenas de decisión (Proyecto Segunda Parte)

`desembarco3d.html` y `riachuelo3d.html` se arman uniendo estas piezas con el motor 3D del Museo:

- `shell2.html`: la página (textos de inicio, pregunta, finales y botones).
- `ct_head.js` y `ct_mid.js`: personajes, jinetes con las riendas, botes, agua, cielo y humo (comunes).
- `cb.js`: lógica común: mirar → decidir → ver la consecuencia; arresto del jinete; realidad virtual.
- `ch_quilmes.js` y `ch_riachuelo.js`: cada capítulo (paisaje, pregunta, opciones y animaciones).

Para un capítulo nuevo se escribe un `ch_*.js` con el mismo formato.
