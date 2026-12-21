// Code written by Zach Snyder on 12/19/26 for the OCDLA Internship Interview

// This file, HttpClient.js, is to keep my code that makes the class HttpClient which communicates with the endpoints we were given. AKA the client.
// ---- Start of the Client ---- //

class HttpClient {
    
    // Constructor that will take the url and 
    constructor(baseUrl) {
        this.baseUrl = baseUrl;

        // Making the headers use the JSON format to send a receive data. Because I assigned the this.headers to an object in the constructor, it doesn't have to be a parameter within the constructors parethesis.
        this.headers = {
            "Content-Type": "application/json",
            "Accept": "application/json"
        };
    }

    // My async function to make fetch wait and work properly
    async urlAssemble(path, method, data) {
        
        // This is the variable that grabs the whole complete and correct url path for each method used.
        const finalUrl = `${this.baseUrl}${path}`;

        // This is the config for what is being used inside fetch. I explain more below.
        const config = {
            "method": method,
            "headers": this.headers
        }

        // This if statement is saying that if there is ANY data and the method that is passed through is not GET, then make the config body turn the data into a string and do nothing if not.
        // I'm doing this so if it IS a GET request instead of POST or PATCH, it catches it here and leaves the body OFF of the data because it doesn't need it.
        if (data && (method.toUpperCase() !== "GET")) { 
            config.body = JSON.stringify(data)
        }

        // fetchReq is my request variable to use in the actual fetch function. I have used config from earlier, in the actual new Request() to give it to fetchReq so I can then use fetchReq in the fetch function.
        // I've done this instead of using the raw url and building it every single time WITH fetch when fetch happens because: 
        // You can read fetchReq's properties in a console log since it's an actual variable that is storing the data. You can also catch an error within your request immediately before even 
        // running the code because of not having the fetch run everything ALL at once since I didn't put all of that code in there all at once. If you didn't, it would wait to throw an error till fetch runs.
        // If needed, you could also (sort of) put this in a separate file/module if you wanted since it's completely separate and you could import and export it instead.
        const fetchReq = new Request(finalUrl, config);

        // Actual fetch function
        const response = await fetch(fetchReq);

        if (!response.ok) {
            await response.json();
            throw new Error(`${response.json()}${response.status}`)
        }

        // Returning the final response
        return response;
    }

    





}






// Code we were given to start with for the client. Each endpoint will change the code in a certain way.

// POST Method
let createReq = new CreateCustomerRequest(); // Manipulate the request as necessary.

let client = new HttpClient(); // Configure the client as necessary. 

let resp = await client.send(req); // Write the send() method; parse the response as necessary so it's useful. 

console.log(resp.getBody());

//or 

console.log(resp.getCustomerId()); 


// PATCH Method
let updateReq = new UpdateCustomerRequest();


// GET Method
let getReq = new GetCustomerRequest();


// Export that shit
export class HttpClient{};
