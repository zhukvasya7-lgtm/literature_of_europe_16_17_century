let state = {
    turn: 0,
    gold: 50,
    fame: 50,
    crown: 50,
    selected: { genre: null, hero: null, ending: null }
};

const cards = {
    genre: [
        { id: 'classicism', title: 'Классицизм (Три единства)', desc: 'Строгий разум, долг выше чувств, единство времени, места и действия (Корнель, Расин).' },
        { id: 'baroque', title: 'Барочная трагикомедия', desc: 'Пышность, сон и явь, контрасты, буря страстей и иллюзий (Кальдерон, Лопе де Вега).' },
        { id: 'farce', title: 'Площадной фарс и буффонада', desc: 'Грубый юмор, сатира на знать и церковь, дух карнавала (Мольер, Комедия дель арте).' }
    ],
    hero: [
        { id: 'tragic_prince', title: 'Сомневающийся Принц', desc: 'Рефлексия, меланхолия, поиск истины в прогнившем мире (Гамлет, Сехисмундо).' },
        { id: 'duty_knight', title: 'Герой Долга и Чести', desc: 'Разрывается между любовью и долгом перед королём/семьёй (Родриго из «Сида»).' },
        { id: 'picaro', title: 'Хитроумный Плут (Пикаро)', desc: 'Слуга двух господ, выживающий за счёт ума и насмешки (Ласарильо, Скапен).' }
    ],
    ending: [
        { id: 'mousetrap', title: '«Мышеловка» (Спектакль в спектакле)', desc: 'Разоблачение тайного преступления прямо во время пьесы.' },
        { id: 'deus_ex', title: 'Милость Монарха (Deus ex machina)', desc: 'Мудрый король в финале разрешает все споры и восстанавливает порядок.' },
        { id: 'vanitas', title: 'Vanitas (Суета сует)', desc: 'Жизнь — лишь сон и прах; герои уходят в монастырь или погибают.' }
    ]
};
const scenarios = [
    {
        name: "Кардинал Ришелье (Париж, 1637)",
        era: "Ранний Классицизм",
        request: "«Месье драматург! Париж сходит с ума от вольностей. Мне нужна пьеса, воспитывающая в подданных разум, дисциплину и преклонение перед государственной властью. Никакого балагана!»",
        hint: "Подсказка: Академия требует соблюдения правил Аристотеля, торжества долга над чувством и прославления монархии.",
        evaluate: function(sel) {
            let dGold = 0, dFame = 0, dCrown = 0, text = "";
            if (sel.genre === 'classicism') { dCrown += 20; dGold += 25; text += "Кардинал в восторге от соблюдения трёх единств. "; }
            else if (sel.genre === 'farce') { dCrown -= 30; dFame += 20; text += "Фарс вызвал ярость Кардинала, но чернь хохотала до слёз! "; }
            else { dCrown -= 10; text += "Барочные излишества показались Академии безвкусицей. "; }
            if (sel.hero === 'duty_knight') { dCrown += 15; dFame += 10; text += "Конфликт чести и любви тронул сердца аристократов. "; }
            if (sel.ending === 'deus_ex') { dCrown += 20; dGold += 15; text += "Финал с мудрым правителем принес вам щедрый кошель экю."; }
            if (sel.hero === 'picaro') { dCrown -= 15; text += "Дерзкий слуга на сцене — опасный пример для парижской черни."; }
            return { dGold: dGold, dFame: dFame, dCrown: dCrown, text: text };
        }
    },
    {
        name: "Бледный Принц в трауре (Эльсинор, 1601)",
        era: "Позднее Возрождение / Трагедия мести",
        request: "«Мой дядя занял трон отца слишком поспешно... Сыграйте сегодня вечером нечто такое, что заставит его душу содрогнуться и выдать свою вину перед всем двором!»",
        hint: "Подсказка: Здесь нужна психологическая глубина и знаменитый шекспировский приём театральной провокации.",
        evaluate: function(sel) {
            let dGold = 0, dFame = 0, dCrown = 0, text = "";
            if (sel.ending === 'mousetrap') {
                dFame += 30; dGold += 30; dCrown -= 20;
                text += "Гениально! Узурпатор побледнел и прервал спектакль с криком «Огня!». Весь город говорит о вашей смелости, хотя королевский двор теперь вас ненавидит. ";
            } else {
                dFame -= 10; dGold -= 10;
                text += "Пьеса прошла гладко, но Принц остался разочарован — его дядя даже не моргнул. ";
            }
            if (sel.hero === 'tragic_prince') { dFame += 15; text += "Монологи о бытии и тщете мира попали в самое сердце эпохи."; }
            if (sel.genre === 'farce') { dGold -= 15; dFame -= 15; text += "Шутки на поминках короля оказались неуместными."; }
            return { dGold: dGold, dFame: dFame, dCrown: dCrown, text: text };
        }
    },
    {
        name: "Беглый солдат Тридцатилетней войны (Мадрид, 1635)",
        era: "Испанское Барокко",
        request: "«Война, чума и голод кругом, сеньор! Люди устали от реальности. Покажите нам, что весь этот жестокий мир — лишь мираж, а истина скрыта за гранью сна!»",
        hint: "Подсказка: Эпоха Барокко обожает иллюзии, тему «жизнь есть сон» и бренность земной славы (Vanitas).",
        evaluate: function(sel) {
            let dGold = 0, dFame = 0, dCrown = 0, text = "";
            if (sel.genre === 'baroque') { dFame += 25; dGold += 20; text += "Зрители заворожены барочными метафорами и сменой декораций! "; }
            else if (sel.genre === 'classicism') { dFame -= 15; text += "Сухой рационализм показался зрителям чуждым в эти безумные времена. "; }
            if (sel.ending === 'vanitas') { dFame += 20; dCrown += 10; text += "Напоминание о бренности бытия одобрила даже Инквизиция. "; }
            if (sel.hero === 'tragic_prince' || sel.hero === 'picaro') { dGold += 10; text += "Герой оказался близок уставшей от войны публике."; }
            return { dGold: dGold, dFame: dFame, dCrown: dCrown, text: text };
        }
    },
    {
        name: "Тайный покровитель в маске (Париж, 1664)",
        era: "Высокий Классицизм и Сатира",
        request: "«В высшем свете завелось слишком много святош и лицемеров, прикрывающихся религией ради чужих кошельков. Высмейте их так, чтобы смеялся весь Париж!»",
        hint: "Подсказка: Вспомните «Тартюфа» Мольера. Нужна острая комедия с плутом и спасительным вмешательством короля в финале.",
        evaluate: function(sel) {
            let dGold = 0, dFame = 0, dCrown = 0, text = "";
            if (sel.genre === 'farce') { dFame += 30; dGold += 25; text += "Острая сатира взорвала зал! Лицемеры в ярости, но публика рукоплещет. "; }
            else { dFame -= 15; text += "Слишком серьёзный тон погубил сатирический замысел. "; }
            if (sel.hero === 'picaro') { dFame += 15; text += "Хитроумный слуга блестяще вывел святошу на чистую воду. "; }
            if (sel.ending === 'deus_ex') { dCrown += 25; text += "Финал с проницательным монархом спас вашу труппу от запрета церкви!"; }
            else { dCrown -= 30; text += "Без покровительства короля церковники добились запрета вашей пьесы!"; }
            return { dGold: dGold, dFame: dFame, dCrown: dCrown, text: text };
        }
    }
];
function initGame() {
    renderCards('genre', 'col-genre');
    renderCards('hero', 'col-hero');
    renderCards('ending', 'col-ending');
    loadTurn();
}

function renderCards(category, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    cards[category].forEach(function(card) {
        const div = document.createElement('div');
        div.className = 'card-option';
        const titleSpan = document.createElement('span');
        titleSpan.className = 'card-title';
        titleSpan.innerText = card.title;
        const descSpan = document.createElement('span');
        descSpan.className = 'card-desc';
        descSpan.innerText = card.desc;
        div.appendChild(titleSpan);
        div.appendChild(descSpan);
        div.onclick = function() { selectCard(category, card.id, div); };
        container.appendChild(div);
    });
}

function selectCard(category, id, element) {
    if (document.getElementById('result-box').style.display === 'block') return;
    state.selected[category] = id;
    const siblings = element.parentElement.children;
    for (let i = 0; i < siblings.length; i++) siblings[i].classList.remove('selected');
    element.classList.add('selected');
    document.getElementById('btn-stage').disabled = !(state.selected.genre && state.selected.hero && state.selected.ending);
}

function loadTurn() {
    const scen = scenarios[state.turn];
    document.getElementById('day-num').innerText = state.turn + 1;
    document.getElementById('client-name').innerText = scen.name;
    document.getElementById('client-era').innerText = scen.era;
    document.getElementById('client-request').innerText = scen.request;
    document.getElementById('client-hint').innerText = scen.hint;
    state.selected = { genre: null, hero: null, ending: null };
    document.querySelectorAll('.card-option').forEach(function(el) { el.classList.remove('selected'); });
    document.getElementById('btn-stage').disabled = true;
    document.getElementById('btn-stage').style.display = 'inline-block';
    document.getElementById('result-box').style.display = 'none';
}

function stagePlay() {
    const res = scenarios[state.turn].evaluate(state.selected);
    state.gold += res.dGold;
    state.fame += res.dFame;
    state.crown += res.dCrown;
    document.getElementById('stat-gold').innerText = state.gold;
    document.getElementById('stat-fame').innerText = state.fame;
    document.getElementById('stat-crown').innerText = state.crown;
    document.getElementById('btn-stage').style.display = 'none';
    document.getElementById('result-box').style.display = 'block';
    document.getElementById('res-text').innerText = res.text || "Пьеса сыграна.";
    const effectsBox = document.getElementById('res-effects');
    effectsBox.innerHTML = '';
    [[res.dGold, 'Казна'], [res.dFame, 'Слава'], [res.dCrown, 'Корона']].forEach(function(item) {
        if (item[0] !== 0) {
            const span = document.createElement('span');
            span.className = item[0] > 0 ? 'pos' : 'neg';
            span.innerText = item[1] + ': ' + (item[0] > 0 ? '+' : '') + item[0];
            effectsBox.appendChild(span);
        }
    });
    if (state.turn >= scenarios.length - 1 || state.gold <= 0 || state.crown <= 0) {
        document.getElementById('btn-next').innerText = "Подвести итоги жизни";
    }
}

function nextTurn() {
    state.turn++;
    if (state.gold <= 0 || state.crown <= 0 || state.turn >= scenarios.length) {
        const main = document.getElementById('game-screen');
        main.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'end-screen';
        let title = "Народный кумир", desc = "Ваши комедии и трагедии знает вся улица, хотя при дворе морщат нос.";
        if (state.gold <= 0) { title = "Банкротство"; desc = "Ваши пьесы не окупили даже свечей. Труппа разбежалась."; }
        else if (state.crown <= 0) { title = "Опала и Бастилия"; desc = "Театр заколочен по приказу Короны, а рукописи сожжены."; }
        else if (state.fame >= 90 && state.crown >= 70) { title = "Бессмертный классик"; desc = "Вас обожает и площадь, и сам Король. Вы вошли в учебники!"; }
        else if (state.crown > state.fame) { title = "Придворный драматург"; desc = "Вы богаты и обласканы властью, но народ считает ваши пьесы скучными."; }
        const h2 = document.createElement('h2'); h2.innerText = 'Занавес опускается: ' + title;
        const p = document.createElement('p'); p.innerText = desc;
        const stats = document.createElement('div'); stats.className = 'end-stats';
        stats.innerText = 'Итог: Казна ' + state.gold + ' Экю • Слава ' + state.fame + ' • Корона ' + state.crown;
        const btn = document.createElement('button'); btn.innerText = 'Сыграть новую пьесу';
        btn.onclick = function() { location.reload(); };
        box.appendChild(h2); box.appendChild(p); box.appendChild(stats); box.appendChild(btn);
        main.appendChild(box);
    } else {
        loadTurn();
    }
}

window.onload = initGame;