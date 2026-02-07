let fase = localStorage.getItem("fase") || 1;
const cont = document.getElementById("fase");

if(fase == 1){
  cont.innerHTML = `
    <svg width="200" height="200" viewBox="0 0 200 200">
      <!-- NOTHING IS DECORATIVE -->
      <polygon points="100,20 180,180 20,180"
               fill="none"
               stroke="#111"
               stroke-width="4"
               id="TRI-IX" />
    </svg>

    <br><br>
    <input id="inp">
  `;

  document.getElementById("inp").addEventListener("keydown", e => {
    if(e.key === "Enter"){
      if(e.target.value.trim().toUpperCase() === "TRI-IX"){
        localStorage.setItem("fase", 2);
        location.reload();
      }
    }
  });
}

if(fase == 2){
  cont.innerHTML = `
    <p>...</p>
  `;
}
