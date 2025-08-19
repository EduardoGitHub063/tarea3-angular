export abstract class Logger {
  abstract log(msg: string): void;
}

export class ConsoleLogger extends Logger {
  log(msg: string) { console.log(msg); }
}

export class FancyLogger extends Logger {
  override log(msg: string) { console.log(`✨ ${msg} ✨`); }
}



