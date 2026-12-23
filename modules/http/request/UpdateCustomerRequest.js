import CustomRequest from "./CustomRequest.js"

export default class UpdateCustomerRequest extends CustomRequest {
    constructor(customerId, body) {
        super(`/customer/${customerId}`, "PATCH", {}, body);
    }
}
