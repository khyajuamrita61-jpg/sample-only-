function calculatePrice(){

    let flowers =
    Number(document.getElementById("flowers").value);

    let wrap =
    Number(document.getElementById("wrap").value);

    let total =
    flowers + wrap;

    document.getElementById("price").innerHTML =
    "Total: $" + total;
}

function scrollToBouquets(){

    document.getElementById("bouquets")
    .scrollIntoView({
        behavior:"smooth"
    });
}

function validateForm(){

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let message =
    document.getElementById("message").value;

    if(name==="" || email==="" || message===""){

        alert("Please fill all fields.");

        return false;
    }

    alert("Message sent successfully!");

    return true;
}