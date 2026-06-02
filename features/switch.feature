# language: es
Característica: Control de dispositivos mediante un interruptor inteligente

  Escenario: Encender una bombilla inteligente
    Dado que tengo una bombilla inteligente conectada al interruptor
    Cuando presiono el interruptor con la acción "on"
    Entonces el dispositivo debería encenderse en modo ahorro de energía

  Escenario: Apagar un ventilador
    Dado que tengo un ventilador conectado al interruptor
    Cuando presiono el interruptor con la acción "off"
    Entonces el dispositivo debería detenerse