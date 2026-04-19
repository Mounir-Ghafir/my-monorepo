const form = document.getElementById("demande-form")
const nom = document.getElementById("nom")
const prenom = document.getElementById("prenom")
const telephone = document.getElementById("telephone")
const email = document.getElementById("email")
const motif = document.getElementById("motif")
const date = document.getElementById("date")
const table = document.getElementById("corps-tableau")
const previousBtn = document.getElementById("btn-precedent")
const nextBtn = document.getElementById("btn-suivant")
const pageElement = document.getElementById("page-actuelle")
const pagesElement = document.getElementById("pages-totales")
const message = document.getElementById("message-section")
const counter = document.getElementById("compteur-demandes")
const searchInput = document.getElementById("search")
const searchBtn = document.getElementById("search-btn")
const resetBtn = document.getElementById("reset-btn")




let page = 1
let pages
let begin = 0
let end = 5
let steps = 5
let demandes = JSON.parse(localStorage.getItem("demandes")) || []
let length



form.addEventListener("submit", function(event) {
    event.preventDefault()
    checkForm()
})

nextBtn.addEventListener("click", next)

previousBtn.addEventListener("click", previous)

searchBtn.addEventListener("click", search)

resetBtn.addEventListener("click", resetSearch)




function next() {
    page++
    begin += steps
    end += steps
    loadPage()
}

function previous() {
    page--
    begin -= steps
    end -= steps
    loadPage()
}

function loadPage() {
    table.innerHTML = ''
    pages = Math.ceil(demandes.length / steps)
    length = demandes.length
    for(let i = begin ; i < end ; i++) {
        showDemandes(demandes[i])
    }
}


function createId() {
    let id = crypto.randomUUID()
    return id
}


function search() {
    const searchValue = searchInput.value.trim().toLowerCase()
    
    if(!searchValue) {
        loadPage()
        return
    }
    
    table.innerHTML = ''

    const filteredDemandes = demandes.filter(demande => 
    demande.nom.toLowerCase().includes(searchValue) ||
    demande.prenom.toLowerCase().includes(searchValue) ||
    demande.telephone.includes(searchValue) ||
    demande.email.toLowerCase().includes(searchValue)
    );

    length = filteredDemandes.length
    pages = Math.ceil(filteredDemandes.length / steps)

    filteredDemandes.forEach(demande => showDemandes(demande));
}

function resetSearch() {
    searchInput.value = ''
    loadPage()
}

function addDemande() {
    let demande = {
        nom: nom.value,
        prenom: prenom.value,
        telephone: telephone.value,
        email: email.value,
        motif: motif.value,
        date: date.value,
        id: createId(),
    }
    demandes.push(demande)
    localStorage.setItem("demandes", JSON.stringify(demandes))
    length++
    loadPage()
    form.reset()
}


function deleteDemande(id) {
    let index = demandes.findIndex(demande => demande.id === id)
    demandes.splice(index,1)
    length--
    localStorage.setItem("demandes", JSON.stringify(demandes))
    if (Math.ceil(demandes.length / steps) < pages && page !== 1) {
        previous()
    } else {
        loadPage()
    }
    
}



function showDemandes(demande) {

    if(demande === undefined) {
        return
    }

    demandesLength()

    const tr = document.createElement("tr")
    tr.innerHTML += `
    <td data-label="Nom">${demande.nom}</td>
    <td data-label="Prénom">${demande.prenom}</td>
    <td data-label="Téléphone">${demande.telephone}</td>
    <td data-label="Email">${demande.email}</td>
    <td data-label="Motif">${demande.motif}</td>
    <td data-label="Date">${demande.date}</td>
    <td data-label="Actions"><button class="del-btn">supprimer</button></td>`

    const delBtn = tr.querySelector(".del-btn")
    delBtn.addEventListener("click",() => deleteDemande(demande.id))

    table.appendChild(tr)

    pageElement.textContent = page
    pagesElement.textContent = pages

    if(demandes.length > steps) {
        nextBtn.disabled = false
    }

    if(pages === page) {
        nextBtn.disabled = true
    }

    if(page > 1) {
        previousBtn.disabled = false
    }

    if(page === 1) {
        previousBtn.disabled = true
    }
}

function demandesLength() {
    counter.innerHTML = `${length} demande(s) enregistrée(s)`
}



function checkForm() {
    message.innerHTML = ""
    if(!nom.value.trim() || !prenom.value.trim() || !motif.value.trim() || !date.value) {
        let p = document.createElement("p")
        p.id = "fail"
        p.textContent = "Veuillez compléter les champs obligatoires"
        message.appendChild(p)
    }else {
        let p = document.createElement("p")
        p.id = "success"
        p.textContent = "Demande ajoutée"
        message.appendChild(p)
        addDemande()
    }
    message.style.display = "block"
    setTimeout(() => {
        message.style.display = "none"
    },1500)
}



loadPage()


