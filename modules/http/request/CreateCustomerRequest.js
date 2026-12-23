import CustomRequest from "./CustomRequest.js"

export default class CreateCustomerRequest extends CustomRequest {
    constructor(body) {
        super("/customer/create", "POST", {}, body);
    }
}
