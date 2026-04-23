const numeroWhatsApp = "393331234567"; // <--- INSERISCI QUI IL TUO NUMERO (es: 393331234567)

const serviziData = {
    "Piega": ["Piega base", "Piega biologica", "Piega reset", "Piega wellness"],
    "Trattamenti Capelli": ["Rituale biologico", "Rituale brasiliano"],
    "Trattamenti Cute": ["Sculpenancer", "Argille specifiche", "Scrub detox"],
    "Trattamenti Brasiliani": ["Ricostruzione molecolare", "Laminazione capillare"],
    "Colore": ["Colore HD", "Agricolor (Bio)", "Agricolor completo", "Hennè"],
    "Liscianti": ["Eco Keratin", "Live-in (Anti-umido)", "Lisciante biondi"],
    "Taglio": ["Taglio donna", "Taglio bimba"],
    "Effetti Luce": ["Balayage", "Microlights", "Luccichio", "Light up", "Altro"],
    "Consulenza": ["Consulenza look", "Consulenza cheratina"]
};

const catSelect = document.getElementById('categoria');
const serSelect = document.getElementById('servizio');

catSelect.addEventListener('change', function() {
    serSelect.innerHTML = '<option value="">Seleziona servizio</option>';
    const servizi = serviziData[this.value];
    if (servizi) {
        servizi.forEach(s => {
            let opt = document.createElement('option');
            opt.value = s; opt.innerHTML = s;
            serSelect.appendChild(opt);
        });
    }
});

document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const cognome = document.getElementById('cognome').value;
    const tel = document.getElementById('telefono').value;
    const serv = document.getElementById('servizio').value;
    const data = document.getElementById('data').value;
    const ora = document.getElementById('ora').value;
    const note = document.getElementById('note').value;

    const msg = `Prenotazione:%0A${nome} ${cognome}%0ATel: ${tel}%0AServizio: ${serv}%0AData: ${data}%0AOra: ${ora}%0ANote: ${note}`;
    window.open(`https://wa.me/${numeroWhatsApp}?text=${msg}`, '_blank');
});