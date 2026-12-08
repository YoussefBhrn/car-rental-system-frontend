import type {CarResponseDTO} from '../car/types';
import type {CustomerResponseDTO} from '../customer/types';
export type LocalDate=string|[number,number,number];
export const rentalStatuses=['ACTIVE','COMPLETED','CANCELLED'] as const;
export type RentalStatus=typeof rentalStatuses[number];
export interface RentalRequestDTO {carId:number;customerId:number;startDate:string;endDate:string}
export interface RentalResponseDTO extends Omit<RentalRequestDTO,'startDate'|'endDate'> {id:number;startDate:LocalDate;endDate:LocalDate;returnDate:LocalDate|null;totalPrice:number;status:RentalStatus}
export interface RentalWithDetailsResponseDTO {rental:RentalResponseDTO;car:CarResponseDTO;customer:CustomerResponseDTO}
