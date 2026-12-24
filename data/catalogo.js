/* ============================================================
   VINOS UNIÓN — CATÁLOGO CENTRALIZADO (Fuente única de verdad)
   ============================================================ */

window.VINOS_DATA = {
    productos: [
        // VINOS 750ML
        {
            id: 'vino-jerez-750',
            category: 'vinos',
            categoryLabel: 'Vinos Artesanales',
            badge: 'Botella 750ml',
            name: 'Jerez',
            presentation: 'Botella 750ml',
            description: 'Esencia ancestral donde convergen el soplo salino, la solera y el destello áureo de una paciencia infinita.',
            image: 'plantillas_web_1/imagenes_web/botella_edit_jerez.png',
            retailPrice: 37000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 27000 },
                { min: 25, label: '25 o más unidades', price: 25000 },
                { min: 50, label: '50 o más unidades', price: 24000 }
            ]
        },
        {
            id: 'vino-abocado-750',
            category: 'vinos',
            categoryLabel: 'Vinos Artesanales',
            badge: 'Botella 750ml',
            name: 'Abocado',
            presentation: 'Botella 750ml',
            description: 'Sumérgete en la experiencia sensorial del Abocado, un elixir enológico que cautiva los sentidos con su profunda elegancia.',
            image: 'plantillas_web_1/imagenes_web/botella_edit_abocado.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 },
                { min: 50, label: '50 o más unidades', price: 21000 }
            ]
        },
        {
            id: 'vino-blanco-750',
            category: 'vinos',
            categoryLabel: 'Vinos Artesanales',
            badge: 'Botella 750ml',
            name: 'Blanco',
            presentation: 'Botella 750ml',
            description: 'La esencia suave y refinada de la uva Isabela se despliega como una sinfonía de elegancia en cada copa.',
            image: 'plantillas_web_1/imagenes_web/botella_edit_blanco.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 },
                { min: 50, label: '50 o más unidades', price: 21000 }
            ]
        },
        {
            id: 'vino-rose-750',
            category: 'vinos',
            categoryLabel: 'Vinos Artesanales',
            badge: 'Botella 750ml',
            name: 'Rose',
            presentation: 'Botella 750ml',
            description: 'Un homenaje al equilibrio entre la sofisticación visual y el deleite gustativo.',
            image: 'plantillas_web_1/imagenes_web/botella_edit_rosa.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 },
                { min: 50, label: '50 o más unidades', price: 21000 }
            ]
        },

        // CREMAS 750ML
        {
            id: 'crema-whisky-750',
            category: 'cremas',
            categoryLabel: 'Cremas Alcoholizadas',
            badge: 'Crema 750ml',
            name: 'Crema Whisky',
            presentation: 'Botella 750ml',
            description: 'Notas ahumadas y dulces que evocan la tradición del whisky, fusionadas con la suavidad artesanal de nuestra crema.',
            image: 'plantillas_web_1/imagenes_web/botella_crema/botella_suprema_1.png',
            retailPrice: 44000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 33000 },
                { min: 25, label: '25 o más unidades', price: 32000 },
                { min: 50, label: '50 o más unidades', price: 31000 }
            ]
        },
        {
            id: 'crema-uva-750',
            category: 'cremas',
            categoryLabel: 'Cremas Alcoholizadas',
            badge: 'Crema 750ml',
            name: 'Crema Uva',
            presentation: 'Botella 750ml',
            description: 'La esencia pura de la uva Isabela en formato crema: suave, dulce y con el carácter único de nuestros viñedos.',
            image: 'plantillas_web_1/imagenes_web/botella_crema/botella_suprema_2.png',
            retailPrice: 44000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 33000 },
                { min: 25, label: '25 o más unidades', price: 32000 },
                { min: 50, label: '50 o más unidades', price: 31000 }
            ]
        },
        {
            id: 'crema-sandia-750',
            category: 'cremas',
            categoryLabel: 'Cremas Alcoholizadas',
            badge: 'Crema 750ml',
            name: 'Crema Sandía',
            presentation: 'Botella 750ml',
            description: 'Frescura tropical en cada copa. Una crema vibrante con el sabor jugoso y refrescante de la sandía madura.',
            image: 'plantillas_web_1/imagenes_web/botella_crema/botella_suprema_3.png',
            retailPrice: 44000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 33000 },
                { min: 25, label: '25 o más unidades', price: 32000 },
                { min: 50, label: '50 o más unidades', price: 31000 }
            ]
        },
        {
            id: 'crema-maracuya-750',
            category: 'cremas',
            categoryLabel: 'Cremas Alcoholizadas',
            badge: 'Crema 750ml',
            name: 'Crema Maracuyá',
            presentation: 'Botella 750ml',
            description: 'La intensidad tropical del maracuyá en una crema exquisita: ácida, dulce y completamente irresistible.',
            image: 'plantillas_web_1/imagenes_web/botella_crema/botella_suprema_4.png',
            retailPrice: 44000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 33000 },
                { min: 25, label: '25 o más unidades', price: 32000 },
                { min: 50, label: '50 o más unidades', price: 31000 }
            ]
        },
        {
            id: 'crema-cafe-750',
            category: 'cremas',
            categoryLabel: 'Cremas Alcoholizadas',
            badge: 'Crema 750ml',
            name: 'Crema Café',
            presentation: 'Botella 750ml',
            description: 'El aroma del café colombiano en su expresión más elegante. Una crema profunda con el toque de la tradición cafetera.',
            image: 'plantillas_web_1/imagenes_web/botella_crema/botella_suprema_5.png',
            retailPrice: 44000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 33000 },
                { min: 25, label: '25 o más unidades', price: 32000 },
                { min: 50, label: '50 o más unidades', price: 31000 }
            ]
        },

        // SUPREMA 1200ML
        {
            id: 'suprema-jerez-1200',
            category: 'suprema',
            categoryLabel: 'Botellas Suprema',
            badge: 'Suprema 1200ml',
            name: 'Jerez Suprema',
            presentation: 'Suprema 1200ml',
            description: 'Esencia ancestral donde convergen el soplo salino, la solera y el destello áureo en formato Suprema.',
            image: 'plantillas_web_1/imagenes_web/Botella_suprema/botella_suprema_4.png',
            retailPrice: 65000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 50000 },
                { min: 12, label: '12 o más unidades', price: 49000 },
                { min: 25, label: '25 o más unidades', price: 43000 }
            ]
        },
        {
            id: 'suprema-abocado-1200',
            category: 'suprema',
            categoryLabel: 'Botellas Suprema',
            badge: 'Suprema 1200ml',
            name: 'Abocado Suprema',
            presentation: 'Suprema 1200ml',
            description: 'Elixir enológico de profunda elegancia en presentación Suprema de 1200ml para compartir.',
            image: 'plantillas_web_1/imagenes_web/Botella_suprema/botella_suprema_3.png',
            retailPrice: 60000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 45000 },
                { min: 12, label: '12 o más unidades', price: 44000 },
                { min: 25, label: '25 o más unidades', price: 38000 }
            ]
        },
        {
            id: 'suprema-blanco-1200',
            category: 'suprema',
            categoryLabel: 'Botellas Suprema',
            badge: 'Suprema 1200ml',
            name: 'Blanco Suprema',
            presentation: 'Suprema 1200ml',
            description: 'La elegancia del vino Blanco de uva Isabela en su versión más generosa para momentos especiales.',
            image: 'plantillas_web_1/imagenes_web/Botella_suprema/botella_suprema_2.png',
            retailPrice: 60000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 45000 },
                { min: 12, label: '12 o más unidades', price: 44000 },
                { min: 25, label: '25 o más unidades', price: 38000 }
            ]
        },
        {
            id: 'suprema-rose-1200',
            category: 'suprema',
            categoryLabel: 'Botellas Suprema',
            badge: 'Suprema 1200ml',
            name: 'Rose Suprema',
            presentation: 'Suprema 1200ml',
            description: 'El equilibrio entre sofisticación y deleite del vino Rosado en presentación Suprema.',
            image: 'plantillas_web_1/imagenes_web/Botella_suprema/botella_suprema_1.png',
            retailPrice: 60000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 45000 },
                { min: 12, label: '12 o más unidades', price: 44000 },
                { min: 25, label: '25 o más unidades', price: 38000 }
            ]
        },

        // GARRAFAS 1000ML
        {
            id: 'garrafa-jerez-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Jerez',
            presentation: 'Garrafa 1000ml',
            description: 'Ideal para rellenar y disfrutar tus botellas de otras presentaciones. Economía y tradición en cada gota.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_jerez.png',
            retailPrice: 27000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 21000 },
                { min: 25, label: '25 o más unidades', price: 20000 },
                { min: 50, label: '50 o más unidades', price: 19000 }
            ]
        },
        {
            id: 'garrafa-abocado-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Abocado',
            presentation: 'Garrafa 1000ml',
            description: 'Disfruta nuestras garrafas para rellenar tus botellas favoritas con todo el sabor artesanal.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_abocado.png',
            retailPrice: 24000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 18000 },
                { min: 25, label: '25 o más unidades', price: 17000 },
                { min: 50, label: '50 o más unidades', price: 16000 }
            ]
        },
        {
            id: 'garrafa-blanco-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Blanco',
            presentation: 'Garrafa 1000ml',
            description: 'Práctica presentación de 1000ml para disfrutar o recargar en casa.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_blanco.png',
            retailPrice: 24000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 18000 },
                { min: 25, label: '25 o más unidades', price: 17000 },
                { min: 50, label: '50 o más unidades', price: 16000 }
            ]
        },
        {
            id: 'garrafa-rose-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Rosado',
            presentation: 'Garrafa 1000ml',
            description: 'Todo el sabor de nuestro vino Rosado en formato económico de 1000ml.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_rose.png',
            retailPrice: 24000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 18000 },
                { min: 25, label: '25 o más unidades', price: 17000 },
                { min: 50, label: '50 o más unidades', price: 16000 }
            ]
        },
        {
            id: 'garrafa-whisky-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Whisky',
            presentation: 'Garrafa 1000ml',
            description: 'Nuestra crema de Whisky en garrafa de 1000ml para recargar o compartir.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_whisky.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 27000 },
                { min: 25, label: '25 o más unidades', price: 25000 },
                { min: 50, label: '50 o más unidades', price: 24000 }
            ]
        },
        {
            id: 'garrafa-uva-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Uva',
            presentation: 'Garrafa 1000ml',
            description: 'Crema de Uva Isabela en garrafa de 1000ml, práctica y rendidora.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_uva.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 27000 },
                { min: 25, label: '25 o más unidades', price: 25000 },
                { min: 50, label: '50 o más unidades', price: 24000 }
            ]
        },
        {
            id: 'garrafa-maracuya-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Maracuyá',
            presentation: 'Garrafa 1000ml',
            description: 'Crema tropical de Maracuyá en garrafa de 1000ml.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_maracuya.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 27000 },
                { min: 25, label: '25 o más unidades', price: 25000 },
                { min: 50, label: '50 o más unidades', price: 24000 }
            ]
        },
        {
            id: 'garrafa-sandia-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Sandía',
            presentation: 'Garrafa 1000ml',
            description: 'Crema refrescante de Sandía en presentación garrafa de 1000ml.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_sandia.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 27000 },
                { min: 25, label: '25 o más unidades', price: 25000 },
                { min: 50, label: '50 o más unidades', price: 24000 }
            ]
        },
        {
            id: 'garrafa-cafe-1000',
            category: 'garrafas',
            categoryLabel: 'Garrafas Recargables',
            badge: 'Garrafa 1000ml',
            name: 'Garrafa Café',
            presentation: 'Garrafa 1000ml',
            description: 'Crema de Café colombiano en presentación garrafa de 1000ml.',
            image: 'plantillas_web_1/imagenes_web/garrafas/garrafa_cafe.png',
            retailPrice: 34000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 27000 },
                { min: 25, label: '25 o más unidades', price: 25000 },
                { min: 50, label: '50 o más unidades', price: 24000 }
            ]
        },

        // MINI SUPREMA 300ML
        {
            id: 'minisuprema-whisky-300',
            category: 'minisuprema',
            categoryLabel: 'Mini Suprema Recargable',
            badge: 'Mini Suprema 300ml',
            name: 'Whisky Mini Suprema',
            presentation: 'Mini Suprema 300ml',
            description: 'Crema de Whisky en botella recargable de 300ml, ideal para regalar o llevar.',
            image: 'plantillas_web_1/imagenes_web/mini_suprema_cremas/minisuprema_whisky.png',
            retailPrice: 28000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 }
            ]
        },
        {
            id: 'minisuprema-uva-300',
            category: 'minisuprema',
            categoryLabel: 'Mini Suprema Recargable',
            badge: 'Mini Suprema 300ml',
            name: 'Uva Mini Suprema',
            presentation: 'Mini Suprema 300ml',
            description: 'El sabor auténtico de la uva Isabela en formato recargable de 300ml.',
            image: 'plantillas_web_1/imagenes_web/mini_suprema_cremas/minisuprema_uva.png',
            retailPrice: 28000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 }
            ]
        },
        {
            id: 'minisuprema-sandia-300',
            category: 'minisuprema',
            categoryLabel: 'Mini Suprema Recargable',
            badge: 'Mini Suprema 300ml',
            name: 'Sandía Mini Suprema',
            presentation: 'Mini Suprema 300ml',
            description: 'El refrescante sabor de sandía en presentación Mini Suprema recargable de 300ml.',
            image: 'plantillas_web_1/imagenes_web/mini_suprema_cremas/minisuprema_sandia.png',
            retailPrice: 28000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 }
            ]
        },
        {
            id: 'minisuprema-maracuya-300',
            category: 'minisuprema',
            categoryLabel: 'Mini Suprema Recargable',
            badge: 'Mini Suprema 300ml',
            name: 'Maracuyá Mini Suprema',
            presentation: 'Mini Suprema 300ml',
            description: 'La intensidad tropical del maracuyá en formato recargable de 300ml.',
            image: 'plantillas_web_1/imagenes_web/mini_suprema_cremas/minisuprema_maracuya.png',
            retailPrice: 28000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 }
            ]
        },
        {
            id: 'minisuprema-cafe-300',
            category: 'minisuprema',
            categoryLabel: 'Mini Suprema Recargable',
            badge: 'Mini Suprema 300ml',
            name: 'Café Mini Suprema',
            presentation: 'Mini Suprema 300ml',
            description: 'El aroma profundo del café colombiano en botella recargable de 300ml.',
            image: 'plantillas_web_1/imagenes_web/mini_suprema_cremas/minisuprema_cafe.png',
            retailPrice: 28000,
            wholesaleTiers: [
                { min: 6, label: '6 o más unidades', price: 23000 },
                { min: 25, label: '25 o más unidades', price: 22000 }
            ]
        },

        // MINIS 100ML
        {
            id: 'mini-jerez-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Jerez Mini',
            presentation: 'Mini 100ml',
            description: 'Tamaño ideal para degustar, regalar o sorprender con un detalle especial.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_jerez.png',
            retailPrice: 8500
        },
        {
            id: 'mini-abocado-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Abocado Mini',
            presentation: 'Mini 100ml',
            description: 'Perfecto para recordar momentos especiales en formato individual de 100ml.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_abocado.png',
            retailPrice: 8500
        },
        {
            id: 'mini-blanco-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Blanco Mini',
            presentation: 'Mini 100ml',
            description: 'Todo el carácter suave de nuestro Vino Blanco en botella mini de 100ml.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_blanco.png',
            retailPrice: 8500
        },
        {
            id: 'mini-rose-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Rose Mini',
            presentation: 'Mini 100ml',
            description: 'El detalle perfecto en formato de 100ml con la dulzura del vino Rosado.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_rose.png',
            retailPrice: 8500
        },
        {
            id: 'mini-whisky-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Whisky Mini',
            presentation: 'Mini 100ml',
            description: 'Crema de Whisky artesanal en presentación mini de 100ml.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_whisky.png',
            retailPrice: 10500
        },
        {
            id: 'mini-uva-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Uva Mini',
            presentation: 'Mini 100ml',
            description: 'Crema de Uva Isabela en botella mini de 100ml para degustar.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_uva.png',
            retailPrice: 10500
        },
        {
            id: 'mini-maracuya-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Maracuyá Mini',
            presentation: 'Mini 100ml',
            description: 'Crema de Maracuyá tropical en presentación mini de 100ml.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_maracuya.png',
            retailPrice: 10500
        },
        {
            id: 'mini-sandia-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Sandía Mini',
            presentation: 'Mini 100ml',
            description: 'Crema refrescante de Sandía en botella mini de 100ml.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_sandia.png',
            retailPrice: 10500
        },
        {
            id: 'mini-cafe-100',
            category: 'minis',
            categoryLabel: 'Botella Mini',
            badge: 'Mini 100ml',
            name: 'Café Mini',
            presentation: 'Mini 100ml',
            description: 'Crema de Café colombiano en presentación mini de 100ml.',
            image: 'plantillas_web_1/imagenes_web/minis/minis_cafe.png',
            retailPrice: 10500
        }
    ],

    anchetas: [
        {
            id: 'ancheta-baldecito',
            category: 'anchetas',
            categoryLabel: '9 mini botellas',
            badge: 'Más Popular',
            name: 'Baldecito de Amor',
            presentation: '9 mini botellas',
            description: 'Nuestra ancheta más popular. Un balde lleno de amor con 9 sabores diferentes de Vinos Unión para descubrir y compartir.',
            image: 'plantillas_web_1/imagenes_web/valdecito_de_amor/valdecito_de_amor_2.png',
            retailPrice: 90000,
            wholesaleTiers: [
                { min: 1, label: 'Precio distribuidor', price: 80000 }
            ]
        },
        {
            id: 'ancheta-costalito',
            category: 'anchetas',
            categoryLabel: 'Saco de fique + tarjeta',
            badge: 'Suprema 1200ml',
            name: 'Costalito de Amor',
            presentation: 'Suprema 1200ml en fique',
            description: 'Botella Suprema 1200ml envuelta en saco de fique con lazo elegante y tarjeta personalizada. Jerez disponible por $85.000.',
            image: 'plantillas_web_1/imagenes_web/anchetas/ancheta_4.png',
            retailPrice: 80000
        },
        {
            id: 'ancheta-abrazo',
            category: 'anchetas',
            categoryLabel: 'Fique + corazón grabado',
            badge: 'Botella 750ml',
            name: 'Abrazo Artesanal',
            presentation: '750ml en fique',
            description: 'Botella 750ml envuelta en fique amarrado con cabuya y corazón de madera grabado. En crema disponible por $60.000.',
            image: 'plantillas_web_1/imagenes_web/anchetas/ancheta_1.png',
            retailPrice: 50000
        },
        {
            id: 'ancheta-elegancia-roja',
            category: 'anchetas',
            categoryLabel: 'Tela roja + flores',
            badge: 'Botella 750ml',
            name: 'Elegancia Roja',
            presentation: '750ml decorada',
            description: 'Vestida en tela roja con flores naturales, ramas aromáticas, lazo satinado y corazón de madera grabado.',
            image: 'plantillas_web_1/imagenes_web/anchetas/ancheta_2.png',
            retailPrice: 55000
        },
        {
            id: 'ancheta-baldecito-amistad',
            category: 'anchetas',
            categoryLabel: 'Canasta de madera · 9 sabores',
            badge: 'Edición Especial',
            name: 'Baldecito Amor y Amistad',
            presentation: 'Canasta 9 mini botellas',
            description: 'Encantadora canasta de madera con asa llena de mini botellas en 9 sabores, lazo rosado y corazón de madera.',
            image: 'plantillas_web_1/imagenes_web/anchetas/ancheta_3.png',
            retailPrice: 100000
        }
    ]
};
