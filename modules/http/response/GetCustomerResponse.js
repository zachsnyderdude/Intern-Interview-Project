import CustomResponse from "./CustomResponse.js"

export default class GetCustomerResponse extends CustomResponse {
    constructor(body, headers, status) {
        super(body, headers, status);
    }
}
