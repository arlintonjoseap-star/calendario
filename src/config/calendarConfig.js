// ✏️ ARCHIVO PARA EDITAR. Cambia textos y regalos, haz commit en GitHub y Vercel redespliega solo.
// IMPORTANTE: no cambies el `id` de un regalo ya entregado; el progreso guardado se enlaza por id.
// Puedes editar título, descripción, emoji, categoría y pista cuando quieras.

export const config = {
  titulo: 'Calendario de Adviento 🎄',
  mensaje:
    'Para ti ✨\nCada día de diciembre hay una sorpresa esperándote.\nAbre una casilla, descubre tu regalo y recuerda cuánto te quiero. ❤️',
  year: 2026,                    // Año del calendario (zona horaria America/Bogota)
  mostrarNombresRestantes: true, // true = ver los regalos que faltan; false = solo pistas
  pin: '1234',                   // PIN del panel de administración (cámbialo)
  gifts: [
    { id: 1, titulo: 'Chocolates artesanales', descripcion: 'Una cajita de chocolates para consentirte.', emoji: '🍫', categoria: 'Dulces', pista: 'Se derrite en la boca' },
    { id: 2, titulo: 'Brownie con helado', descripcion: 'Brownie tibio con una bola de helado, a elegir tú.', emoji: '🍨', categoria: 'Postres', pista: 'Caliente y frío a la vez' },
    { id: 3, titulo: 'Galletas recién horneadas', descripcion: 'Las horneamos juntos y nos las comemos tibias.', emoji: '🍪', categoria: 'Postres', pista: 'Huele a horno' },
    { id: 4, titulo: 'Tu café favorito', descripcion: 'Un café del lugar que más te gusta, invito yo.', emoji: '☕', categoria: 'Comida', pista: 'Te despierta' },
    { id: 5, titulo: 'Cena en casa', descripcion: 'Yo cocino tu plato preferido. Tú solo disfrutas.', emoji: '🍝', categoria: 'Comida', pista: 'Mesa para dos' },
    { id: 6, titulo: 'Noche de pelis', descripcion: 'Maratón con cobija, crispetas y tú eliges las películas.', emoji: '🎬', categoria: 'Planes', pista: 'Luces apagadas' },
    { id: 7, titulo: 'Carta escrita a mano', descripcion: 'Una carta con las razones por las que te quiero.', emoji: '💌', categoria: 'Detalles', pista: 'Tinta y corazón' },
    { id: 8, titulo: 'Flores del día', descripcion: 'Un ramo pequeño, solo porque sí.', emoji: '💐', categoria: 'Detalles', pista: 'Huelen bonito' },
    { id: 9, titulo: 'Masaje de 20 minutos', descripcion: 'Relax total, sin prisa y sin celular.', emoji: '💆', categoria: 'Planes', pista: 'Manos mágicas' },
    { id: 10, titulo: 'Helado de tu sabor', descripcion: 'Salimos por un helado, el sabor que quieras.', emoji: '🍦', categoria: 'Dulces', pista: 'Frío y dulce' },
    { id: 11, titulo: 'Picnic al atardecer', descripcion: 'Manta, snacks y una vista bonita.', emoji: '🧺', categoria: 'Planes', pista: 'Aire libre' },
    { id: 12, titulo: 'Playlist para ti', descripcion: 'Una lista de canciones que me recuerdan a ti.', emoji: '🎧', categoria: 'Detalles', pista: 'Para escuchar' },
    { id: 13, titulo: 'Desayuno en la cama', descripcion: 'Desayuno sorpresa, sin levantarte.', emoji: '🥞', categoria: 'Comida', pista: 'Mañana tranquila' },
    { id: 14, titulo: 'Cupón: elige la peli', descripcion: 'Cupón válido para decidir la película, sin discutir.', emoji: '🎟️', categoria: 'Detalles', pista: 'Papel con poder' },
    { id: 15, titulo: 'Tarde de juegos', descripcion: 'Juegos de mesa o videojuegos, con premio para quien gane.', emoji: '🎲', categoria: 'Planes', pista: 'Competencia amistosa' },
    { id: 16, titulo: 'Pizza a tu gusto', descripcion: 'Pizza con los ingredientes que tú escojas.', emoji: '🍕', categoria: 'Comida', pista: 'Se comparte' },
    { id: 17, titulo: 'Fotos impresas', descripcion: 'Un par de fotos nuestras impresas para tu cuarto.', emoji: '📸', categoria: 'Detalles', pista: 'Recuerdos' },
    { id: 18, titulo: 'Caminata y chocolate caliente', descripcion: 'Paseo por donde quieras y chocolate caliente al final.', emoji: '🚶', categoria: 'Planes', pista: 'Pasos y calorcito' },
    { id: 19, titulo: 'Cheesecake', descripcion: 'Un cheesecake entero, o tu postre favorito.', emoji: '🍰', categoria: 'Postres', pista: 'Con porciones' },
    { id: 20, titulo: 'Vela aromática', descripcion: 'Una vela con tu aroma favorito.', emoji: '🕯️', categoria: 'Detalles', pista: 'Luz suave' },
    { id: 21, titulo: 'Día sin tareas', descripcion: 'Hoy me encargo de lo que te toque hacer.', emoji: '🛋️', categoria: 'Planes', pista: 'Descanso' },
    { id: 22, titulo: 'Caja de bombones', descripcion: 'Bombones surtidos para ir probando.', emoji: '🍬', categoria: 'Dulces', pista: 'Una sorpresa en cada uno' },
    { id: 23, titulo: 'Cena fuera', descripcion: 'Salimos a cenar al restaurante que elijas.', emoji: '🍽️', categoria: 'Comida', pista: 'Arreglarse un poco' },
    { id: 24, titulo: 'Regalo final de Navidad', descripcion: 'El gran detalle de cierre. ¡Feliz Navidad! 🎄', emoji: '🎁', categoria: 'Detalles', pista: 'El más esperado' }
  ]
}
