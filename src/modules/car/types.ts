import type {RentalResponseDTO} from '../rental/types';
export const carStatuses=['AVAILABLE','RENTED','MAINTENANCE'] as const;
export const categories=['ECONOMY','COMPACT','SUV','LUXURY','VAN'] as const;
export type CarStatus=typeof carStatuses[number];
export type CarCategory=typeof categories[number];
export interface CarRequestDTO {make:string;model:string;year:number;licensePlate:string;category:CarCategory;dailyRate:number;status:CarStatus}
export interface CarResponseDTO extends CarRequestDTO {id:number}
export interface CarWithRentalsResponseDTO {car:CarResponseDTO;rentals:RentalResponseDTO[]}
