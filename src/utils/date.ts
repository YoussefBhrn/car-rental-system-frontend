import type {LocalDate} from '../modules/rental/types';
export function formatDate(date:LocalDate|null):string {return date===null?'':typeof date==='string'?date:date.map((n,i)=>String(n).padStart(i===0?4:2,'0')).join('-')}
