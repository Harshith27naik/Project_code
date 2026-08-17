const express = require("express");

const app = express();

app.use(express.json());


// Donor data
let donors = [
    {
        id: 1,
        name: "Rahul",
        bloodGroup: "O+",
        phone: "9876543210",
        location: "Mangalore"
    }
];


// Emergency requests
let requests = [
    {
        id: 1,
        patient: "Ravi",
        bloodGroup: "A+",
        hospital: "City Hospital",
        location: "Mangalore",
        status: "Pending"
    }
];


// Home
app.get("/", function(req, res) {
    res.send("Blood Donor API is working");
});


// GET all donors
app.get("/donors", function(req, res) {
    res.json(donors);
});


// GET one donor
app.get("/donors/:id", function(req, res) {

    let id = parseInt(req.params.id);

    let donor = donors.find(function(donor) {
        return donor.id === id;
    });

    if (!donor) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }

    res.json(donor);
});


// POST donor
app.post("/donors", function(req, res) {

    let donor = {
        id: donors.length + 1,
        name: req.body.name,
        bloodGroup: req.body.bloodGroup,
        phone: req.body.phone,
        location: req.body.location
    };

    donors.push(donor);

    res.status(201).json({
        message: "Donor added successfully",
        donor: donor
    });
});


// PUT donor
app.put("/donors/:id", function(req, res) {

    let id = parseInt(req.params.id);

    let donor = donors.find(function(donor) {
        return donor.id === id;
    });

    if (!donor) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }

    donor.name = req.body.name;
    donor.bloodGroup = req.body.bloodGroup;
    donor.phone = req.body.phone;
    donor.location = req.body.location;

    res.json({
        message: "Donor updated successfully",
        donor: donor
    });
});


// DELETE donor
app.delete("/donors/:id", function(req, res) {

    let id = parseInt(req.params.id);

    let index = donors.findIndex(function(donor) {
        return donor.id === id;
    });

    if (index === -1) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }

    donors.splice(index, 1);

    res.json({
        message: "Donor deleted successfully"
    });
});


// GET emergency requests
app.get("/requests", function(req, res) {
    res.json(requests);
});


// POST emergency request
app.post("/requests", function(req, res) {

    let request = {
        id: requests.length + 1,
        patient: req.body.patient,
        bloodGroup: req.body.bloodGroup,
        hospital: req.body.hospital,
        location: req.body.location,
        status: "Pending"
    };

    requests.push(request);

    res.status(201).json({
        message: "Emergency request created",
        request: request
    });
});


// PUT request status
app.put("/requests/:id", function(req, res) {

    let id = parseInt(req.params.id);

    let request = requests.find(function(request) {
        return request.id === id;
    });

    if (!request) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    request.status = req.body.status;

    res.json({
        message: "Request status updated",
        request: request
    });
});


// DELETE emergency request
app.delete("/requests/:id", function(req, res) {

    let id = parseInt(req.params.id);

    let index = requests.findIndex(function(request) {
        return request.id === id;
    });

    if (index === -1) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    requests.splice(index, 1);

    res.json({
        message: "Request deleted successfully"
    });
});


// Start server
app.listen(3000, function() {
    console.log("Server running on http://localhost:3000");
});