function encontrarProducto(productoInput, productos) {
    const producto = productos.find(p => 
        p.id === parseInt(productoInput) || 
        p.nombre.toLowerCase() === productoInput.toLowerCase()
    );
    return producto;
}

function agregarAlCarrito(carrito, productoInput, cantidad, productos) {
    const producto = encontrarProducto(productoInput, productos);
    
    if (!producto) {
        return { exito: false, mensaje: 'Producto no encontrado' };
    }

    const itemExistente = carrito.find(item => item.producto.id === producto.id);
    
    if (itemExistente) {
        itemExistente.cantidad += cantidad;
        return { 
            exito: true, 
            mensaje: `${producto.nombre} actualizado (${itemExistente.cantidad} x S/${producto.precio.toFixed(2)})` 
        };
    } else {
        carrito.push({
            producto: producto,
            cantidad: cantidad,
            subtotal: producto.precio * cantidad
        });
        return { 
            exito: true, 
            mensaje: `${producto.nombre} agregado (${cantidad} x S/${producto.precio.toFixed(2)} = S/${(producto.precio * cantidad).toFixed(2)})` 
        };
    }
}

function verCarrito(carrito) {
    console.log('\n🛒 CARRITO DE COMPRAS:');
    console.log('─────────────────────────────────────');
    
    if (carrito.length === 0) {
        console.log('Carrito vacío');
        return;
    }

    carrito.forEach((item, index) => {
        console.log(`${index + 1}. ${item.producto.nombre} - ${item.cantidad} x S/${item.producto.precio.toFixed(2)} = S/${item.subtotal.toFixed(2)}`);
    });
    
    const total = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    console.log('─────────────────────────────────────');
    console.log(`Total: S/${total.toFixed(2)}`);
}

function calcularDescuento(subtotal) {
    if (subtotal >= 100) return subtotal * 0.15;
    if (subtotal >= 50) return subtotal * 0.10;
    if (subtotal >= 20) return subtotal * 0.05;
    return 0;
}

function calcularTotales(carrito) {
    if (carrito.length === 0) {
        console.log('❌ Carrito vacío');
        return;
    }

    const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    const descuento = calcularDescuento(subtotal);
    const igv = (subtotal - descuento) * 0.18;
    const total = subtotal - descuento + igv;

    console.log('\n💰 TOTALES:');
    console.log('──────────────────────────────');
    console.log(`Subtotal:    S/${subtotal.toFixed(2)}`);
    console.log(`Descuento:   S/${descuento.toFixed(2)}`);
    console.log(`IGV (18%):   S/${igv.toFixed(2)}`);
    console.log('──────────────────────────────');
    console.log(`TOTAL FINAL: S/${total.toFixed(2)}`);
}

function generarTicket(carrito) {
    if (carrito.length === 0) {
        console.log('❌ Carrito vacío');
        return;
    }

    const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    const descuento = calcularDescuento(subtotal);
    const igv = (subtotal - descuento) * 0.18;
    const total = subtotal - descuento + igv;

    console.log('\n🎫 TICKET DE VENTA - PANADERÍA DELICIA');
    console.log('══════════════════════════════════════');
    console.log('Producto           Cant.   Precio   Subtotal');
    console.log('────────────────────────────────────────────');
    
    carrito.forEach(item => {
        const nombre = item.producto.nombre.padEnd(18, ' ');
        const cant = item.cantidad.toString().padStart(4, ' ');
        const precio = item.producto.precio.toFixed(2).padStart(6, ' ');
        const subt = item.subtotal.toFixed(2).padStart(8, ' ');
        console.log(`${nombre} ${cant}   S/${precio}  S/${subt}`);
    });
    
    console.log('────────────────────────────────────────────');
    console.log(`Subtotal:        S/${subtotal.toFixed(2).padStart(8, ' ')}`);
    console.log(`Descuento:       S/${descuento.toFixed(2).padStart(8, ' ')}`);
    console.log(`IGV (18%):       S/${igv.toFixed(2).padStart(8, ' ')}`);
    console.log('══════════════════════════════════════');
    console.log(`TOTAL FINAL:     S/${total.toFixed(2).padStart(8, ' ')}`);
    console.log('\n     ¡Gracias por su compra! 🎉');
}

function buscarProducto(nombre, productos) {
    const producto = productos.find(p => 
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
    
    if (producto) {
        console.log(`\n✅ ${producto.nombre} - S/${producto.precio.toFixed(2)} (${producto.categoria})`);
    } else {
        console.log('\n❌ Producto no encontrado');
    }
}

function generarReportes(carrito, productos) {
    console.log('\n📊 REPORTES DEL SISTEMA');
    console.log('══════════════════════════════════════');
    
    // Top 3 productos más caros
    console.log('\n🏆 TOP 3 PRODUCTOS MÁS CAROS:');
    const productosCaros = [...productos]
        .sort((a, b) => b.precio - a.precio)
        .slice(0, 3);
    
    productosCaros.forEach((producto, index) => {
        console.log(`${index + 1}. ${producto.nombre} - S/${producto.precio.toFixed(2)}`);
    });

    // Productos más vendidos
    console.log('\n📈 PRODUCTOS MÁS VENDIDOS:');
    if (carrito.length > 0) {
        const productosVendidos = [...carrito]
            .sort((a, b) => b.cantidad - a.cantidad);
        
        productosVendidos.forEach((item, index) => {
            console.log(`${index + 1}. ${item.producto.nombre} - ${item.cantidad} unidades`);
        });
    } else {
        console.log('No hay ventas registradas');
    }

    // Resumen carrito actual
    console.log('\n🛒 RESUMEN CARRITO ACTUAL:');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const totalMonto = carrito.reduce((sum, item) => sum + item.subtotal, 0);
    console.log(`Total items: ${totalItems}`);
    console.log(`Monto acumulado: S/${totalMonto.toFixed(2)}`);
}

function vaciarCarrito() {
    console.log('🗑️ Carrito vaciado');
    return [];
}

function eliminarDelCarrito(carrito, productoInput) {
    const nuevoCarrito = carrito.filter(item => 
        item.producto.id !== parseInt(productoInput) && 
        item.producto.nombre.toLowerCase() !== productoInput.toLowerCase()
    );
    
    if (nuevoCarrito.length === carrito.length) {
        console.log('❌ Producto no encontrado en el carrito');
        return carrito;
    }
    
    console.log('✅ Producto eliminado del carrito');
    return nuevoCarrito;
}

module.exports = {
    agregarAlCarrito,
    verCarrito,
    calcularTotales,
    generarTicket,
    buscarProducto,
    generarReportes,
    vaciarCarrito,
    eliminarDelCarrito
};