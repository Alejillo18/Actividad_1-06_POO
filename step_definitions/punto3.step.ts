import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'expect';
import { Switchable } from '../src/punto3';
import { SmartLight, Fan } from '../src/punto3';
import { Switch } from '../src/punto3';

let dispositivo: Switchable;
let interruptor: Switch;

Given('que tengo una bombilla inteligente conectada al interruptor', function () {
    dispositivo = new SmartLight();
    interruptor = new Switch(dispositivo);
});

When('presiono el interruptor con la acción {string}', function (accion: string) {
    interruptor.operate(accion);
});

Then('el dispositivo debería encenderse en modo ahorro de energía', function () {
    expect(dispositivo.isOn).toBe(true);
});

Given('que tengo un ventilador conectado al interruptor', function () {
    dispositivo = new Fan();
    dispositivo.turnOn();
    interruptor = new Switch(dispositivo);
});

Then('el dispositivo debería detenerse', function () {
    expect(dispositivo.isOn).toBe(false);
});