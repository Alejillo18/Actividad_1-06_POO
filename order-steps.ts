import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai'; 
import { 
    Order, 
    OrderService, 
    StandardShipping, 
    DroneShipping, 
    IShippingCalculator, 
    IPaymentProcessor 
} from './Actividad 1'; // Importación directa (mismo nivel de carpeta)

// ==========================================
// CLASES ESPÍA (MOCKS / SPIES) PARA PRUEBAS
// ==========================================

class SpyNotificationService {
    public messageSent: string | null = null;
    send(message: string) { 
        this.messageSent = message; 
    }
}

class SpyPaymentProcessor implements IPaymentProcessor {
    public amountProcessed: number = 0;
    process(amount: number) { 
        this.amountProcessed = amount; 
    }
}

// ==========================================
// CONTEXTO DEL ESCENARIO (VARIABLES)
// ==========================================

let order: Order;
let shippingMethod: IShippingCalculator;
let paymentProcessor: SpyPaymentProcessor;
let notificationService: SpyNotificationService;
let orderService: OrderService;

// ==========================================
// DEFINICIÓN DE PASOS (STEP DEFINITIONS)
// ==========================================

Given('que tengo un pedido con ID {string} y un monto base de {int} dólares', function (id: string, amount: number) {
    order = new Order(id, amount);
    notificationService = new SpyNotificationService();
    paymentProcessor = new SpyPaymentProcessor();
    orderService = new OrderService(notificationService);
});

When('elijo el método de envío {string}', function (method: string) {
    if (method === 'standard') {
        shippingMethod = new StandardShipping();
    } else if (method === 'drone') {
        shippingMethod = new DroneShipping();
    } else {
        throw new Error(`Método de envío no soportado en las pruebas: ${method}`);
    }
});

When('selecciono el método de pago {string}', function (paymentType: string) {
    // Registramos en consola para auditoría visual del test Gherkin
    console.log(`Método de pago seleccionado en Gherkin: ${paymentType}`);
});

Then('el sistema debe calcular un costo de envío de {int} dólares', function (expectedCost: number) {
    // Validamos el cálculo de la estrategia de envío de forma aislada primero
    const actualCost = shippingMethod.calculate(order);
    expect(actualCost).to.equal(expectedCost);
    
    // Ejecutamos el proceso completo del pedido para los siguientes Then
    orderService.processOrder(order, shippingMethod, paymentProcessor);
});

Then('el pago total procesado debe ser de {int} dólares', function (expectedTotal: number) {
    // Verificamos que el procesador recibió el cobro correcto (Monto base + Envío)
    expect(paymentProcessor.amountProcessed).to.equal(expectedTotal);
});

Then('se debe enviar una notificación de confirmación', function () {
    // Validamos que el servicio de notificaciones haya recibido el texto con el ID del pedido
    expect(notificationService.messageSent).to.not.be.null;
    expect(notificationService.messageSent).to.contain(order.id);
});