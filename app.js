const readline = require('readline-sync');
const { productos } = require('./data/productos');
const { 
    agregarAlCarrito, 
    verCarrito, 
    calcularTotales, 
    generarTicket, 
    buscarProducto,
    generarReportes,
    vaciarCarrito,
    eliminarDelCarrito
} = require('./services/ventas');

let carrito = [];

function mostrarMenu() {
    console.log('\n╔══════════════════════════════╗');
    console.log('║     PANADERÍA DELICIA        ║');
    console.log('╚══════════════════════════════╝');
    console.log('1. Registrar venta');
    console.log('2. Listar productos');
    console.log('3. Buscar producto');
    console.log('4. Ver carrito');
    console.log('5. Calcular total');
    console.log('6. Generar ticket');
    console.log('7. Reportes');
    console.log('8. Vaciar carrito');
    console.log('9. Eliminar producto del carrito');
    console.log('0. Salir');
    console.log('──────────────────────────────');
}

function listarProductos() {
    console.log('\n📦 CATÁLOGO DE PRODUCTOS:');
    console.log('──────────────────────────────');
    productos.forEach(producto => {
        console.log(`${producto.id}. ${producto.nombre} - S/${producto.precio.toFixed(2)} (${producto.categoria})`);
    });
}

function registrarVenta() {
    console.log('\n🛒 REGISTRAR VENTA');
    
    while (true) {
        listarProductos();
        
        const productoInput = readline.question('\nProducto (nombre o ID): ');
        const cantidad = parseFloat(readline.question('Cantidad: '));

        if (isNaN(cantidad) || cantidad <= 0) {
            console.log('❌ Cantidad inválida');
            continue;
        }

        const resultado = agregarAlCarrito(carrito, productoInput, cantidad, productos);
        
        if (resultado.exito) {
            console.log(`✅ ${resultado.mensaje}`);
        } else {
            console.log(`❌ ${resultado.mensaje}`);
        }

        const continuar = readline.question('\n¿Agregar otro producto? (s/n): ');
        if (continuar.toLowerCase() !== 's') {
            break;
        }
    }
}

function main() {
    console.log('Bienvenido al sistema Delicia 🍞');
    
    while (true) {
        mostrarMenu();
        const opcion = readline.question('\nSeleccione una opción: ');

        switch (opcion) {
            case '1':
                registrarVenta();
                break;
                
            case '2':
                listarProductos();
                break;
                
            case '3':
                const nombreBuscar = readline.question('Producto a buscar: ');
                buscarProducto(nombreBuscar, productos);
                break;
                
            case '4':
                verCarrito(carrito);
                break;
                
            case '5':
                calcularTotales(carrito);
                break;
                
            case '6':
                generarTicket(carrito);
                break;
                
            case '7':
                generarReportes(carrito, productos);
                break;
                
            case '8':
                carrito = vaciarCarrito();
                break;
                
            case '9':
                const productoEliminar = readline.question('Producto a eliminar (nombre o ID): ');
                carrito = eliminarDelCarrito(carrito, productoEliminar);
                break;
                
            case '0':
                console.log('¡Hasta pronto! 👋');
                return;
                
            default:
                console.log('❌ Opción no válida');
        }
        
        readline.question('\nPresione Enter para continuar...');
    }
}

main();