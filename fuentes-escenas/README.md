# Fuentes de las escenas de decisión (Proyecto Segunda Parte)

`desembarco3d.html` y `riachuelo3d.html` se arman uniendo estas piezas con el motor 3D del Museo:

- `shell2.html`: la página (textos de inicio, pregunta, finales y botones).
- `ct_head.js` y `ct_mid.js`: personajes, jinetes con las riendas, botes, agua, cielo y humo (comunes).
- `cb.js`: lógica común: mirar → decidir → ver la consecuencia; arresto.
- `cb_vr.js`: realidad virtual con lo acordado en el instructivo (altura 1,60 m, palancas, paneles al costado, gatillo, menú B/Y).
- `cb_grp.js`: modo en grupo (Guiado, Equipo y Libre), con jugadores visibles y su nombre.
- `fw_world.js` y `fw_people.js`: el Fuerte, la plaza y su gente, tomados de la escena del Fuerte.
- `ch_quilmes.js`, `ch_riachuelo.js` y `ch_sobremonte.js`: cada capítulo (paisaje, pregunta, opciones y animaciones).

Para un capítulo nuevo se escribe un `ch_*.js` con el mismo formato.

Las páginas `*-prueba.html` son las versiones en prueba antes de pasar a las definitivas (`SUF=-prueba python3 build.py`).
