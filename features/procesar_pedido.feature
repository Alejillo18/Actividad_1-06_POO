# language: es
Característica: Procesamiento de Pedidos en el Sistema de Envíos

  Escenario: Procesar un pedido con envío estándar y pago por PayPal
    Dado que tengo un pedido con ID "ORD-123" y un monto base de 100 dólares
    Cuando elijo el método de envío "standard"
    Y selecciono el método de pago "paypal"
    Entonces el sistema debe calcular un costo de envío de 10 dólares
    Y el pago total procesado debe ser de 110 dólares
    Y se debe enviar una notificación de confirmación

  Escenario: Procesar un pedido con entrega mediante Drones
    Dado que tengo un pedido con ID "ORD-789" y un monto base de 200 dólares
    Cuando elijo el método de envío "drone"
    Y selecciono el método de pago "credit_card"
    Entonces el sistema debe calcular un costo de envío de 50 dólares
    Y el pago total procesado debe ser de 250 dólares