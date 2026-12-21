// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview

// This file, CustomResponse.js , is to send a response BACK to the client from the server
// ---- Start of the Response Class ---- //

// Class to start the CustomResponse
class CustomResponse {
    // Constructor for the class
    constructor(body, headers, status) {
        this.body = body;
        this.status = {
            "status codes": {
                "200": "Success",
                "401": "Unauthorized"
            }
        }
        this.headers = headers;
    }
    // Method to get the body

    // Method to set the body
    setBody(string, body) {

    }

}


// There is no methods needed for a response from the server


export class CustomResponse{};