// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview - I used AI and YouTube to LEARN everything I didn’t know (which was a lot). I did not have it write anything for me.

// This file, index.js, is the entry point that is run to start using the client (HttpClient.js)
// ---- Start of the Entry Point ---- //

import CreateCustomerRequest from "../dev_modules/lib-http/request/CreateCustomerRequest.js";
import GetCustomerRequest from "../dev_modules/lib-http/request/GetCustomerRequest.js";
import UpdateCustomerRequest from "../dev_modules/lib-http/request/UpdateCustomerRequest.js";
import HttpClient from "../dev_modules/lib-http/HttpClient.js";

let client = new HttpClient();

let newCustomer = {
    "username": "ZachoBeans",
    "email": "zach.steph.snyder@outlook.com",
    "name": "Zach Snyder"
}

let createRequest = new CreateCustomerRequest(newCustomer);
let createResponse = await client.send(createRequest);
let customerId = createResponse.getCustomerId();
console.log("Created Customer ID:", customerId);

let getRequest = new GetCustomerRequest(customerId);
let getResponse = await client.send(getRequest);
let fetchedCustomer = getResponse.getBody();
console.log("Fetched Customer:", fetchedCustomer);

let updatedEmail = {
    "email": "zach.tavernier@gmail.com"
}

let updateRequest = new UpdateCustomerRequest(customerId, updatedEmail);
let updateResponse = await client.send(updateRequest);
let updatedCustomer = updateResponse.getBody();
console.log("Updated Customer:", updatedCustomer);

// Testing to see if the error status codes log and are implemented correctly.
try {
    let badCustReq = new GetCustomerRequest("bad-id");
    let badResp = await client.send(badCustReq);
    let badCust = badResp.getBody();
    console.log("Bad Customer:", badCust);
} catch(error) {
    console.log("Caught", error);
}
