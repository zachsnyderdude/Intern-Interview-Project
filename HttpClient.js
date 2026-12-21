// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview

// This file, HttpClient.js, is to keep my code that makes the class HttpClient which communicates with the endpoints we were given. AKA the client.
// ---- Start of the Client ---- //

// Imports from other files
import { CustomRequest, CreateCustomerRequest, GetCustomerRequest, UpdateCustomerRequest } from "./CustomRequest.js";
import { CustomResponse, CreateCustomerResponse, GetCustomerResponse, UpdateCustomerResponse } from "./CustomResponse.js";

// Complete client class. Includes being exported.
export class HttpClient {
    
    // Constructor that will take the url and make it the default
    constructor(baseUrl = "http://localhost:3000") {
        this.baseUrl = baseUrl;

        // Making the headers use the JSON format to send a receive data. Because I assigned the this.headers to an object in the constructor, it doesn't have to be a parameter within the constructors parethesis.
        this.headers = {
            "Content-Type": "application/json",
            "Accept": "application/json"
        };
    }

    // My async function to make fetch wait and work properly
    async send(req) {
        
        // This is the variable that grabs the whole complete and correct url path for each method used.
        const finalUrl = `${this.baseUrl}${req.path}`;

        // This is the config for what is being used inside fetch. I explain more below.
        // The headers object in config is using the spread operator to unpack the objects data onto the headers in an way that will combine all your data together nicely.
        const config = {
            "method": req.method,
            "headers": {
                ...this.headers,
                ...req.headers
            }
        }

        // This if statement is saying that if there is ANY data and the method that is passed through is not GET, then make the config body turn the data into a string and do nothing if not.
        // I'm doing this so if it IS a GET request instead of POST or PATCH, it catches it here and leaves the body OFF of the data because it doesn't need it.
        if (req.body && (req.method.toUpperCase() !== "GET")) { 
            config.body = JSON.stringify(req.body)
        }

        // fetchReq is my request variable to use in the actual fetch function. I have used config from earlier, in the actual new Request() to give it to fetchReq so I can then use fetchReq in the fetch function.
        // I've done this instead of using the raw url and building it every single time WITH fetch when fetch happens because: 
        // You can read fetchReq's properties in a console log since it's an actual variable that is storing the data. You can also catch an error within your request immediately before even 
        // running the code because of not having the fetch run everything ALL at once since I didn't put all of that code in there all at once. If you didn't, it would wait to throw an error till fetch runs.
        // If needed, you could also (sort of) put this in a separate file/module if you wanted since it's completely separate and you could import and export it instead.
        const fetchReq = new Request(finalUrl, config);

        console.log(fetchReq);

        // Actual fetch function
        const response = await fetch(fetchReq);

        // Putting in the parse JSON response into a variable so I can then use the variable to throw the error properly.
        const body = await response.json();

        // Making sure that if the response is not okay, it will throw the error with the according response based on the actual status that's happening.
        if (!response.ok) {
            throw new Error(`${body.error} ${response.status}`)
        }

        // Making this variable to be able to use to return it as a parse data for fetch to be able to put its info in.
        let customResponse = null;

        // Putting the responses from status and headers into their own variables so I can use them in this if else statement below so I can assign the "new" classes to customReponse.
        const status = response.status;
        const headers = response.headers;
        

        // My if else statements where I am asking if the reqested data happens to be an instance of or "contains the info from" each of the Requests, then create a new response for that request with all the info from 
        // CustomResponse.js into the variable customResponse.
        if (req instanceof CreateCustomerRequest) {
            customResponse = new CreateCustomerResponse(body, headers, status);
        } else if (req instanceof GetCustomerRequest) {
            customResponse = new GetCustomerResponse(body, headers, status);
        } else if (req instanceof UpdateCustomerRequest){
            customResponse = new UpdateCustomerResponse(body, headers, status);
        } else if (req instanceof CustomRequest) {
            customResponse = new CustomResponse(body, headers, status);
        } else {

        }
        
        console.log(customResponse);

        // Returning the final response
        return customResponse;
    }
}
