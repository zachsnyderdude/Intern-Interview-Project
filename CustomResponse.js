// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview

// This file, CustomResponse.js , is to send a response BACK to the client from the server
// ---- Start of the Response Wrapper Classes and Subclasses ---- //

// Class to start the CustomResponse
export class CustomResponse {
    // Constructor for the class
    constructor(body, headers, status) {
        this.body = body;
        this.headers = headers;
        this.status = status;
    }
    
    // --- Getters ---
    // Method to get the body
    getBody() {
        return this.body;
    }

    // Method to get the headers
    getHeaders() {
        return this.headers;
    }

    // Method to get the status codes
    getStatus() {
        return this.status;
    }

    // Methods to get all the customer's actual info
    getCustomerId() {
        return this.body.id;
    }

    getUsername() {
        return this.body.username;
    }

    getEmail() {
        return this.body.email;
    }

    getName() {
        return this.body.name;
    }

    // No setters needed as this is a response. It is not setting anything, it is just sending confirmation responses back.

}

export class CreateCustomerResponse extends CustomResponse {
    constructor(body, headers, status) {
        super(body, headers, status);
    }
}

export class GetCustomerResponse extends CustomResponse {
    constructor(body, headers, status) {
        super(body, headers, status);
    }
}

export class UpdateCustomerResponse extends CustomResponse {
    constructor(body, headers, status) {
        super(body, headers, status);
    }
}