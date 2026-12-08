import {http} from './http';
import type {CarRequestDTO,CarResponseDTO,CarWithRentalsResponseDTO} from '../modules/car/types';
import type {CustomerRequestDTO,CustomerResponseDTO} from '../modules/customer/types';
import type {RentalRequestDTO,RentalResponseDTO,RentalWithDetailsResponseDTO} from '../modules/rental/types';
function resource<T extends {id:number},D>(path:string){return {all:async()=> (await http.get<T[]>(path)).data,one:async(id:number)=>(await http.get<T>(`${path}/${id}`)).data,create:async(data:D)=>(await http.post<T>(path,data)).data,update:async(id:number,data:D)=>(await http.put<T>(`${path}/${id}`,data)).data,remove:async(id:number)=>{await http.delete(`${path}/${id}`)}}}
export const cars={...resource<CarResponseDTO,CarRequestDTO>('/cars'),rentals:async(id:number)=>(await http.get<CarWithRentalsResponseDTO>(`/cars/${id}/rentals`)).data};
export const customers={...resource<CustomerResponseDTO,CustomerRequestDTO>('/customers'),rentals:async(id:number)=>(await http.get<RentalResponseDTO[]>(`/customers/${id}/rentals`)).data,cars:async(id:number)=>(await http.get<CarResponseDTO[]>(`/customers/${id}/cars`)).data};
export const rentals={...resource<RentalResponseDTO,RentalRequestDTO>('/rentals'),details:async(id:number)=>(await http.get<RentalWithDetailsResponseDTO>(`/rentals/${id}/details`)).data,returnCar:async(id:number)=>(await http.patch<RentalResponseDTO>(`/rentals/${id}/return`)).data};
