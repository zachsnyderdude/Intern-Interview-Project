// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview

// This file, CustomRequest.js, is to send a request from the client TO the server for data
// ---- Start of the Request Wrapper Classes and Subclasses ---- //

// Class to start the CustomRequest
export class CustomRequest {

    // Constructor for the class. The this's have to match the variable names in HttpClient like this.body matching req.body (.body being the important part), so that the actual data being requested and sent around is
    // validly transferred. I have given the parameters headers and body default parameters to basically make sure that when nothing needs to be passed, that nothing is passed. (Like for a GET request. It doesn't use a body.)
    constructor(path, method, headers = {}, body = null) {
        this.path = path;
        this.headers = headers;
        this.method = method;
        this.body = body;
    }

    // --- Getters ---
    // Method to get the path
    getPath() {
        return this.path;
    }

    // Method to get the method
    getMethod() {
        return this.method;
    }

    // Method to get the headers
    getHeaders() {
        return this.headers;
    }

    // Method to get the body
    getBody() {
        return this.body;
    }

    // --- Setters ---
    // Method to set the body
    setBody(body) {
        this.body = body;
    }

    // Method to set the headers
    setHeaders(headers) {
        this.headers = headers;
    }

    // I learned that keeping out setters for path and method is a good idea and actually better by design. For example, if I used setMethod, it could basically mutate the class like CreateCustomerRequest by literally setting the method to a different 
    // method AFTER it was already using the method it needed, like POST, for this example. Same thing goes for path. You don't want your path or method changing mid response and request. Those will always want and need to stay the same.
    // The difference is that headers and body have mutable data that you're actually wanting and needing to change constantly.

}

// These request classes are here so when you send this data through each request to client.send(req) the client can find it.
// Using "extends" makes it so these subclasses all inherit the getter and setter methods from CustomRequest.
// Because the subclass is extending to CustomRequest, we can use super() to push the parameters from it (in the same exact order) to CustomRequest.
export class CreateCustomerRequest extends CustomRequest {
    constructor(body) {
        super("/customer/create", "POST", {}, body);
    }
}

export class GetCustomerRequest extends CustomRequest {
    constructor(customerId) {
        super(`/customer/${customerId}`, "GET");
    }
}

export class UpdateCustomerRequest extends CustomRequest {
    constructor(customerId, body) {
        super(`/customer/${customerId}`, "PATCH", {}, body);
    }
}