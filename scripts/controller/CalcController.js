// Classe responsável por controlar todas as regras de negócio e a interface da calculadora.
// Uma classe funciona como um "molde" para criar objetos (instanciada em calculator.js com `new CalcController`).
class CalcController {

    // O `constructor` é um método especial executado automaticamente assim que a classe é instanciada.
    // É aqui que definimos os atributos iniciais do objeto e chamamos os métodos de inicialização.
    constructor() {

        // `this` referencia a própria instância da calculadora.
        // O underline `_` no início do nome é uma convenção em JavaScript para indicar atributos privados
        // (que idealmente só devem ser acessados ou modificados por métodos internos / getters e setters).

        // Array que guarda a sequência da operação atual (ex: [10, "+", 25]).
        this._operation = [];

        // Define o idioma/região (Português do Brasil) usado para formatar data e hora.
        this._locale = 'pt-BR';

        // `document.querySelector()` busca no DOM (HTML/SVG) o primeiro elemento que corresponde ao seletor CSS.
        // O `#` busca pelo atributo `id`. O sufixo `El` indica que o atributo guarda um Elemento do DOM.
        this._displayCalcEl = document.querySelector("#display");
        this._dateEl = document.querySelector("#data");
        this._timeEl = document.querySelector("#hora");

        // Declara o atributo para armazenar uma data (inicia como `undefined`).
        this._currentDate;

        // Prepara o estado inicial da calculadora (data/hora no visor).
        this.initialize();

        // Ativa os eventos de clique e mouse em todos os botões da calculadora.
        this.initButtonsEvents();

    }

    // Método de inicialização: reúne tudo o que precisa rodar assim que a calculadora começa a funcionar.
    initialize() {

        // Atualiza data e hora imediatamente na tela, sem esperar o primeiro segundo do `setInterval`.
        this.setDisplayDateTime()

        // `setInterval` executa uma função repetidamente a cada intervalo de tempo em milissegundos (1000 ms = 1 segundo).
        // Usamos Arrow Function `() => { ... }` para manter o `this` apontando para o objeto `CalcController`.
        setInterval(() => {

            this.setDisplayDateTime();

        }, 1000);

    }

    // Método auxiliar para registrar vários eventos de uma vez em um mesmo elemento.
    // Parâmetros: `element` (elemento do DOM), `events` (nomes separados por espaço) e `fn` (função executada ao disparar).
    addEventListenerAll(element, events, fn) {

        // `split(' ')` transforma a string em um array (ex: "click drag" -> ["click", "drag"]).
        // `forEach` percorre cada nome de evento e adiciona o ouvinte no `element`.
        events.split(' ').forEach(event => {

            element.addEventListener(event, fn, false);

        })

    }

    // Limpa toda a operação atual (botão AC - All Clear), atribuindo um novo array vazio.
    clearAll() {

        this._operation = [];

    }

    // Remove apenas a última entrada digitada (botão CE - Clear Entry).
    // O método `.pop()` remove e descarta o último item do array `_operation`.
    clearEntry() {

        this._operation.pop();

    }

    // Retorna o último item guardado no array `_operation`.
    // Como arrays começam no índice 0, o último elemento está sempre na posição `length - 1`.
    getLastOperation() {

        return this._operation[this._operation.length - 1];

    }

    // Substitui o último item do array `_operation` por um novo valor (`value`).
    setLastOperation(value) {

        this._operation[this._operation.length - 1] = value;

    }

    // Verifica se `value` é um dos operadores matemáticos suportados pela calculadora.
    // `indexOf(value)` procura o valor dentro do array e retorna seu índice (0, 1, 2...) ou `-1` se não encontrar.
    // Comparar `> -1` faz o método retornar `true` (é operador) ou `false` (não é operador).
    isOperator(value) {

        return (['+', '-', '*', '%', '/'].indexOf(value) > -1);

    }

    // Adiciona um novo número ou operador à operação, decidindo se deve empilhar um novo item ou alterar o último.
    addOperation(value) {

        // Log temporário de depuração para observar no Console se o último item não é um número.
        console.log('A', isNaN(this.getLastOperation()));

        // `isNaN()` ("is Not a Number") retorna `true` se o valor NÃO for um número (ex: `undefined`, "+", ".").
        if (isNaN(this.getLastOperation())) {

            // Se o último item não era número e o usuário clicou em outro operador,
            // substituímos o operador anterior pelo novo (ex: trocou "+" por "-").
            if (this.isOperator(value)) {

                this.setLastOperation(value);

            // Se `value` também não for um número (e não for operador, ex: ponto "."), cai aqui.
            } else if (isNaN(value)) {

                console.log(value);

            // Caso contrário, `value` é um número: adicionamos ele ao final do array com `.push()`.
            } else {

                this._operation.push(value);

            }

        // Se entrou no `else`, o último item da operação JÁ É um número.
        } else {

            // Convertemos os dois valores para texto com `.toString()` para CONCATENAR em vez de somar
            // (ex: 1 e 2 viram "12", e não 3).
            let newValue = this.getLastOperation().toString() + value.toString();

            // Convertemos o texto concatenado de volta para número inteiro com `parseInt()`
            // e atualizamos a última posição do array.
            this.setLastOperation(parseInt(newValue));

        }

        // Exibe no Console o estado atual do array `_operation` para acompanhar o funcionamento.
        console.log(this._operation);

    }

    // Exibe a mensagem "Error" no visor principal usando o setter `displayCalc`.
    setError() {

        this.displayCalc = "Error";

    }

    // Recebe o nome do botão clicado e decide qual ação executar através da estrutura `switch`.
    execBtn(value) {

        // `switch` compara `value` com cada `case`. O `break` encerra o bloco para não executar os casos abaixo.
        switch (value) {

            case 'ac':
                this.clearAll();
                break;

            case 'ce':
                this.clearEntry();
                break;

            case 'soma':
                this.addOperation('+');
                break;

            case 'subtracao':
                this.addOperation('-');
                break;

            case 'divisao':
                this.addOperation('/');
                break;

            case 'multiplicacao':
                this.addOperation('*');
                break;

            case 'porcento':
                this.addOperation('%');
                break;

            case 'igual':

                break;

            case 'ponto':
                this.addOperation('.');
                break;

            // Agrupamento de casos: todos os dígitos de '0' a '9' compartilham o mesmo bloco de código.
            // `parseInt(value)` converte a string do botão (ex: "7") no número inteiro `7`.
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
                this.addOperation(parseInt(value));
                break;

            // `default` é executado caso `value` não corresponda a nenhum dos `case` acima.
            default:
                this.setError();
                break;

        }

    }

    // Captura todos os botões no SVG e configura seus eventos de clique e de cursor do mouse.
    initButtonsEvents() {

        // `document.querySelectorAll()` retorna uma lista (NodeList) com TODOS os elementos que combinam com o seletor.
        // `#buttons > g` pega os filhos diretos `<g>` de `#buttons`; a vírgula `,` une isso aos filhos `<g>` de `#parts`.
        let buttons = document.querySelectorAll("#buttons > g, #parts > g");

        // Percorre cada botão encontrado na lista `buttons`.
        buttons.forEach((btn, index) => {

            // Escuta clique (`click`) e arraste (`drag`) em cada botão.
            this.addEventListenerAll(btn, "click drag", e => {

                // Em elementos SVG, `className` é um objeto; `.baseVal` retorna o nome da classe em string.
                // `.replace("btn-", "")` remove o prefixo para extrair só o identificador do botão (ex: "btn-9" -> "9").
                let textBtn = btn.className.baseVal.replace("btn-", "");

                // Envia o nome do botão para `execBtn()` executar a ação correspondente.
                this.execBtn(textBtn);

            })

            // Muda o ponteiro do mouse para a "mãozinha" (`pointer`) ao passar ou interagir com o botão.
            // Os nomes dos eventos devem ser separados apenas por espaço, pois `addEventListenerAll` usa `split(' ')`.
            this.addEventListenerAll(btn, "mouseover mouseup mousedown", e => {

                btn.style.cursor = "pointer";

            })

        })

    }

    // Atualiza a data e a hora exibidas no visor da calculadora.
    setDisplayDateTime() {

        // Chama o setter `displayDate`, formatando a data atual (do getter `this.currentDate`)
        // conforme o `_locale` ('pt-BR') e as opções:
        // - day: "2-digit"  -> dia com 2 dígitos (ex: "05", "12")
        // - month: "long"   -> mês por extenso (ex: "dezembro")
        // - year: "numeric" -> ano com 4 dígitos (ex: "2026")
        this.displayDate = this.currentDate.toLocaleDateString(this._locale, {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        // Chama o setter `displayTime`, formatando o horário no padrão local (ex: "12:02:55").
        this.displayTime = this.currentDate.toLocaleTimeString(this._locale);

    }

    // =========================================================================
    // GETTERS E SETTERS (Encapsulamento)
    // - `get`: permite LER um valor como se fosse uma propriedade (ex: `this.displayTime`).
    // - `set`: permite ALTERAR um valor como se fosse uma propriedade (ex: `this.displayTime = "12:00"`).
    // Eles escondem o acesso direto ao DOM (`.innerHTML`) e centralizam o controle dos dados.
    // =========================================================================

    // Lê o texto atual exibido no elemento de hora (`#hora`).
    get displayTime() {

        return this._timeEl.innerHTML;

    }

    // Altera o texto exibido no elemento de hora (`#hora`) usando `innerHTML`.
    set displayTime(value) {

        return this._timeEl.innerHTML = value;

    }

    // Lê o texto atual exibido no elemento de data (`#data`).
    get displayDate() {

        return this._dateEl.innerHTML;

    }

    // Altera o texto exibido no elemento de data (`#data`) usando `innerHTML`.
    set displayDate(value) {

        return this._dateEl.innerHTML = value;

    }

    // Lê o valor atual exibido no visor principal da calculadora (`#display`).
    get displayCalc() {

        return this._displayCalcEl.innerHTML;

    }

    // Altera o valor exibido no visor principal da calculadora (`#display`).
    set displayCalc(value) {

        this._displayCalcEl.innerHTML = value;

    }

    // Retorna sempre uma nova instância de `Date` com a data e a hora exatas do momento em que é acessado.
    get currentDate() {

        return new Date();

    }

    // Permite atribuir manualmente um valor ao atributo interno `_currentDate`.
    set currentDate(value) {

        this._currentDate = value;

    }

}