function login() {
    window.location.href = "home.html";
}

function simpanData() {
    alert("Data berhasil disimpan!");
}

function logout() {
    let yakin = confirm("Yakin mau logout?");
    if (yakin) {
        window.location.href = "index.html";
    }
}