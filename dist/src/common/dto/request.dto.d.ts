export declare class RequestItemDto {
    productId: string;
    productName: string;
    qty: number;
    unitPrice: number;
}
export declare class CreateRequestDto {
    name: string;
    phone: string;
    note?: string;
    items: RequestItemDto[];
}
export declare class UpdateRequestStatusDto {
    status: string;
}
