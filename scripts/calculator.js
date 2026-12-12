// Ponto de entrada da aplicação: este arquivo é carregado no index.html logo após CalcController.js.
//
// `new CalcController`: cria (instancia) um novo objeto usando a classe `CalcController` como molde,
// o que executa automaticamente o método `constructor()` da classe.
// (Quando o construtor não recebe argumentos, os parênteses `()` são opcionais em JavaScript.)
//
// `window.calculator = ...`: `window` é o objeto global do navegador.
// Guardar a instância em `window.calculator` torna o objeto `calculator` acessível globalmente,
// permitindo testá-lo e inspecioná-lo diretamente no Console do navegador (ex: `calculator.displayCalc`).
window.calculator = new CalcController;