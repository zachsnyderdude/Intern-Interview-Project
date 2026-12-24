import CustomResponse from "./CustomResponse.js"

export default class UpdateCustomerResponse extends CustomResponse {
    constructor(body, headers, status) {
        super(body, headers, status);
    }
}
