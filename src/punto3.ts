/* class TraditionalBulb {
    turnOn() { console.log("Bombilla tradicional encendida... consumiendo mucha energía."); }
    turnOff() { console.log("Bombilla tradicional apagada."); }
}

class Switch {
    private bulb: TraditionalBulb;

    constructor() {
        // Alto acoplamiento: Instanciación directa dentro de la clase
        this.bulb = new TraditionalBulb(); 
    }

    operate(action: string) {
        if (action === "on") {
            this.bulb.turnOn();
        } else {
            this.bulb.turnOff();
        }
    }
}
 */
/* Tu Reto
Crea una abstracción (interface) que defina el comportamiento de cualquier dispositivo que se pueda encender/apagar.
Aplica Inyección de Dependencias para que el Switch reciba el dispositivo desde el exterior, logrando que 
dependa de la abstracción y no de la implementación concreta (DIP).
 */

export interface Switchable {
    isOn: boolean;
    turnOn(): void;
    turnOff(): void;
}

export class TraditionalBulb implements Switchable {
    public isOn = false;

    turnOn() {
        this.isOn = true;
    }

    turnOff() {
        this.isOn = false;
    }
}

export class SmartLight implements Switchable {
    public isOn = false;

    turnOn() {
        this.isOn = true;
    }

    turnOff() {
        this.isOn = false;
    }
}

export class Fan implements Switchable {
    public isOn = false;

    turnOn() {
        this.isOn = true;
    }

    turnOff() {
        this.isOn = false;
    }
}
export class Switch {
    private device: Switchable;

    constructor(device: Switchable) {
        this.device = device;
    }

    operate(action: string) {
        if (action === "on") {
            this.device.turnOn();
        } else {
            this.device.turnOff();
        }
    }
}