import { createApp, ref, computed, onMounted } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js'

const STORAGE_KEY = 'joke-society-exam-v1'

const sampleQuestions = [
    { id: 1, q: 'Quale sistema operativo per telefono cellulare è OGGETTIVAMENTE ed INCONFUTABILMENTE meglio adoperare?', choices: [{ text: 'Android GO BRRRRRRRRRRR', bg: '#ffffffff' }, { text: 'IOSchifo', bg: '#ffffffff' }], answer: 0 },
    { id: 2, q: 'Che cos\'è la tecinca del Piero Angela?', choices: [{ text: 'un frutto che cresce sui picchi più alti dei monti alto atesini' }, { text: '"se sta a parlà de tutto e de niente, ma se sta a parlà de tutto e de niente (...)\" -Padre Pizzarro (più o meno)' }, { text: 'Una tecnica sviluppata da Piero Angela in persona per farsi capire al meglio dal proprio interlocutore' }], answer: 1 },
    { id: 3, q: 'I seguenti linguaggi di programmazioni sono elencati in ordine crescente di bellezza? Python, Javascript, tutti gli altri tranne C#, C#\n ', choices: ['Si', 'No'], answer: 0 },
    { id: 4, q: 'Hai mai applicato la tecnica del Piero Angela?', choices: [{ text: 'Ovviamente, who do you think you\'re talking to?' }, { text: 'No ma in rosso' }, { text: 'No', color: 'red' }, { text: 'boh ¯\\(ツ)/¯', bg: '#ffffffff' }], answer: 0 },
    { id: 5, q: 'Traduci dal greco: "γνῶθι σεαυτόν"', choices: [{ text: 'Conosci te stesso' }, { text: 'Il tempo è denaro' }, { text: 'Vivi e lascia vivere' }, { text: 'La conoscenza è potere' }, { text: "I topi non avevano nipoti" }], answer: 0 },
    { id: 6, q: 'Chi ha creato la tecnica del Piero Angela?', choices: [{ text: 'Alberto Angela' }, { text: 'Piero Angela' }, { text: 'Er procione der tevere' }, { text: 'Mattia Pascal' }, { text: "Il Maestro" }], answer: 4 },
    { id: 7, q: 'Define Aura: ', choices: [{ text: 'prendere 99 alla maturità' }, { text: 'non conoscere la tecnica del Piero Angela' }, { text: 'fallire il test d\'ammissione all\'ADP' }, { text: 'Essere Sara Mirtella nel 2k25' }], answer: 3 },
    { id: 8, q: 'Come risponderesti se qualcuno ti dicesse: \"Buongiorno?\"', choices: [{ text: 'A lei!' }, { text: 'OOOCCHI APERTI!' }, { text: 'Che cosa vuoi dire? Mi auguri un buon giorno o vuoi dire che è un buon giorno che mi piaccia o no? O forse vuoi dire che ti senti buono in questo particolare giorno? O affermi semplicemente che questo è un giorno in cui occorre essere buoni?' }], answer: 2 },
    { id: 9, q: 'Qual\'è il miglior modo di studiare per un\'interrogazione?', choices: [{ text: 'fare schemi, poi schemi degli schemi, e altri schemi ancora fino a che non si vien colti da un\'i-schemi-a' }, { text: 'usare il Lorenzo Von Matterhorn' }, { text: 'rivedere "Ghostbusters" (funziona se solo se lo si aveva già visto prima che fosse fissata la data dell\'interrogazione) ' }, { text: 'farsene una ragione e provare a studiare davvero, sia mai si che impari qualcosa' }, { text: "Organizzare la finta morte di un parente ed inscenare 'Interrogazione col morto' " }], answer: 3 },
    { id: 10, q: 'Quale categoria di animali è più carina?', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 11, q: 'Quale categoria di animali ha ispirato personaggi come Duffy Duck e Paperino?"',choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 12, q: 'Quale categoria di animali ha ispirato la fondazione della società migliore del mondo?', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 13, q: 'Scegli la seconda opzione perché è migliore della prima', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 14, q: 'Domanda a trabocchetto: a quale categoria di animali appartengono i rettili?', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 15, q: 'Quale categoria di animali esce più pucciosa in foto?', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 16, q: 'Quale categoria di animali ha più piume (e dunque è meglio, perché è CHIARAMENTE l\'unico parametro rilevante per compiere certe decisioni)?', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 17, q: 'Quale categoria di animali ha meno "n" nel nome?', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 18, q: 'tanto già lo sai qual è la risposta giusta:', choices: [{ text: 'Non-anitridi di vario genere' }, { text: 'Anitridi di meno vario genere' }], answer: 1 },
    { id: 19, q: 'Un\'utlima volta e ci siamo:', choices: [{ text: 'Anitridi di vario genere' }, { text: 'Non-anitridi di meno vario genere' }], answer: 0 },
    { id: 20, q: 'Abbiamo fatto le ultime 10 domande solo perché siamo associati con la Paperotto Inc.? ', choices: [ { text: "Ovviamente no we would TOTALLY NEVER DO THAT, it would be highly immoral" }], answer: 0 },
    { id: 21, q: 'Importatissima nella tecnica del Piero Angela è la forma: "Le giuste parole, nel giusto ordine". Chi ha pronunciato questa celebre frase?', choices: [{ text: 'Erich Fromm' }, { text: 'Senofonte' }, { text: 'Fu' }, { text: 'Paolo Borzachiello (Autore de: "La Parola Magica")' }], answer: 3 },
    { id: 22, q: 'In quali ambiti è più opportuno adoperare la tecnica del Piero Angela?', choices: [{ text: 'All\'esame della patente' }, { text: 'Agli esami universitari' }, { text: 'Tutte le predenti: non è solo una tecnica, è uno stile di vita.' }, ], answer: 2 },
    { id: 23, q: 'Cavolo per giungere fino a qui significa che c\'è vera dedizione, la numero 35 te la offriamo noi dell\'ADP!', choices: [{ text: 'Grazie!' }], answer: 0 },
    { id: 24, q: '24, che numero controverso, ti conviene passare oltre in fretta e ricordare quale numero regna davvero', choices: [{ text: '42 4 life' }], answer: 0 },
    { id: 25, q: 'Hai donato degli arcieri a Giorgio su clash royale ora?', choices: [{ text: 'Si' }, { text: 'No' }], answer: 1 },
    { id: 26, q: 'Sicurissim*?',  choices: [{ text: 'Si' }, { text: 'No' }], answer: 0 },
    { id: 27, q: 'Perché spesso è stata usata impropriamente la parola ragionamento?', choices: [{ text: 'Perché tutto cio che è logico è razionale, ma non tutto ciò che è razionale è logico, e il ragionamento per definizione deve necessariamente essere entrambe le cose, ma non tutti ci arrivano (↓↓↓)' }, { text: 'Non lo so ho fatto il linguistico' }], answer: 0 },
    { id: 28, q: 'Considera la frase: "Da qui vengono i migliori Pieroattori". quante onomatopee conti?', choices: [{ text: '0' }, { text: '1' }, { text: '2' }, { text: 'non lo so sono sordo' }], answer: 0 },
    { id: 29, q: '“benignamente d\'umiltà vestuta” -Donne che avete intelletto d\'amore, Durante degli Alighieri (detto "Dante"). "Umiltà Vestuta" è un esempio di quale figura retorica? ', choices: [{ text: 'Iperbole' }, { text: 'Anastrofe' }, { text: 'Sineddoche' }, { text: 'Chiasmo' }], answer: 1 },
    { id: 30, q: 'Ti sei accort* dell\' errore nella domanda precedente?', choices: [{ text: 'Si (+42 aura)' }, { text: 'No (unlucky)' }], answer: 0 },
    { id: 31, q: 'Da brillanti menti vengono brillanti pieroattori: "ci sono 1x1, 2x2 e 3x3, 2x2 muore, chi lo ha ucciso?"', choices: [{ text: '1x1' }, { text: '3x3' }], answer: 0 },
    { id: 32, q: '"Parlo in spagnolo a Dio, in italiano alle donne, in francese agli uomini e in tedesco al mio cavallo", a chi va attribuito questo celebre aforisma?', choices: [{ text: 'Uno del linguistico' }, { text: 'Carlo V' }, { text: 'Nabucodonosor II' }, { text: 'Jym Nacho' }], answer: 1 },
    { id: 33, q: 'Da dove vengono i migliori Pieroattori?', choices: [{ text: 'sud-ovest di Catanzaro' }, { text: 'ovunque ma non dal linguistico' },  { text: 'dalla domanda 28' }, { text: 'dall\'iperuranio' }], answer: 2 },
    { id: 34, q: 'completa il detto popolare: "_ _ _  non fa male  a nessuno"', choices: [{ text: '3x3' }, { text: '1x1' }, { text: 'python, seppur sia spaventoso'}], answer: 1 },
    { id: 35, q: 'Puoi ringraziarci dopo!', choices: [{ text: 'No lo faccio ora, la buona educazione prima di tutto: Grazie!' }], answer: 0 },
    { id: 36, q: 'Ok adesso puoi fare un bel respiro: il test effettivo è finito le prossime domande servono solo perché ci scoccia scrivere la privacy policy', choices: [{ text: 'Top' }], answer: 0 },
    { id: 37, q: 'Accetti che le tue risposte ed i dati da te inseriti siano utilizzati per far funzionare il nostro servizio?', choices: [{ text: 'Si' }], answer: 0 },
    { id: 38, q: 'Accetti che le tue risposte ed i dati da te inseriti siano lavorati ai sensi di quello e di quell\'altro articolo?',choices: [{ text: 'Si' }], answer: 0 },
    { id: 39, q: 'Ma guardati, hai fatto tutta questa strada, speriamo il punteggio sia sufficiente (devi azzeccarle tutte)!',choices: [{ text: 'Daje speriamo bene' }], answer: 0 },
    { id: 40, q: 'Beh, a questo punto penso sia rimasto ben poco da chiedere...', choices: [{ text: 'finiamo questo test' }], answer: 0 },
    { id: 41, q: 'Vuoi diventare Pieroattore/Pieroattrice?', choices: [{ text: 'Si' }, { text: 'No' }], answer: 0 },
    { id: 42, q: 'Davvero?', img: 'barney.jpg', imgAlt: 'like: fr fr?', choices: [{ text: 'Si' }, { text: 'No' }], answer: 0 },
]

function save(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch (e) { }
}
function load() {
    try { const v = localStorage.getItem(STORAGE_KEY); return v ? JSON.parse(v) : null } catch (e) { return null }
}

// put the whole component template into your HTML for easy editing:
// <template id="app-template"> ... your template here ... </template>
// this JS will pick it up synchronously so createApp(App).mount('#app') can remain as-is
const App = {
    setup() {
        const questions = ref(sampleQuestions)
        const current = ref(0)
        const answers = ref({})
        const name = ref('')
        const startedAt = ref(null)
        const finished = ref(false)

        const stateSnapshot = load()
        if (stateSnapshot) {
            // restore small migration-safe shape
            questions.value = stateSnapshot.questions || sampleQuestions
            current.value = stateSnapshot.current || 0
            answers.value = stateSnapshot.answers || {}
            name.value = stateSnapshot.name || ''
            startedAt.value = stateSnapshot.startedAt || null
            finished.value = stateSnapshot.finished || false
        }

        function choose(idx) {
            if (finished.value) return
            answers.value[questions.value[current.value].id] = idx
            save({ questions: questions.value, current: current.value, answers: answers.value, startedAt: startedAt.value, finished: finished.value })
        }
        function next() {
            if (current.value < questions.value.length - 1) current.value++
            else finish()
            save({ questions: questions.value, current: current.value, answers: answers.value, startedAt: startedAt.value, finished: finished.value })
        }
        function prev() { if (current.value > 0) current.value--; save({ questions: questions.value, current: current.value, answers: answers.value, startedAt: startedAt.value, finished: finished.value }) }
        function start() { startedAt.value = Date.now(); save({ questions: questions.value, current: current.value, answers: answers.value, startedAt: startedAt.value, finished: finished.value }) }
        function finish() { finished.value = true; save({ questions: questions.value, current: current.value, answers: answers.value, startedAt: startedAt.value, finished: finished.value }) }
        function reset() { answers.value = {}; current.value = 0; startedAt.value = null; finished.value = false; save({}); localStorage.removeItem(STORAGE_KEY) }

        const progress = computed(() => Math.round((Object.keys(answers.value).length / questions.value.length) * 100))
        const score = computed(() => {
            let s = 0
            for (const q of questions.value) {
                const a = answers.value[q.id]
                if (a != null && a == q.answer) s++
            }
            return s
        })

        onMounted(() => {
            // register service worker if supported
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('service-worker.js').catch(() => { })
            }
        })

        // persist name together with other state whenever changes happen
        const originalSave = save
        function saveAll() {
            try {
                const state = { questions: questions.value, current: current.value, answers: answers.value, startedAt: startedAt.value, finished: finished.value, name: name.value }
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
            } catch (e) { }
        }

        // small watchers: write to storage when name changes
        // since we don't have a reactivity watcher here (no watch imported), hook name updates via input's v-model binding to saveAll

        // override some actions to call saveAll instead of save for full snapshot
        const chooseOrig = choose
        function chooseAndSave(idx) { chooseOrig(idx); saveAll() }
        const nextOrig = next
        function nextAndSave() { nextOrig(); saveAll() }
        const prevOrig = prev
        function prevAndSave() { prevOrig(); saveAll() }
        const startOrig = start
        function startAndSave() { startOrig(); saveAll() }
        const finishOrig = finish
        function finishAndSave() { finishOrig(); saveAll() }
        const resetOrig = reset
        function resetAndSave() { resetOrig(); saveAll(); localStorage.removeItem(STORAGE_KEY) }

        return { questions, current, answers, name, choose: chooseAndSave, next: nextAndSave, prev: prevAndSave, start: startAndSave, startedAt, finished, finish: finishAndSave, reset: resetAndSave, progress, score }
    },
    // use the template from the host HTML <template id="app-template"> for easy editing.
    // fallback provides a minimal message if the template isn't found.
    template: (document.getElementById('app-template') && document.getElementById('app-template').innerHTML) || '<div style="padding:20px">Template not found. Add a <template id="app-template"> in your HTML.</div>'
}

createApp(App).mount('#app')
