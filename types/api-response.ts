export enum errorCode {
    EMAIL_ALREADY_EXISTS = 'EMAIL_ALREADY_EXISTS',
    VALIDATION_FAILED = 'VALIDATION_FAILED',
}
export enum StatusCode {
    OK = 200,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
}


export type SuccessApiResponse<T=any> = {
     success: true,
     message?: string,
     data?: T
}
export type ErrorApiResponse ={ 
    success:false, 
    Status?: StatusCode,
    message?: string, 
    errorCode?: errorCode,
    details?: any 
}

export type ApiResponse = SuccessApiResponse | ErrorApiResponse