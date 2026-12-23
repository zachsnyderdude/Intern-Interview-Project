import CustomRequest from "./CustomRequest.js"

export default class GetCustomerRequest extends CustomRequest {
    constructor(customerId) {
        super(`/customer/${customerId}`, "GET");
    }
}
