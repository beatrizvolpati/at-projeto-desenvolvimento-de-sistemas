// Configuração do Tailwind (cores e fontes da marca)
tailwind.config = {
    theme: {
        extend: {
            colors: {
                aura: {
                    rose: '#E8C5C8',       // Rose Gold Suave
                    gold: '#D4A373',       // Rose Gold Dourado / Accent
                    nude: '#FDF8F5',       // Fundo Nude Claro
                    sand: '#F4ECE6',       // Areia Suave / Cards
                    deep: '#2D2325',       // Vinho/Grafite Profundo para Textos
                    blush: '#F3D2C1',      // Blush Rosado
                    muted: '#8C7A6B'       // Texto Secundário
                }
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            }
        }
    }
}
