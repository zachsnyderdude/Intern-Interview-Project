// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview - I used AI, YouTube, MDN documents, and articles on Google to LEARN everything I didn’t know how to do, which included learning and understanding the HTTP life cycle (in depth) and
// how to write any of the actual code for the server, client, wrapper classes and the entry point. I did not have AI write anything for me.

// This file, app.js, is to keep my "server" in which USES all 3 of the endpoints we were told to use.
// ---- Start of the Server ---- //

// Imports. Using and importing Express as guided by the instructions.
import express from 'express';

// Creating the actual server named "app".
const app = express();

// Assigning my local port number to the variable PORT so I can use it to turn on my server at the very bottom of this file
const PORT = 3000;

// Customer array creation. Creating an array to hold customer data.
const customerData = []; 

// Middleware. Using express.json instead of JSON.parse() for my middleware becauase you can't use JSON.pares() with express due to it not being valid middleware.
app.use(express.json());

// POST Endpoint
app.post("/customer/create", (req, res) => {

    // Destructuring data from req.body aka the new customers info is being written down. 
    const { username, email, name } = req.body;

    // Console logging to make sure that the right data is showing and was recieved in the program.
    console.log('Info received:', username, email, name);

    // Error handling. Making sure that it throws an error if either three of the details included in the new customer JSON object are missing.
    if (!username || !email || !name) {
        return res.status(400).json({ error: "A username, email and name are all required to create an account."});
    }

    // Giving the object newItem the new data from the request body
    const newCustomer = {
        // Using crypto.randomUUID here so it assigns a random id string to each new customer. (Definitely didn't look this up). It also makes it so it won't ever cause duplicates from a customer deleting their account and 
        // having it accidentally push to the array with the same ID as a previous customer.
        id: crypto.randomUUID(),
        username: req.body.username,
        email: req.body.email,
        name: req.body.name
    }

    // Actually adding the new customer to the array
    customerData.push(newCustomer);

    // Returning a new creation as the customer was successfully created
    return res.status(201).json(newCustomer);

});

// PATCH Endpoint
app.patch("/customer/:customerId", (req, res) => {

    // Destructuring customerId to be able to update individual parts of the customer
    const { customerId } = req.params;

    // Finding the customer in the customerData array so it can actually update the found customer while also assigning it to the variable customer
    const customer = customerData.find((item => item.id === customerId));

    // Checking to see if the customer variable I just created exists. If it doesn't, it throws an error
    if (!customer) {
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

    // Returning a success as the update worked
    return res.status(200).json(customer)

});

// GET Endpoint
app.get("/customer/:customerId", (req, res) => {

    // Destructuring costomerId to have it ready to check against the customer or users possible search
    const { customerId } = req.params;

    // Searching for the item that matches the customerId and then put it in the variable customer
    const customer = customerData.find((item => item.id === customerId));

    // If the variable customer is not found, throw the error
    if (!customer) {
        return res.status(404).json({ error: "No customer found."});
    }

    // Return a success and the JSON object if the customer is valid
    return res.status(200).json(customer);

});

// Bad data checker. If any bad data of some sort was put in or happened on accident, this will catch it. If none of the three endpoints grab the data because its not theirs, this will stop it.
app.use((req, res) => { res.status(404).json({ error: "Route not found" })});

// The line of code to give the server the power to actually turn on and run.
app.listen(PORT, () => { console.log("Server is up and running.")})
