const btn = document.getElementById('surpriseBtn');
const surpriseDiv = document.getElementById('surpriseMessage');
const lyricText = document.getElementById('lyricText');

// Frases icónicas de One Direction
const lyrics = [
    '"¿Alguna vez te vuelve loca lo rápido que cambia la noche?" 🌙',
    '"Tú y yo tenemos mucha historia." 📖',
    '"Nadie nos puede separar, ni siquiera los dioses de arriba." ✨',
    '"Si pudiera volar, volvería directo a casa, hacia ti." ❤️',
    '"Todo lo que soy, todo lo que hago, es por ti." 🥰',
    '"Eres tú, siempre has sido tú." 🌹'
];

btn.addEventListener('click', () => {
    // Selecciona una frase al azar
    const randomLyric = lyrics[Math.floor(Math.random() * lyrics.length)];
    
    // Muestra la frase en pantalla
    lyricText.textContent = randomLyric;
    
    // Muestra el contenedor con la animación CSS
    surpriseDiv.classList.remove('hidden');
    surpriseDiv.classList.add('show');
    
    // Cambia el texto del botón
    btn.textContent = "¡Toca para otra frase!";
});