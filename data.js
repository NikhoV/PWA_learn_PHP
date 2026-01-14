// ========================================
// DATA STRUCTURE - PHP Course Content
// ========================================

const coursesData = {
    php: {
        name: 'PHP',
        icon: '🐘',
        topics: [
            {
                id: 'php-basics',
                title: 'Fondamenti di PHP',
                description: 'Sintassi base e concetti fondamentali',
                type: 'theory',
                lessons: [
                    {
                        id: 'intro',
                        title: 'Introduzione a PHP',
                        type: 'Teoria',
                        content: `
                            <h3>Cos'è PHP?</h3>
                            <p>PHP (Hypertext Preprocessor) è un linguaggio di scripting open-source largamente utilizzato, particolarmente adatto per lo sviluppo web e può essere integrato nell'HTML.</p>
                            
                            <h3>Caratteristiche Principali</h3>
                            <ul>
                                <li>Linguaggio interpretato lato server</li>
                                <li>Sintassi semplice e simile a C/Java</li>
                                <li>Perfetto per applicazioni web dinamiche</li>
                                <li>Supporto nativo per database (MySQL, PostgreSQL, etc.)</li>
                                <li>Enorme community e documentazione</li>
                            </ul>
                            
                            <h3>Il tuo primo script PHP</h3>
                            <p>Ogni script PHP inizia con <code>&lt;?php</code> e termina con <code>?&gt;</code></p>
                            
                            <pre><code>&lt;?php
echo "Ciao Mondo!";
?&gt;</code></pre>

                            <div class="info-box">
                                <strong>💡 Nota Importante:</strong> Il tag di chiusura <code>?&gt;</code> è opzionale se il file contiene solo codice PHP. È buona pratica ometterlo per evitare output indesiderati.
                            </div>

                            <h3>Come funziona PHP</h3>
                            <p>1. Il browser richiede una pagina PHP al server</p>
                            <p>2. Il server esegue il codice PHP</p>
                            <p>3. Il risultato (HTML) viene inviato al browser</p>
                            <p>4. Il browser visualizza la pagina</p>
                        `
                    },
                    {
                        id: 'variables',
                        title: 'Variabili e Tipi di Dato',
                        type: 'Teoria',
                        content: `
                            <h3>Variabili in PHP</h3>
                            <p>Le variabili in PHP iniziano sempre con il simbolo <code>$</code> seguito dal nome della variabile.</p>
                            
                            <pre><code>&lt;?php
$nome = "Marco";
$eta = 25;
$altezza = 1.75;
$studente = true;
?&gt;</code></pre>

                            <h3>Regole per i Nomi delle Variabili</h3>
                            <ul>
                                <li>Devono iniziare con <code>$</code></li>
                                <li>Dopo il <code>$</code>, devono iniziare con una lettera o underscore</li>
                                <li>Possono contenere solo caratteri alfanumerici e underscore</li>
                                <li>Sono case-sensitive: <code>$nome</code> ≠ <code>$Nome</code></li>
                            </ul>

                            <h3>Tipi di Dato Principali</h3>
                            <p><strong>String (Stringhe):</strong> Testo racchiuso tra virgolette</p>
                            <pre><code>$messaggio = "Benvenuto!";</code></pre>

                            <p><strong>Integer (Interi):</strong> Numeri senza decimali</p>
                            <pre><code>$quantita = 42;</code></pre>

                            <p><strong>Float (Decimali):</strong> Numeri con virgola</p>
                            <pre><code>$prezzo = 19.99;</code></pre>

                            <p><strong>Boolean:</strong> Vero o falso</p>
                            <pre><code>$attivo = true;</code></pre>

                            <p><strong>Array:</strong> Collezioni di valori</p>
                            <pre><code>$colori = ["rosso", "verde", "blu"];</code></pre>

                            <div class="info-box">
                                <strong>💡 Tip:</strong> PHP è un linguaggio a tipizzazione dinamica. Non devi dichiarare il tipo di una variabile, viene determinato automaticamente dal valore assegnato.
                            </div>

                            <h3>Concatenazione di Stringhe</h3>
                            <p>Puoi unire stringhe usando il punto <code>.</code></p>
                            <pre><code>$nome = "Alice";
$saluto = "Ciao " . $nome . "!";
echo $saluto; // Output: Ciao Alice!</code></pre>
                        `
                    }
                ]
            },
            {
                id: 'php-syntax',
                title: 'Sintassi e Operatori',
                description: 'Echo, commenti e operatori base',
                type: 'theory',
                lessons: [
                    {
                        id: 'echo-print',
                        title: 'Output: echo e print',
                        type: 'Teoria',
                        content: `
                            <h3>Output in PHP</h3>
                            <p>PHP offre diversi modi per visualizzare contenuto. I più comuni sono <code>echo</code> e <code>print</code>.</p>

                            <h3>Echo</h3>
                            <p><code>echo</code> è il modo più veloce e comune per output. Può accettare multipli parametri.</p>
                            <pre><code>&lt;?php
echo "Ciao Mondo!";
echo "Ciao", " ", "Mondo!"; // Multipli parametri
echo "Il risultato è: " . (5 + 3);
?&gt;</code></pre>

                            <h3>Print</h3>
                            <p><code>print</code> è simile a echo ma accetta solo un parametro e ritorna sempre 1.</p>
                            <pre><code>&lt;?php
print "Ciao Mondo!";
$x = print "Test"; // $x sarà 1
?&gt;</code></pre>

                            <div class="info-box">
                                <strong>⚡ Performance:</strong> <code>echo</code> è leggermente più veloce di <code>print</code> ed è più comunemente usato.
                            </div>

                            <h3>Commenti</h3>
                            <p>I commenti rendono il codice più leggibile e vengono ignorati dall'interprete PHP.</p>

                            <p><strong>Commento su singola riga:</strong></p>
                            <pre><code>// Questo è un commento su una riga
# Anche questo è un commento su una riga</code></pre>

                            <p><strong>Commento su più righe:</strong></p>
                            <pre><code>/*
Questo è un commento
su più righe
*/</code></pre>

                            <h3>Best Practices</h3>
                            <ul>
                                <li>Usa commenti per spiegare la logica complessa</li>
                                <li>Non commentare l'ovvio</li>
                                <li>Mantieni i commenti aggiornati con il codice</li>
                                <li>Usa commenti in italiano o inglese in modo consistente</li>
                            </ul>
                        `
                    },
                    {
                        id: 'operators',
                        title: 'Operatori',
                        type: 'Teoria',
                        content: `
                            <h3>Operatori Aritmetici</h3>
                            <p>Utilizzati per eseguire operazioni matematiche.</p>
                            <pre><code>&lt;?php
$a = 10;
$b = 3;

echo $a + $b;  // Addizione: 13
echo $a - $b;  // Sottrazione: 7
echo $a * $b;  // Moltiplicazione: 30
echo $a / $b;  // Divisione: 3.333...
echo $a % $b;  // Modulo (resto): 1
echo $a ** $b; // Esponenziazione: 1000
?&gt;</code></pre>

                            <h3>Operatori di Assegnazione</h3>
                            <pre><code>$x = 5;      // Assegnazione semplice
$x += 3;     // $x = $x + 3 (ora $x è 8)
$x -= 2;     // $x = $x - 2 (ora $x è 6)
$x *= 4;     // $x = $x * 4 (ora $x è 24)
$x /= 6;     // $x = $x / 6 (ora $x è 4)
$x %= 3;     // $x = $x % 3 (ora $x è 1)</code></pre>

                            <h3>Operatori di Confronto</h3>
                            <p>Ritornano <code>true</code> o <code>false</code>.</p>
                            <pre><code>$a = 5;
$b = "5";

$a == $b   // true (uguale, valore)
$a === $b  // false (identico, valore E tipo)
$a != $b   // false (diverso)
$a !== $b  // true (non identico)
$a > 3     // true (maggiore di)
$a < 10    // true (minore di)
$a >= 5    // true (maggiore o uguale)
$a <= 5    // true (minore o uguale)</code></pre>

                            <div class="info-box">
                                <strong>⚠️ Importante:</strong> <code>==</code> confronta solo il valore, <code>===</code> confronta valore E tipo. Usa sempre <code>===</code> quando possibile per evitare bug.
                            </div>

                            <h3>Operatori Logici</h3>
                            <pre><code>$x = true;
$y = false;

$x && $y   // AND: false (entrambi devono essere true)
$x || $y   // OR: true (almeno uno deve essere true)
!$x        // NOT: false (inverte il valore)
$x and $y  // AND alternativo
$x or $y   // OR alternativo</code></pre>

                            <h3>Operatori di Incremento/Decremento</h3>
                            <pre><code>$i = 5;
++$i;  // Pre-incremento (ora $i è 6)
$i++;  // Post-incremento (ora $i è 7)
--$i;  // Pre-decremento (ora $i è 6)
$i--;  // Post-decremento (ora $i è 5)</code></pre>
                        `
                    }
                ]
            },
            {
                id: 'php-practice',
                title: 'Esercizi Pratici',
                description: 'Metti alla prova le tue conoscenze',
                type: 'practice',
                exercises: [
                    {
                        id: 'ex1',
                        type: 'multiple-choice',
                        question: 'Qual è la sintassi corretta per dichiarare una variabile in PHP?',
                        options: [
                            'var nome = "Mario";',
                            '$nome = "Mario";',
                            'nome = "Mario";',
                            'String $nome = "Mario";'
                        ],
                        correctAnswer: 1,
                        explanation: 'In PHP, le variabili iniziano sempre con il simbolo $ seguito dal nome. Non è necessario dichiarare il tipo di dato, PHP lo determina automaticamente.'
                    },
                    {
                        id: 'ex2',
                        type: 'multiple-choice',
                        question: 'Cosa stampa il seguente codice?\n\n<?php\n$x = "5";\n$y = 5;\necho $x === $y;\n?>',
                        options: [
                            'true',
                            'false',
                            '1',
                            'Errore'
                        ],
                        correctAnswer: 1,
                        explanation: 'L\'operatore === confronta sia il valore che il tipo. $x è una stringa ("5") mentre $y è un numero intero (5), quindi il confronto ritorna false. Anche se il valore è lo stesso, i tipi sono diversi.'
                    },
                    {
                        id: 'ex3',
                        type: 'multiple-choice',
                        question: 'Quale operatore si usa per concatenare stringhe in PHP?',
                        options: [
                            '+',
                            '.',
                            '&',
                            ',,'
                        ],
                        correctAnswer: 1,
                        explanation: 'In PHP si usa il punto (.) per concatenare stringhe. Ad esempio: "Ciao " . "Mondo" produce "Ciao Mondo". L\'operatore + è usato per l\'addizione numerica.'
                    },
                    {
                        id: 'ex4',
                        type: 'code-completion',
                        question: 'Completa il codice per creare una variabile $età con valore 30 e stamparla:',
                        codeLines: [
                            { number: 1, text: '<?php', editable: false },
                            { number: 2, text: '$età = ____;', editable: true, answer: '30', blank: '____' },
                            { number: 3, text: '___ $età;', editable: true, answer: 'echo', blank: '___' },
                            { number: 4, text: '?>', editable: false }
                        ],
                        explanation: 'Per assegnare un valore ad una variabile usi l\'operatore =. Per stampare un valore usi echo seguito dalla variabile o stringa da visualizzare.'
                    },
                    {
                        id: 'ex5',
                        type: 'code-completion',
                        question: 'Completa il codice per sommare due numeri:',
                        codeLines: [
                            { number: 1, text: '<?php', editable: false },
                            { number: 2, text: '$a = 15;', editable: false },
                            { number: 3, text: '$b = 25;', editable: false },
                            { number: 4, text: '$somma = $a ___ $b;', editable: true, answer: '+', blank: '___' },
                            { number: 5, text: 'echo "Risultato: " ___ $somma;', editable: true, answer: '.', blank: '___' },
                            { number: 6, text: '?>', editable: false }
                        ],
                        explanation: 'L\'operatore + esegue l\'addizione tra numeri. Per concatenare la stringa "Risultato: " con il valore di $somma, usiamo il punto (.).'
                    },
                    {
                        id: 'ex6',
                        type: 'multiple-choice',
                        question: 'Qual è il risultato di: 10 % 3 in PHP?',
                        options: [
                            '3',
                            '3.333',
                            '1',
                            '0'
                        ],
                        correctAnswer: 2,
                        explanation: 'L\'operatore % (modulo) restituisce il resto della divisione. 10 diviso 3 fa 3 con resto 1. Quindi 10 % 3 = 1. Questo operatore è molto utile per verificare se un numero è pari o dispari.'
                    },
                    {
                        id: 'ex7',
                        type: 'multiple-choice',
                        question: 'Quale di questi NON è un tipo di dato valido in PHP?',
                        options: [
                            'String',
                            'Integer',
                            'Character',
                            'Boolean'
                        ],
                        correctAnswer: 2,
                        explanation: 'PHP non ha un tipo "Character" separato. Un singolo carattere è semplicemente una stringa di lunghezza 1. I tipi principali sono: string, integer, float, boolean, array, object, NULL.'
                    },
                    {
                        id: 'ex8',
                        type: 'code-completion',
                        question: 'Completa il codice per creare un commento su più righe:',
                        codeLines: [
                            { number: 1, text: '<?php', editable: false },
                            { number: 2, text: '___ Questo è', editable: true, answer: '/*', blank: '___' },
                            { number: 3, text: 'un commento', editable: false },
                            { number: 4, text: 'su più righe ___', editable: true, answer: '*/', blank: '___' },
                            { number: 5, text: 'echo "Ciao!";', editable: false },
                            { number: 6, text: '?>', editable: false }
                        ],
                        explanation: 'I commenti su più righe in PHP iniziano con /* e terminano con */. Tutto il testo tra questi delimitatori viene ignorato dall\'interprete PHP.'
                    }
                ]
            }
        ]
    }
};
