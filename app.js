let state = { block: 'A', floor: 1, targetId: null, targetBlock: null, targetFloor: null, startLocation: 'A1' };

const config = {
    'A': { floors: [1, 2] },
    'B': { floors: [1, 2, 3] }
};

// БАЗА ДАННЫХ АУДИТОРИЙ
const roomsDatabase = {
    "r301": { title: "301 - Психология каанасы", desc: "Студенттер үчүн психологиялык сабактар өтүлөт." },
    "r302": { title: "302 - Окуу аудиториясы", desc: "Жалпы лекциялык каана. Эң чоң аудитория." },
    "r303": { title: "303 - Костюмду көркөм долбоорлоо каанасы", desc: "Дизайн жана мода багыты." },
    "r304": { title: "304 - Психологиялык лаборатория каанасы", desc: "Жооптуу окутуучу: п.и.к. Акматова Уларкан Жидебаевна." },
    "r305": { title: "305 - Тигүү буюмдар технологиясы каанасы", desc: "Практикалык сабактар үчүн тигүү машиналары бар." },
    "r306": { title: "306 - Компьютердик-технологиялык каанасы", desc: "IT жана компьютердик моделдөө." },
    "r307": { title: "307 - Тигүү буюмдарынын материалдары каанасы", desc: "Материал таануу сабактары." },
    "r308": { title: "308 - Сүрөт жана жан жазуу каанасы", desc: "Сүрөтчүлөр жана архитекторлор үчүн." },
    "r309": { title: "309 - «Грация» эксперименталдык лабораториясы", desc: "Жаңы коллекцияларды иштеп чыгуу борбору." },
    "r310": { title: "310 - Кийимдердин тарыхы каанасы", desc: "Тарыхый костюмдарды изилдөө." },
    "r311": { title: "311 - Өнөр каанасы", desc: "Кол өнөрчүлүк жана чыгармачылык." },
    "r312": { title: "312 - Окуу аудиториясы", desc: "Жалпы лекциялык каана." },
    "r314": { title: "314 - Дизайн студия каанасы", desc: "Байланыш түйүнү (телефон) орнотулган каана." },
    "r315": { title: "315 - Кафедра", desc: "«Колдонмо механика, технология жана көркөм долбоорлоо» кафедрасы." },
    "r316": { title: "316 - Кафедра", desc: "Педагогика жана психология кафедрасы." },
    "r201": { title: "201 - Компьютердик архитектурасы", desc: "Жана системалык программалоо каанасы." },
    "r202": { title: "202 - Маалыматтык системалар", desc: "Маалыматтык системалар жана технологиялар каанасы." },
    "r203": { title: "203 - Компьютердик графика", desc: "«Компьютердик графика» каанасы." },
    "r204": { title: "204 - Робототехника", desc: "«Робототехника» каанасы." },
    "r205": { title: "205 - Программалоо тилдери", desc: "«Программалоо тилдери» каанасы." },
    "r206": { title: "206 - Лекциялык каана", desc: "Жалпы лекциялык каана." },
    "r207": { title: "207 - Лаборатория", desc: "Электротехника жана электрдик коопсуздук лабораториясы." },
    "r208": { title: "208 - Электр менен камсыздоо", desc: "Практикалык каана." },
    "r209": { title: "209 - Илим изилдөө борбору", desc: "«Маалыматтык технологиялар» илим изилдөө борбору." },
    "r210": { title: "210 - Лекциялык каана", desc: "Жалпы лекциялык каана." },
    "r212": { title: "212 - Графикалык программалар", desc: "Практикалык каана." },
    "r214": { title: "214 - Кафедра башчысы", desc: "«КТжЭ» каф. баш., т.и.к., доцент Өмүрбекова Гүлзат Кочкорбаевна." },
    "r215": { title: "215 - Окутуучулар каанасы", desc: "«КТжЭ» кафедрасы, окутуучулар каанасы." },
    "aktoviy": { title: "Актовый зал", desc: "Университеттин башкы жыйындар залы." },
    "sport": { title: "Спортзал", desc: "Спортзалга кирүү атайын өтмөк аркылуу." },
    "biblioteka": { title: "Библиотека", desc: "Китептер жана окуу залдары." },
    "razd1": { title: "Раздевалка 1", desc: "Спортзалга кирүү алдындагы кийим алмаштыруучу бөлмө." },
    "razd2": { title: "Раздевалка 2", desc: "Спортзалга кирүү алдындагы кийим алмаштыруучу бөлмө." },
    "kab1": { title: "Кабинка 1", desc: "Спортзалга караштуу кабинка." },
    "kab2": { title: "Кабинка 2", desc: "Спортзалга караштуу кабинка." }
};

window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    const loc = params.get('loc');

    if (loc === 'B2') { state.block = 'B'; state.floor = 2; state.startLocation = 'B2'; } 
    else if (loc === 'B3') { state.block = 'B'; state.floor = 3; state.startLocation = 'B3'; } 
    else { state.block = 'A'; state.floor = 1; state.startLocation = 'A1'; }

    updateUI();
    if (loc) document.getElementById('user-status').innerText = "📍 QR-код отсканирован. Куда пойдем?";
};

function changeBlock(b) {
    state.block = b; state.floor = 1; state.targetId = null;
    closeInfo(); updateUI();
}

function updateUI() {
    document.getElementById('btn-A').classList.toggle('active', state.block === 'A');
    document.getElementById('btn-B').classList.toggle('active', state.block === 'B');
    updateFloorButtons(); renderMap();
}

function updateFloorButtons() {
    const container = document.getElementById('floor-buttons');
    container.innerHTML = "";
    config[state.block].floors.forEach(f => {
        const btn = document.createElement('button');
        btn.className = `btn-nav ${f === state.floor ? 'active' : ''}`;
        btn.innerText = `${f} ЭТАЖ`;
        btn.onclick = () => { state.floor = f; closeInfo(); updateUI(); };
        container.appendChild(btn);
    });
}

function showRoomInfo(roomId) {
    const card = document.getElementById('room-info-card');
    const room = roomsDatabase[roomId] || { title: roomId.replace('r', '').toUpperCase(), desc: "Информация временно недоступна." };

    document.getElementById('info-title').innerText = room.title;
    document.getElementById('info-text').innerText = room.desc;
    document.getElementById('info-floor').innerText = state.floor;
    document.getElementById('info-block').innerText = state.block;

    card.classList.add('active');
}

function closeInfo() {
    document.getElementById('room-info-card').classList.remove('active');
}

function renderMap() {
    const display = document.getElementById('map-display');
    const title = document.getElementById('map-title');
    title.innerText = `Блок ${state.block} • ${state.floor} Этаж`;
    
    let svgBody = ""; let viewBox = "0 0 1000 600"; 

    // ==========================================
    // БЛОК А
    // ==========================================
    if (state.block === 'A' && state.floor === 1) {
        svgBody = `
            <rect x="100" y="50" width="500" height="400" fill="#f8f9fa" />
            <text x="350" y="250" class="label" style="opacity:0.1; font-size:40px;">ФОЙЕ</text>
            <g id="vhod1"><rect x="70" y="200" width="30" height="60" fill="#ffcc00" stroke="#000"/><text x="35" y="235" class="label-small">ВХОД 1</text></g>
            <g id="vhod2"><rect x="70" y="320" width="30" height="60" fill="#ffcc00" stroke="#000"/><text x="35" y="355" class="label-small">ВХОД 2</text></g>
            <g id="vhodB"><rect x="350" y="20" width="80" height="30" fill="#ffcc00" stroke="#000"/><text x="390" y="10" class="label-small">БЛОК Б</text></g>
            
            <g id="aktoviy" onclick="showRoomInfo('aktoviy')"><rect x="600" y="50" width="350" height="150" class="room"/><text x="775" y="130" class="label" style="font-size:20px;">АКТОВЫЙ ЗАЛ</text></g>
            
            <g id="rA1_1" onclick="showRoomInfo('rA1_1')"><rect x="600" y="200" width="100" height="50" class="room"/><text x="650" y="230" class="label">АУД 1</text></g>
            <g id="rA1_2" onclick="showRoomInfo('rA1_2')"><rect x="600" y="250" width="100" height="50" class="room"/><text x="650" y="280" class="label">АУД 2</text></g>
            
            <g id="razd1" onclick="showRoomInfo('razd1')"><rect x="600" y="300" width="50" height="40" class="room"/><text x="625" y="325" class="label-small" style="font-size:9px;">РАЗД</text></g>
            <g id="kab1" onclick="showRoomInfo('kab1')"><rect x="650" y="300" width="50" height="40" class="room"/><text x="675" y="325" class="label-small" style="font-size:9px;">КАБ</text></g>
            
            <rect x="550" y="340" width="150" height="40" fill="#e2e8f0" />
            <text x="650" y="365" class="label-small" style="fill: #475569; font-weight: bold;">ПРОХОД ➜</text>

            <g id="razd2" onclick="showRoomInfo('razd2')"><rect x="600" y="380" width="50" height="40" class="room"/><text x="625" y="405" class="label-small" style="font-size:9px;">РАЗД</text></g>
            <g id="kab2" onclick="showRoomInfo('kab2')"><rect x="650" y="380" width="50" height="40" class="room"/><text x="675" y="405" class="label-small" style="font-size:9px;">КАБ</text></g>
            
            <g id="sport" onclick="showRoomInfo('sport')"><rect x="700" y="200" width="250" height="220" class="room"/><text x="825" y="310" class="label" style="font-size:20px;">СПОРТЗАЛ</text></g>
            
            <g id="rA1_3" onclick="showRoomInfo('rA1_3')"><rect x="100" y="450" width="250" height="100" class="room"/><text x="225" y="505" class="label" style="font-size:18px;">АУД 3</text></g>
            <g id="corridor2"><rect x="350" y="450" width="100" height="100" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/><text x="400" y="505" class="label-small" fill="#6366f1">2 ЭТАЖ ⤴</text></g>
            <g id="stairsA"><rect x="450" y="450" width="150" height="100" fill="#d1c4e9" class="room"/><text x="525" y="505" class="label">ЛЕСТНИЦА</text></g>
        `;
    } 
    else if (state.block === 'A' && state.floor === 2) {
        svgBody = `
            <rect x="50" y="150" width="750" height="100" fill="#eee" />
            <g id="biblioteka" onclick="showRoomInfo('biblioteka')"><rect x="50" y="30" width="750" height="120" class="room"/><text x="425" y="95" class="label" style="font-size:18px;">БИБЛИОТЕКА</text></g>
            <g id="chitalniy"><rect x="50" y="250" width="750" height="120" class="room"/><text x="425" y="315" class="label" style="font-size:18px;">ЧИТАЛЬНЫЙ ЗАЛ</text></g>
            <g id="stairsA_out"><rect x="800" y="250" width="120" height="120" fill="#d1c4e9" class="room"/><text x="860" y="315" class="label-small">ЛЕСТНИЦА</text></g>
        `;
        viewBox = "0 0 950 400";
    }

    // ==========================================
    // БЛОК Б
    // ==========================================
    else if (state.block === 'B') {
        let f = state.floor;
        if (f === 1) {
            svgBody = `
                <rect x="100" y="150" width="1000" height="100" fill="#f0f0f0" />
                <text x="600" y="210" class="label" style="opacity:0.3; font-size:24px;">АУДИТОРИЙ НЕТ</text>
                <g id="stairsLeft1"><rect x="200" y="250" width="100" height="120" fill="#ffcc00" class="room"/><text x="250" y="315" class="label-small">ЛЕСТН. 1</text></g>
                <g id="stairsRight1"><rect x="1000" y="250" width="100" height="120" fill="#ffcc00" class="room"/><text x="1050" y="315" class="label-small">ЛЕСТН. 2</text></g>
            `;
            viewBox = "0 0 1200 450";
        } 
        else if (f === 2) {
            svgBody = `
                <path d="M 100 150 L 1100 150 L 1100 400 L 1000 400 L 1000 250 L 100 250 Z" fill="#f0f0f0" />
                <g id="r210" onclick="showRoomInfo('r210')"><rect x="0" y="30" width="100" height="340" class="room"/><text x="50" y="200" class="label">210</text></g>
                <g id="r209" onclick="showRoomInfo('r209')"><rect x="100" y="30" width="125" height="120" class="room"/><text x="162.5" y="95" class="label">209</text></g>
                <g id="r208" onclick="showRoomInfo('r208')"><rect x="225" y="30" width="125" height="120" class="room"/><text x="287.5" y="95" class="label">208</text></g>
                <g id="r207" onclick="showRoomInfo('r207')"><rect x="350" y="30" width="125" height="120" class="room"/><text x="412.5" y="95" class="label">207</text></g>
                <g id="r206" onclick="showRoomInfo('r206')"><rect x="475" y="30" width="125" height="120" class="room"/><text x="537.5" y="95" class="label">206</text></g>
                <g id="r205" onclick="showRoomInfo('r205')"><rect x="600" y="30" width="125" height="120" class="room"/><text x="662.5" y="95" class="label">205</text></g>
                <g id="r204" onclick="showRoomInfo('r204')"><rect x="725" y="30" width="125" height="120" class="room"/><text x="787.5" y="95" class="label">204</text></g>
                <g id="r203" onclick="showRoomInfo('r203')"><rect x="850" y="30" width="125" height="120" class="room"/><text x="912.5" y="95" class="label">203</text></g>
                <g id="r202" onclick="showRoomInfo('r202')"><rect x="975" y="30" width="125" height="120" class="room"/><text x="1037.5" y="95" class="label">202</text></g>
                <g id="r201" onclick="showRoomInfo('r201')"><rect x="1100" y="30" width="100" height="340" class="room"/><text x="1150" y="200" class="label">201</text></g>

                <g id="r211" onclick="showRoomInfo('r211')"><rect x="100" y="250" width="100" height="120" class="room"/><text x="150" y="315" class="label">211</text></g>
                <g id="stairsLeft2"><rect x="200" y="250" width="100" height="120" fill="#ffcc00" class="room"/><text x="250" y="315" class="label-small">ЛЕСТН. 1</text></g>
                <g id="r212" onclick="showRoomInfo('r212')"><rect x="300" y="250" width="125" height="120" class="room"/><text x="362.5" y="315" class="label">212</text></g>
                <g id="dekanat2" onclick="showRoomInfo('dekanat2')"><rect x="425" y="250" width="275" height="120" style="fill:#fff9c4;" class="room"/><text x="562.5" y="315" class="label">КАБИНЕТ / ДЕКАНАТ</text></g>
                
                <g id="r214" onclick="showRoomInfo('r214')"><rect x="700" y="250" width="150" height="120" class="room"/><text x="775" y="315" class="label">214</text></g>
                <g id="r215" onclick="showRoomInfo('r215')"><rect x="850" y="250" width="150" height="120" class="room"/><text x="925" y="315" class="label">215</text></g>
                
                <g id="stairsRight2"><rect x="1000" y="250" width="100" height="120" fill="#ffcc00" class="room"/><text x="1050" y="315" class="label-small">ЛЕСТН. 2</text></g>
            `;
            viewBox = "0 0 1200 450";
        }
        else if (f === 3) {
            svgBody = `
                <path d="M 100 150 L 1100 150 L 1100 400 L 1000 400 L 1000 250 L 100 250 Z" fill="#f0f0f0" />
                <g id="r310" onclick="showRoomInfo('r310')"><rect x="0" y="30" width="100" height="340" class="room"/><text x="50" y="200" class="label">310</text></g>
                <g id="r309" onclick="showRoomInfo('r309')"><rect x="100" y="30" width="125" height="120" class="room"/><text x="162.5" y="95" class="label">309</text></g>
                <g id="r308" onclick="showRoomInfo('r308')"><rect x="225" y="30" width="125" height="120" class="room"/><text x="287.5" y="95" class="label">308</text></g>
                <g id="r307" onclick="showRoomInfo('r307')"><rect x="350" y="30" width="125" height="120" class="room"/><text x="412.5" y="95" class="label">307</text></g>
                <g id="r306" onclick="showRoomInfo('r306')"><rect x="475" y="30" width="125" height="120" class="room"/><text x="537.5" y="95" class="label">306</text></g>
                <g id="r305" onclick="showRoomInfo('r305')"><rect x="600" y="30" width="125" height="120" class="room"/><text x="662.5" y="95" class="label">305</text></g>
                <g id="r304" onclick="showRoomInfo('r304')"><rect x="725" y="30" width="125" height="120" class="room"/><text x="787.5" y="95" class="label">304</text></g>
                <g id="r303" onclick="showRoomInfo('r303')"><rect x="850" y="30" width="125" height="120" class="room"/><text x="912.5" y="95" class="label">303</text></g>
                <g id="r302" onclick="showRoomInfo('r302')"><rect x="975" y="30" width="125" height="120" class="room"/><text x="1037.5" y="95" class="label">302</text></g>
                <g id="r301" onclick="showRoomInfo('r301')"><rect x="1100" y="30" width="100" height="340" class="room"/><text x="1150" y="200" class="label">301</text></g>

                <g id="r311" onclick="showRoomInfo('r311')"><rect x="100" y="250" width="100" height="120" class="room"/><text x="150" y="315" class="label">311</text></g>
                <g id="stairsLeft3"><rect x="200" y="250" width="100" height="120" fill="#ffcc00" class="room"/><text x="250" y="315" class="label-small">ЛЕСТН. 1</text></g>
                
                <g id="r312" onclick="showRoomInfo('r312')"><rect x="300" y="250" width="150" height="120" class="room"/><text x="375" y="315" class="label">312</text></g>
                <g id="r314" onclick="showRoomInfo('r314')"><rect x="450" y="250" width="150" height="120" class="room"/><text x="525" y="315" class="label">314</text><text x="525" y="340" font-size="16">📞</text></g>
                <g id="r315" onclick="showRoomInfo('r315')"><rect x="600" y="250" width="250" height="120" class="room"/><text x="725" y="315" class="label">315</text></g>
                <g id="r316" onclick="showRoomInfo('r316')"><rect x="850" y="250" width="150" height="120" class="room"/><text x="925" y="315" class="label">316</text></g>
                
                <g id="stairsRight3"><rect x="1000" y="250" width="100" height="120" fill="#ffcc00" class="room"/><text x="1050" y="315" class="label-small">ЛЕСТН. 2</text></g>
            `;
            viewBox = "0 0 1200 450";
        }
    }

    display.innerHTML = `<svg id="main-svg" viewBox="${viewBox}">${svgBody}</svg>`;
    
    if(state.targetId && state.block === state.targetBlock && state.floor === state.targetFloor) {
        const t = document.getElementById(state.targetId);
        if(t) t.querySelector('rect').classList.add('highlight');
    }

    const pathSVG = drawPath();
    if (pathSVG) document.getElementById('main-svg').innerHTML += pathSVG;
}

// ЛОГИКА ОТРИСОВКИ МАРШРУТОВ
function drawPath() {
    if (!state.targetId) return "";
    
    if (state.block !== state.targetBlock || state.floor !== state.targetFloor) {
        if (state.block === 'A' && state.floor === 1) {
            let startX = 100, startY = 230; 
            if (state.startLocation === 'B2' || state.startLocation === 'B3') { startX = 390; startY = 50; } 
            if (state.targetBlock === 'B') return `<polyline points="${startX},${startY} 390,${startY} 390,50" class="nav-path" /><circle cx="390" cy="50" r="6" fill="#ef4444" />`;
            if (state.targetFloor === 2) return `<polyline points="${startX},${startY} 525,${startY} 525,450" class="nav-path" /><circle cx="525" cy="450" r="6" fill="#ef4444" />`;
        }
        return "";
    }

    const target = document.getElementById(state.targetId);
    if (!target) return "";

    const r = target.querySelector('rect');
    let tx = parseInt(r.getAttribute('x')) + (parseInt(r.getAttribute('width'))/2);
    let ty = parseInt(r.getAttribute('y')) + (parseInt(r.getAttribute('height'))/2);
    
    if (state.block === 'A' && state.floor === 1) {
        let startX = 100, startY = 230; 
        if (state.startLocation === 'B2' || state.startLocation === 'B3') { startX = 390; startY = 50; } 
        
        if (state.targetId === 'sport') {
            return `<polyline points="${startX},${startY} 550,${startY} 550,360 750,360" class="nav-path" /><circle cx="750" cy="360" r="6" fill="#ef4444" />`;
        }
        if (state.targetId === 'razd1' || state.targetId === 'kab1') {
            return `<polyline points="${startX},${startY} 550,${startY} 550,360 ${tx},360 ${tx},320" class="nav-path" /><circle cx="${tx}" cy="320" r="6" fill="#ef4444" />`;
        }
        if (state.targetId === 'razd2' || state.targetId === 'kab2') {
            return `<polyline points="${startX},${startY} 550,${startY} 550,360 ${tx},360 ${tx},400" class="nav-path" /><circle cx="${tx}" cy="400" r="6" fill="#ef4444" />`;
        }

        if (state.targetId === 'rA1_3' || state.targetId === 'stairsA') {
            tx = parseInt(r.getAttribute('x')) + (parseInt(r.getAttribute('width'))/2);
            ty = parseInt(r.getAttribute('y'));
            return `<polyline points="${startX},${startY} 300,${startY} 300,${ty} ${tx},${ty}" class="nav-path" /><circle cx="${tx}" cy="${ty}" r="6" fill="#ef4444" />`;
        }
        return `<polyline points="${startX},${startY} 550,${startY} 550,${ty} ${tx},${ty}" class="nav-path" /><circle cx="${tx}" cy="${ty}" r="6" fill="#ef4444" />`;
    }
    
    if (state.block === 'B') {
        let startX = 1050; // Центр Лестницы 2
        let startY = 250;
        
        if (state.targetId === 'r310' || state.targetId === 'r210') {
            tx = 100; ty = 200;
            return `<polyline points="${startX},${startY} ${startX},200 ${tx},${ty}" class="nav-path" /><circle cx="${tx}" cy="${ty}" r="6" fill="#ef4444" />`;
        }
        if (state.targetId === 'r301' || state.targetId === 'r201') {
            tx = 1100; ty = 200;
            return `<polyline points="${startX},${startY} ${startX},200 ${tx},${ty}" class="nav-path" /><circle cx="${tx}" cy="${ty}" r="6" fill="#ef4444" />`;
        }
        return `<polyline points="${startX},${startY} ${startX},200 ${tx},200 ${tx},${ty}" class="nav-path" /><circle cx="${tx}" cy="${ty}" r="6" fill="#ef4444" />`;
    }
    
    if (state.block === 'A' && state.floor === 2) {
        return `<polyline points="860,250 860,200 ${tx},200 ${tx},${ty}" class="nav-path" /><circle cx="${tx}" cy="${ty}" r="6" fill="#ef4444" />`;
    }
    return "";
}

function searchRoom() {
    const val = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!val) return;
    
    document.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight'));
    closeInfo();
    
    let targetBlock = 'B';
    let targetFloor = 1;
    let foundId = null;

    for (let key in roomsDatabase) {
        if (key.includes(val) || roomsDatabase[key].title.toLowerCase().includes(val) || roomsDatabase[key].desc.toLowerCase().includes(val)) {
            foundId = key;
            break;
        }
    }

    if (!foundId) {
        if (val.startsWith('2')) { foundId = 'r' + val; }
        else if (val.startsWith('3')) { foundId = 'r' + val; }
        else if (val === "ауд 1" || val === "1") { foundId = "rA1_1"; }
        else if (val === "ауд 2" || val === "2") { foundId = "rA1_2"; }
        else if (val === "ауд 3" || val === "3") { foundId = "rA1_3"; }
        else if (val.includes("разд")) { foundId = "razd1"; targetBlock = 'A'; targetFloor = 1; }
        else if (val.includes("кабинк")) { foundId = "kab1"; targetBlock = 'A'; targetFloor = 1; }
        else if (val.includes("спорт")) { foundId = "sport"; targetBlock = 'A'; }
        else if (val.includes("актов")) { foundId = "aktoviy"; targetBlock = 'A'; }
        else if (val === "библиотека" || val.includes("читал")) { foundId = "biblioteka"; targetBlock = 'A'; targetFloor = 2; }
        else if (val.includes("кабинет") || val.includes("деканат")) { foundId = "dekanat2"; targetBlock = 'B'; targetFloor = 2; }
    }

    if (!foundId || !document.getElementById(foundId)) {
        alert("Не найдено. Попробуйте: 301, Психология, 205...");
        return;
    }

    state.targetId = foundId;

    if (foundId.startsWith('rA') || foundId === 'aktoviy' || foundId === 'sport' || foundId.startsWith('razd') || foundId.startsWith('kab')) {
        targetBlock = 'A'; targetFloor = 1;
    } else if (foundId === 'biblioteka') {
        targetBlock = 'A'; targetFloor = 2;
    } else if (foundId.startsWith('r2') || foundId === 'dekanat2') {
        targetBlock = 'B'; targetFloor = 2;
    } else if (foundId.startsWith('r3')) {
        targetBlock = 'B'; targetFloor = 3;
    }

    state.targetBlock = targetBlock;
    state.targetFloor = targetFloor;
    
    if (state.startLocation === 'B2' || state.startLocation === 'B3') {
        state.block = targetBlock; state.floor = targetFloor;
        updateUI();
        document.getElementById('user-status').innerText = "📍 Маршрут от вашей точки построен!";
        showRoomInfo(foundId);
    } else {
        state.block = 'A'; state.floor = 1; updateUI();
        
        if (targetBlock === 'A' && targetFloor === 1) {
            document.getElementById('user-status').innerText = "📍 Маршрут построен!";
            showRoomInfo(foundId);
        } else {
            if (targetBlock === 'B') document.getElementById('user-status').innerText = "📍 Идите к переходу в Блок Б...";
            else document.getElementById('user-status').innerText = "📍 Идите к лестнице на 2 этаж...";
            
            setTimeout(() => {
                state.block = targetBlock; state.floor = targetFloor;
                updateUI(); 
                document.getElementById('user-status').innerText = "📍 Идите по коридору до двери!";
                showRoomInfo(foundId); 
            }, 2500);
        }
    }
}

document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') searchRoom();
});