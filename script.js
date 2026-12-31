
const form = document.getElementById("formReservation");
const message = document.getElementById("message");
const liste = document.getElementById("listeReservations");


form.addEventListener("submit", function (event) {
 
  event.preventDefault();

  
  const nom = document.getElementById("nom").value;
  const telephone = document.getElementById("telephone").value;
  const date = document.getElementById("date").value;
  const heure = document.getElementById("heure").value;

  
  const lignes = liste.querySelectorAll("tr");
  let dejaReserve = false;

  for (let i = 0; i < lignes.length; i++) {
    const cellules = lignes[i].children;
    if (cellules[2].textContent === date && cellules[3].textContent === heure) {
      dejaReserve = true;
    }
  }

  
  if (dejaReserve) {
    message.innerHTML = '<div class="alert alert-danger">Ce créneau est déjà réservé. Choisis une autre heure.</div>';
    return;
  }

  
  const ligne = document.createElement("tr");
  ligne.insertCell().textContent = nom;
  ligne.insertCell().textContent = telephone;
  ligne.insertCell().textContent = date;
  ligne.insertCell().textContent = heure;
  liste.appendChild(ligne);


  message.innerHTML = '<div class="alert alert-success">Réservation enregistrée, bon match !</div>';
  form.reset();
});
