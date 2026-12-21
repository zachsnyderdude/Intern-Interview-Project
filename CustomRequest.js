// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview

// This file, CustomRequest.js, is to send a request from the client TO the server for data
// ---- Start of the Request Class ---- //

// Class to start the CustomRequest
export class CustomRequest {
    // Constructor for the class
    constructor(path, method, headers, body) {
        this.path = path;
        this.headers = headers;
        this.method = method;
        this.body = body;
    }
    // Method to get the body

    // Method to set the body
    setBody(string, body) {

    }

}

// These request classes are here so when you send this data through each request to client.send(req) the client can find it.
class CreateCustomerRequest {
    
    constructor(data) {
    this.method = "POST";
    this.path = "/customer/create";
    this.data = data;
    }
}


class GetCustomerRequest {

    constructor() {
    this.method = "GET";
    this.path = "/customer/:customerId";
    }
}

class UpdateCustomerRequest {
    
    constructor() {
    this.method = "PATCH";
    this.path = "/customer/";
    this.data = "";
    }
}