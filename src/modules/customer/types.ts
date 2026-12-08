export interface CustomerRequestDTO {firstName:string;lastName:string;email:string;phone:string|null;driverLicenseNumber:string}
export interface CustomerResponseDTO extends CustomerRequestDTO {id:number}
