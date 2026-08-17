let donors = [];


// Register Donor
document.getElementById("donorForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let bloodGroup = document.getElementById("bloodGroup").value;
    let phone = document.getElementById("phone").value;
    let location = document.getElementById("location").value;

    let donor = {
        name: name,
        bloodGroup: bloodGroup,
        phone: phone,
        location: location
    };

    donors.push(donor);

    alert("Donor registered successfully!");

    document.getElementById("donorForm").reset();

    showDonors();
});


// Show Donors
function showDonors() {

    let list = document.getElementById("donorList");

    list.innerHTML = "";

    donors.forEach(function(donor) {

        list.innerHTML += `
            <div class="donor">
                <p>Name: ${donor.name}</p>
                <p>Blood Group: ${donor.bloodGroup}</p>
                <p>Phone: ${donor.phone}</p>
                <p>Location: ${donor.location}</p>
            </div>
        `;
    });
}


// Find Donor
function findDonor() {

    let blood = document.getElementById("searchBlood").value;

    let list = document.getElementById("donorList");

    list.innerHTML = "";

    donors.forEach(function(donor) {

        if (blood == "" || donor.bloodGroup == blood) {

            list.innerHTML += `
                <div class="donor">
                    <p>Name: ${donor.name}</p>
                    <p>Blood Group: ${donor.bloodGroup}</p>
                    <p>Phone: ${donor.phone}</p>
                    <p>Location: ${donor.location}</p>
                </div>
            `;
        }
    });
}


// Emergency Request
document.getElementById("requestForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let patient = document.getElementById("patient").value;
    let blood = document.getElementById("requestBlood").value;
    let hospital = document.getElementById("hospital").value;
    let location = document.getElementById("requestLocation").value;

    alert(
        "Emergency request created!\n" +
        "Patient: " + patient + "\n" +
        "Blood Group: " + blood + "\n" +
        "Hospital: " + hospital
    );

    document.getElementById("requestForm").reset();
});