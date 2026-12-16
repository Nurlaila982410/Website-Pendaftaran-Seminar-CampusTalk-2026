function tampilData(event) {
        event.preventDefault();
        let form = event.target;
        localStorage.setItem("nama", form.nama.value);
        document.getElementById("nama").innerHTML = form.nama.value;
        document.getElementById("formulir").style.display = "none";
        document.getElementById("hasil").style.display = "block";}