// Classe responsável por controlar todas as regras de negócio e a interface da calculadora.
// Uma classe funciona como um "molde" para criar objetos (instanciada em calculator.js com `new CalcController`).
class CalcController {

    // O `constructor` é um método especial executado automaticamente assim que a classe é instanciada.
    // É aqui que definimos os atributos iniciais do objeto e chamamos o que precisa rodar logo ao iniciar.
    constructor() {
        // `this` referencia a própria instância da calculadora.
        // O underline `_` no início do nome é uma convenção em JavaScript para indicar atributos privados
        // (que idealmente só devem ser acessados ou modificados por meio de métodos getters e setters).
        this._operation = [];

        // Define o idioma/região (Português do Brasil) usado na formatação de data e hora.
        this._locale = "pt-BR";

        // `document.querySelector()` busca no DOM (HTML/SVG) o primeiro elemento que corresponde ao seletor CSS.
        // O `#` busca pelo atributo `id`. O sufixo `El` é uma convenção para indicar que a variável guarda um Elemento do DOM.
        this._displayCalcEl = document.querySelector("#display");
        this._dateEl = document.querySelector("#data");
        this._timeEl = document.querySelector("#hora");

        // Declara o atributo que pode armazenar uma data (começa como `undefined`).
        this._currentDate;

        // Chama o método `initialize()` para preparar a calculadora assim que ela nasce.
        this.initialize();

        // Chama o método `initButtonsEvents()` para ativar os eventos dos botões da calculadora.
        this.initButtonsEvents();
    }

    // Método de inicialização: reúne tudo o que precisa acontecer logo quando a calculadora começa a funcionar.
    initialize() {

        // Atualiza data e hora imediatamente na tela, sem precisar esperar o primeiro segundo do `setInterval`.
        this.setDisplayDateTime();

        // `setInterval` executa uma função repetidamente a cada intervalo de tempo em milissegundos (1000 ms = 1 segundo).
        // Usamos uma Arrow Function `() => { ... }` para manter o `this` apontando para o objeto `CalcController`.
        setInterval(() => {
            this.setDisplayDateTime()
        }, 1000);

    }

    // Método auxiliar para adicionar vários eventos de uma vez a um mesmo elemento.
    // Recebe: o elemento HTML/SVG (`element`), uma string com eventos separados por espaço (`events`) e a função a executar (`fn`).
    addEventListenerAll(element, events, fn) {
        // `split(' ')` transforma a string de eventos em um array (ex: "click drag" -> ["click", "drag"]).
        // `forEach` percorre cada nome de evento e registra o ouvinte no `element`.
        events.split(' ').forEach(event => {
            element.addEventListener(event, fn, false);
        });
    }

    clearAll() {
        this._operation = [];
    }

    cancelEntry() { 
        this._operation.pop();
    }

    addOperation(value) {
        this._operation.push();
    }

    setError() {
        this.displayCalc = "Error";
    }

    execBtn(value) {
        switch (value) {
            case 'ac':
                this.clearAll();
                break;
            case 'ce':
                this.cancelEntry();
                break;
            case 'soma':
                break;

            case 'subtracao':
                break;
            case 'divisao':
                break;
            case 'multiplicacao':
                break;
            case 'porcento':
                break;
            case 'igual':
                break;
            case '0':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
                this.addOperation(parseInt(value))
                break;
            default:
                this.setError();
                break;
        }
    }

    // Método destinado a capturar os botões da calculadora e configurar seus eventos (como clique).
    initButtonsEvents() {
        // `document.querySelectorAll()` retorna uma lista (NodeList) com TODOS os elementos que combinam com o seletor.
        // `#buttons > g` pega todas as tags `<g>` que são filhas diretas de `#buttons` no SVG.
        // A vírgula `,` permite unir mais de um seletor na mesma busca (aqui, também os filhos `<g>` de `#parts`).
        let buttons = document.querySelectorAll("#buttons > g, #parts > g");

        // Percorre cada botão encontrado na lista `buttons`.
        buttons.forEach((btn, index) => {

            // Usa nosso método auxiliar para escutar múltiplos eventos em cada botão (`btn`).
            this.addEventListenerAll(btn, 'click drag', e => {
                // Em elementos SVG, `className` é um objeto; usamos `.baseVal` para pegar a string com o nome da classe
                // e `.replace("btn-", "")` para remover o prefixo e ficar apenas com o nome/valor do botão (ex: "btn-9" -> "9").
                console.log(btn.className.baseVal.replace("btn-", ""));
            });

            // Altera o cursor para a "mãozinha" (`pointer`) ao passar o mouse ou interagir com o botão.
            // Atenção: os nomes dos eventos devem ser separados apenas por ESPAÇO (sem vírgula), pois `addEventListenerAll` usa `split(' ')`.
            this.addEventListenerAll(btn, 'mouseover mouseup mousedown', e => {
                btn.style.cursor = "pointer";
            });
        });
    }

    // Atualiza os valores de data e hora exibidos no visor da calculadora.
    setDisplayDateTime() {
        // Chama o setter `displayDate`, passando a data atual (vinda do getter `this.currentDate`)
        // formatada conforme o `_locale` ("pt-BR") e as opções escolhidas:
        // - day: "2-digit" -> dia com 2 dígitos (ex: "05", "12")
        // - month: "long"  -> nome completo do mês (ex: "dezembro")
        // - year: "numeric" -> ano com 4 dígitos (ex: "2026")
        this.displayDate = this.currentDate.toLocaleDateString(this._locale, {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        // Chama o setter `displayTime`, formatando a hora atual no padrão local (ex: "02:33:00").
        this.displayTime = this.currentDate.toLocaleTimeString(this._locale);
    }

    // =========================================================================
    // GETTERS E SETTERS (Encapsulamento)
    // - `get`: permite LER um valor como se fosse uma propriedade (ex: `this.displayTime`).
    // - `set`: permite ALTERAR um valor como se fosse uma propriedade (ex: `this.displayTime = "12:00"`).
    // Eles escondem os detalhes internos (como o acesso ao `.innerHTML` do DOM) e centralizam regras de acesso.
    // =========================================================================

    // Retorna o conteúdo de texto atual exibido no elemento de hora (`#hora`).
    get displayTime() {
        return this._timeEl.innerHTML;
    }

    // Altera o conteúdo exibido no elemento de hora (`#hora`) através da propriedade `innerHTML`.
    set displayTime(value) {
        this._timeEl.innerHTML = value;
    }

    // Retorna o conteúdo atual exibido no elemento de data (`#data`).
    get displayDate() {
        return this._dateEl.innerHTML;
    }

    // Altera o conteúdo exibido no elemento de data (`#data`).
    set displayDate(value) {
        this._dateEl.innerHTML = value;
    }

    // Retorna o valor atual exibido no visor principal da calculadora (`#display`).
    get displayCalc() {
        return this._displayCalcEl.innerHTML;
    }

    // Altera o valor exibido no visor principal da calculadora (`#display`).
    set displayCalc(value) {
        this._displayCalcEl.innerHTML = value;
    }

    // Retorna sempre uma nova instância de `Date` contendo a data e a hora exatas do instante em que é acessado.
    get currentDate() {
        return new Date();
    }

    // Permite atribuir manualmente um valor ao atributo interno `_currentDate`.
    set currentDate(value) {
        this._currentDate = value;
    }
}