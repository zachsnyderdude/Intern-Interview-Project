// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview - I used AI, YouTube, MDN documents, and articles on Google to LEARN everything I didn’t know how to do, which included learning and understanding the 
// HTTP life cycle (in depth) and how to write any of the actual code for the server, client, wrapper classes and the entry point. I did not have AI write anything for me.

// This file, app.js, is to keep my "server" in which USES all 3 of the endpoints we were told to use.
// ---- Start of the Server ---- //

// Imports. Using and importing Express as guided by the instructions.
import express from 'express';

// Creating the actual server named "app".
const app = express();

// Assigning my local port number to the variable PORT so I can use it to turn on my server at the very bottom of this file
const PORT = 3000;

// Customer array creation. Creating an array to hold customer data.
const customers = []; 

// Middleware. Using express.json instead of JSON.parse() for my middleware becauase you can't use JSON.pares() with express due to it not being valid middleware.
app.use(express.json());

// POST Endpoint
app.post("/customer/create", (req, res) => {

    // Destructuring data from req.body aka the new customers info is being written down. 
    const { username, email, name } = req.body;

    // Console logging to make sure that the right data is showing and was recieved in the program.
    console.log("Info received:", username, email, name);

    // Error handling. Making sure that it throws an error if either three of the details included in the new customer JSON object are missing.
    if (!username || !email || !name) {
        // Console log to show what might be missing in the request
        console.log("[POST /customer/create] 400 Bad Request - Missing required fields", req.body)
        return res.status(400).json({ error: "A username, email and name are all required to create an account."});
    }

    // Giving the object newItem the new data from the request body
    const newCustomer = {
        // Using crypto.randomUUID here so it assigns a random id string to each new customer. (Definitely didn't look this up). It also makes it so it won't ever cause duplicates from a customer deleting their account and 
        // having it accidentally push to the array with the same ID as a previous customer.
        id: crypto.randomUUID(),
        username: username,
        email: email,
        name: name
    }

    // Actually adding the new customer to the array
    customers.push(newCustomer);

    // Console logging to make sure that the info being sent is right
    console.log("Info Response:", newCustomer);

    // Returning a new creation as the customer was successfully created
    return res.status(201).json(newCustomer);

});

// PATCH Endpoint
app.patch("/customer/:customerId", (req, res) => {

    // Destructuring customerId to be able to update individual parts of the customer
    const { customerId } = req.params;

    // Console logging to tell you if the update was actually recieved and to see which fields are being touched.
    console.log("Server received an update:", req.body, customerId);

    // Finding the customer in the customer array so it can actually update the found customer while also assigning it to the variable customer
    const customer = customers.find((existingCustomer => existingCustomer.id === customerId));

    
    
    // Checking to see if the customer variable I just created exists. If it doesn't, it throws an error
    if (!customer) {
        // Console log to show if the customer variable I cretaed exists.
        console.log("[PATCH /customer/:customerId] 404 Not Found - Variable doesn't exist", customerId)
        return res.status(404).json({ error: "No customer found."});
    }

    // Actually starting to update existing items. Checking to see if the username needs to be changed based on what was actually changed in the customers request
    if (req.body.username !== undefined) {
        
        // Assigning customer the new username if the previous conditions were met
        customer.username = req.body.username;
    }

    // Same for email
    if (req.body.email !== undefined) {
        customer.email = req.body.email;
    }

    // Same for name
    if (req.body.name !== undefined) {
        customer.name = req.body.name;
    }

    // Console logging to make sure that the customer update response was sent back
    console.log("Customer Info Response:", customer);

    // Returning a success as the update worked
    return res.status(200).json(customer)

});

// GET Endpoint
app.get("/customer/:customerId", (req, res) => {

    // Destructuring costomerId to have it ready to check against the customer or users possible search
    const { customerId } = req.params;

    // Console logging to make sure that the id is actually being searched.
    console.log("Searching Customer:", customerId);

    // Searching for the existingCustomer that matches the customerId and then put it in the variable customer
    const customer = customers.find((existingCustomer => existingCustomer.id === customerId));

    // If the variable customer is not found, throw the error
    if (!customer) {
        // Console log to show if the customer is missing or not found from the request.
        console.log("[GET /customer/:customerId] 404 Not Found - Missing customer", customerId)
        return res.status(404).json({ error: "No customer found."});
    }

    // Console logging to make sure that the id is actually being responsive
    console.log("Customer Response:", customer);

    // Return a success and the JSON object if the customer is valid
    return res.status(200).json(customer);

});

// Bad data checker. If any bad data of some sort was put in or happened on accident, this will catch it. If none of the three endpoints grab the data because its not theirs, this will stop it.
app.use((req, res) => { res.status(404).json({ error: "Route not found" })});

// The line of code to give the server the power to actually turn on and run.
app.listen(PORT, () => { console.log("Server is up and running.", PORT)})
