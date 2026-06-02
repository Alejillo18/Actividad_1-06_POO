// actividad 1.ts

export class Order {
    constructor(public id: string, public totalAmount: number) {}
}

// 1. ABSTRACCIONES (OCP)

export interface IShippingCalculator {
    calculate(order: Order): number;
    getName(): string;
}

export interface IPaymentProcessor {
    process(amount: number): void;
}

export interface INotificationService {
    send(message: string): void;
}

// 2. IMPLEMENTACIONES DE ENVÍO (Extensible)

export class StandardShipping implements IShippingCalculator {
    calculate(order: Order): number { return 10; }
    getName(): string { return "standard"; }
}

export class ExpressShipping implements IShippingCalculator {
    calculate(order: Order): number { return 25; }
    getName(): string { return "express"; }
}

// Cumplimos OCP Agregar "Drones" es solo crear una nueva clase sin tocar el resto
export class DroneShipping implements IShippingCalculator {
    calculate(order: Order): number { return 50; }
    getName(): string { return "drone"; }
}

// 3. IMPLEMENTACIONES DE PAGO (Extensible)

export class PayPalProcessor implements IPaymentProcessor {
    process(amount: number): void {
        console.log(`Procesando pago de $${amount} vía PayPal...`);
    }
}

export class CreditCardProcessor implements IPaymentProcessor {
    process(amount: number): void {
        console.log(`Cargando $${amount} a la tarjeta de crédito...`);
    }
}

// 4. SERVICIO DE NOTIFICACIÓN (SRP)

export class EmailNotificationService implements INotificationService {
    send(message: string): void {
        console.log(`Email enviado: ${message}`);
    }
}

// 5. CLASE PRINCIPAL REFACTORIZADA

export class OrderService {
    // Inyectamos las dependencias para mantener el desacoplamiento
    constructor(private notificationService: INotificationService) {}

    processOrder(order: Order, shipping: IShippingCalculator, payment: IPaymentProcessor) {
        // 1. Calcular envío asignando la responsabilidad a su respectiva clase
        const shippingCost = shipping.calculate(order);
        console.log(`Calculando envío para ${shipping.getName()}: $${shippingCost}`);

        // 2. Procesar Pago delegando la acción
        const totalToPay = order.totalAmount + shippingCost;
        payment.process(totalToPay);

        // 3. Enviar Notificación delegando la acción
        this.notificationService.send(`Su pedido ${order.id} ha sido procesado.`);
    }
}


// ==========================================
// ACTIVIDAD 2 
// ==========================================

// 1. INTERFACES SEGREGADAS (ISP)

interface IOpenable {
    open(): void;
}

interface IEditable {
    edit(): void;
}

interface ISavable {
    save(): void;
}

interface IWritableDocument extends IOpenable, IEditable, ISavable {}

// 2. IMPLEMENTACIONES

class WordDocument implements IWritableDocument {
    open() { console.log("Abriendo documento Word..."); }
    edit() { console.log("Editando texto..."); }
    save() { console.log("Guardando cambios en disco..."); }
}

class PDFDocument implements IOpenable {
    open() { console.log("Abriendo PDF protegido..."); }
}

// 3. CLIENTES SEGUROS (LSP)

function procesarDocumentoLectura(doc: IOpenable) {
    doc.open(); 
}

function procesarDocumentoCompleto(doc: IWritableDocument) {
    doc.open();
    doc.edit(); 
    doc.save();
}

const miWord = new WordDocument();
const miPdf = new PDFDocument();

procesarDocumentoLectura(miPdf);    
procesarDocumentoCompleto(miWord);