let pass = document.getElementById("pass")
let lampu = document.getElementById("lampu");
let judul = document.getElementById("judul");

function Generate() {

    if (pass.value == "dev tampan"){
        judul.innerHTML = "😎"
        lampu.src = "on.png";
        console.log('test');
    }else {
        judul.innerHTML = "😤"
        alert("password salah")
        lampu.src = "off.png";
    }

}