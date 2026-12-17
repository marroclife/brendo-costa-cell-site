const modelsDb = {
    apple: [
        { name: "iPhone 11", tier: "standard" },
        { name: "iPhone 11 Pro / Max", tier: "premium" },
        { name: "iPhone 12", tier: "standard" },
        { name: "iPhone 12 Pro / Max", tier: "premium" },
        { name: "iPhone 13", tier: "standard" },
        { name: "iPhone 13 Pro / Max", tier: "premium" },
        { name: "iPhone 14", tier: "premium" },
        { name: "iPhone 14 Pro / Max", tier: "premium" },
        { name: "iPhone 15", tier: "premium" },
        { name: "iPhone 15 Pro / Max", tier: "premium" }
    ],
    samsung: [
        { name: "Galaxy S21 / S21+", tier: "premium" },
        { name: "Galaxy S21 Ultra", tier: "premium" },
        { name: "Galaxy S22 / S22+", tier: "premium" },
        { name: "Galaxy S22 Ultra", tier: "premium" },
        { name: "Galaxy S23 / S23+", tier: "premium" },
        { name: "Galaxy S23 Ultra", tier: "premium" },
        { name: "Galaxy S24 / S24+", tier: "premium" },
        { name: "Galaxy S24 Ultra", tier: "premium" },
        { name: "Galaxy A54 5G", tier: "standard" },
        { name: "Galaxy A55 5G", tier: "standard" },
        { name: "Galaxy A34 / A35", tier: "entry" }
    ],
    xiaomi: [
        { name: "Redmi Note 12", tier: "entry" },
        { name: "Redmi Note 13 / Pro", tier: "standard" },
        { name: "Poco X5 / Pro", tier: "standard" },
        { name: "Poco X6 / Pro", tier: "standard" },
        { name: "Xiaomi 13 Lite", tier: "standard" },
        { name: "Xiaomi 13 / 14 Pro", tier: "premium" }
    ],
    outros: [
        { name: "Motorola Edge 40 / 50", tier: "premium" },
        { name: "Moto G84 5G", tier: "entry" },
        { name: "Outro Modelo Motorola", tier: "standard" },
        { name: "Outro Modelo Android", tier: "standard" }
    ]
};
const issueEstimates = {
    tela: {
        label: "Troca de Tela",
        time: "45 a 90 minutos",
        warranty: "6 Meses a 1 Ano",
        prices: {
            premium: "R$ 790 - R$ 1.690",
            standard: "R$ 380 - R$ 680",
            entry: "R$ 220 - R$ 340"
        }
    },
    placa: {
        label: "Reparo de Placa",
        time: "1 a 3 dias úteis",
        warranty: "90 Dias (Garantia Placa)",
        prices: {
            premium: "R$ 490 - R$ 980",
            standard: "R$ 300 - R$ 550",
            entry: "R$ 220 - R$ 380"
        }
    },
    bateria: {
        label: "Troca de Bateria",
        time: "30 a 60 minutos",
        warranty: "6 Meses (Célula Premium)",
        prices: {
            premium: "R$ 280 - R$ 490",
            standard: "R$ 180 - R$ 280",
            entry: "R$ 130 - R$ 180"
        }
    },
    desoxidacao: {
        label: "Desoxidação Química",
        time: "24 a 48 horas (Secagem + Testes)",
        warranty: "Análise Pós-Banho",
        prices: {
            premium: "R$ 250 - R$ 450",
            standard: "R$ 180 - R$ 300",
            entry: "R$ 150 - R$ 220"
        }
    },
    desbloqueio: {
        label: "consulta de acesso à conta (iCloud/Google)",
        time: "2 a 24 horas",
        warranty: "A confirmar",
        prices: {
            premium: "R$ 350 - R$ 690",
            standard: "R$ 200 - R$ 350",
            entry: "R$ 150 - R$ 250"
        }
    }
};

const el=id=>document.getElementById(id),toggle=el('toggle'),menu=el('menu');
function expand(on){toggle.setAttribute('aria-expanded',String(on));menu.classList.toggle('open',on)}
toggle.onclick=()=>expand(!menu.classList.contains('open'))
menu.onclick=()=>expand(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){expand(false);toggle.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('header'))expand(false)})
function clearMessage(){el("estimate").hidden=true;el('send').hidden=true;el('send').removeAttribute('href');el('message').textContent=''}
document.querySelectorAll('select').forEach(s=>s.onchange=clearMessage)
function updateModels(){const brand=['outros','apple','samsung','xiaomi'][el('brand').selectedIndex];el('model').replaceChildren(new Option('Não sei ou não encontrei'), ...modelsDb[brand].map(v=>new Option(v.name)))}
el('brand').addEventListener('change',updateModels);updateModels()
document.querySelectorAll('[data-fix]').forEach(btn=>btn.onclick=e=>{e.preventDefault();el('fix').value=btn.dataset.fix;clearMessage();el('simulador').scrollIntoView();el('brand').focus({preventScroll:true})})
el('prepare').onclick=()=>{const info=simulate();const msg=['Olá, Brendo Costa Cell! Gostaria de pedir uma avaliação.','Marca: '+el('brand').value,'Modelo: '+el('model').value,'Assunto: '+el('fix').value,'Atendimento: '+el('route').value,...(info?[info]:[]),'Podem confirmar as condições?'].join('\n');el('message').textContent=msg;el('send').href='https://wa.me/5521966778118?text='+encodeURIComponent(msg);el('send').hidden=false}

const brands=['outros','apple','samsung','xiaomi']
el('brand').addEventListener('change',()=>{el('filter').value=''})
el('filter').oninput=()=>{
 updateModels()
 const term=el('filter').value.trim().toLowerCase()
 for(const item of [...el('model').options].slice(1))if(!item.text.toLowerCase().includes(term))item.remove()
 if(el('model').options.length===1)el('model').options[0].text='Sem resultado · consultar modelo'
 clearMessage()
}
function simulate(){
 const model=modelsDb[brands[el('brand').selectedIndex]].find(d=>d.name===el('model').value)
 const issue=issueEstimates[[null,'tela','bateria','placa','desoxidacao',null,'desbloqueio'][el('fix').selectedIndex]]
 const panel=el('estimate')
 panel.hidden=false
 if(!model||!issue){
 panel.textContent='Para este pedido, consulte a assistência. Para simular um reparo, escolha o modelo e o serviço.'
 return ''
 }
 const result='Referência de '+issue.label+': '+issue.prices[model.tier]+' · Prazo: '+issue.time+(el('fix').selectedIndex===6?' · Consulte a equipe sobre titularidade e viabilidade.':' · Garantia: '+issue.warranty)
 panel.textContent=result+'. Valores e condições a confirmar após avaliação.'
 return result
}
document.querySelectorAll('[data-sos]').forEach(b=>b.onclick=()=>el('emergency').showModal())
el('close').onclick=()=>el('emergency').close()
el('restart').onclick=()=>{
 for(const s of document.querySelectorAll('select'))s.selectedIndex=0
 el('filter').value=''
 updateModels();clearMessage();el('brand').focus()
}
