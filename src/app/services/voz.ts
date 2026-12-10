import { Service } from '@angular/core';

@Service()
export class VozService {
  private vozGoogle: SpeechSynthesisVoice | undefined;

  constructor() {
    this.buscarVoz();
    speechSynthesis.onvoiceschanged = () => this.buscarVoz();
  }

  private buscarVoz() {
    this.vozGoogle = speechSynthesis
      .getVoices()
      .find((opcion) => opcion.lang.startsWith('es') && opcion.name.includes('Google'));
  }

  hablar(texto: string) {
    speechSynthesis.cancel();
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = 'es-ES';
    voz.rate = 0.8;
    if (this.vozGoogle) {
      voz.voice = this.vozGoogle;
    }
    speechSynthesis.speak(voz);
  }
}
