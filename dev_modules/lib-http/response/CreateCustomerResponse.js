import CustomResponse from "./CustomResponse.js"

export default class CreateCustomerResponse extends CustomResponse {
    constructor(body, headers, status) {
        super(body, headers, status);
    }
}
