# My Intern Interview Project

My name is Zach Snyder, I currently go to Lane Community College, and this was uploaded on December 20th of 2026. I am aspiring to become and intern at OCDLA in Eugene, Oregon.

## What is this project?
I was assigned a project from my potential internship supervisor to complete before my interview so we could discuss the HTTP life cycle and all code pertaining to that idea.

To clarify: I used AI, YouTube, MDN documents, and articles on Google to LEARN everything I didn’t know how to do, which included learning and understanding the HTTP life cycle (in depth) and how to write any of the actual code for the server, client, wrapper classes and the entry point. I did not have AI write anything for me. That is the whole point of this project, comprehensive discussion during the interview. For me, it was a lot of learning so I could then have a comprehensive discussing during the interview.

Below are the guidelines he provided for me and my potential future fellow intern. I have put it in as a markdown.

## Stipulations, Rules and Guide - His Instructions

Interview coding exercise \#1: class HttpClient and customers  
In: JavaScript

Description  
Given a set of endpoints related to a Customer object, write an HttpClient class, and related classes, that is delegated the task of interacting with a related ecommerce service. The service is largely imaginary, but should have these *real* endpoints:

* customer/create, POST \- creates a new customer  
* customer/{customerId}, PATCH \- updates an existing customer  
* customer/{customerId}, GET \- queries an existing customer

Server  
Write a single *app.js* express (or equivalent) NodeJS server that implements these endpoints.  Hint: you don't need to persist the customers, so the \<customerId\> properties can be supplied by a random or auto-increment integer.  The customers can be stored in an array or Map inside *app.js.*  No need to store them in a database.  The goal is to develop a better understanding of Http, not databases; it's assumed that you'll lose the data once the server restarts.

Client  
Then write client-side code that implements a custom HttpClient class to talk to your new endpoints.  The client code will take this form:

let req \= new CreateCustomerRequest(); // manipulate the request as necessary.  
let client \= new HttpClient(); // configure the client as necessary.  
let resp \= await client.send(req); // write the send() method; parse the response as necessary so it's useful.  
console.log(resp.getBody() or resp.getCustomerId());

where resp is of type CreateCustomerResponse, in the above example.  The above will look slightly different depending on which endpoint is being called.

The HttpClient must accept a single CustomRequest object (yes, that's *Custom* \- not *Customer*), and return a corresponding CustomResponse object.  Each endpoint's request/response lifecycle is represented by a pair of request/response objects such as:

* GetCustomerRequest / GetCustomerResponse  
* CreateCustomerRequest / CreateCustomerResponse  
* UpdateCustomerRequest / UpdateCustomerResponse

Shape  
index.js (client) → app.js (server) → index.js (client)

Hints: Use base classes (CustomRequest / CustomResponse) for both the request and response based on shared methods and properties; and extend those into the above subclasses.  Identify which class methods each of the request and responses must have given the Http request/response lifecycle, e.g., setBody(\<String\> body) and setHeaders(\<Headers\> headers).  Be prepared to explain how paths, methods, headers, bodies, and endpoints fit into the Http lifecycle and how they can be combined here to form a predictable API. Remember the send(\<CustomRequest\> req) method uses fetch(\<Request\> req) behind the scenes, but client side calling code should never use *fetch* directly.

Not required: Client-side forms for inputting the customer data are not required; nor do you need to display the results of the response.  However, you won't be penalized for writing a form that accepts customer data (e.g., FirstName, LastName, Email, etc.).

Required: *Logging* the requests and responses, is required.  Console.log() on either/both the client/express server. Use only [MDN documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). Memorize the function signature for *fetch(\<Request\> req)* from MDN. Be prepared to explain the difference between that and the *fetch(\<String\> url, \<RequestInit\> opts)* signature you are likely used to.  Write intuitive methods for CustomResponse and subclasses.  Demonstrate at least *one* non 2xx status code (e.g., calling *customer/{customerId}* with a bad id) so the related client side code and error handling can be discussed.

Status Codes: Lookup common Http Status codes for server-side responses that are appropriate: 200, 401, 404, 403, and articulate how those various status codes could reflect concrete states within the application, e.g., missing customer, accessing a customer other than that belonging to the currently logged in user. Imagination is important here. Even if they aren't implemented, be prepared to explain what concrete scenarios they *would* represent for the above endpoints.

AI. Using this won't help. Completion of the exercise is used to assess competency through discussion of core concepts and memorization. It's assumed that if you don't know *why* something works in the completed solution then it hasn't been solved, even if it's been completed.

Practical result: A customer is created \- its customerId is returned; query the customer using the customerId; update that same customer using the customerId.  Discuss how all of the parts fit together and how this code is superior to using fetch(url).
