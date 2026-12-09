
    
  
import {useState} from 'react';import {Link,useParams} from 'react-router-dom';import {cars,customers,rentals} from '../../../services/api';import {rentalStatuses} from '../types';import type {RentalResponseDTO,RentalRequestDTO} from '../types';import {Listing,Details,Attributes,ResourceForm,LoadView} from '../../../components/ui/Resource';import type {Column,Field} from '../../../components/ui/Resource';import {useLoad} from '../../../components/ui/useLoad';import StatusBadge from '../../../components/ui/StatusBadge';import ErrorBanner from '../../../components/ui/ErrorBanner';import {errorMessage} from '../../../services/http';import {formatDate} from '../../../utils/date';
export const rentalColumns:Column<RentalResponseDTO>[]=[{label:'Rental',render:r=>`#${r.id}`},{label:'Car',render:r=><Link to={`/cars/${r.carId}`}>Car #{r.carId}</Link>},{label:'Customer',render:r=><Link to={`/customers/${r.customerId}`}>Customer #{r.customerId}</Link>},{label:'Start',render:r=>formatDate(r.startDate)},{label:'End',render:r=>formatDate(r.endDate)},{label:'Total',render:r=>`$${Number(r.totalPrice).toFixed(2)}`},{label:'Status',render:r=><StatusBadge status={r.status}/>}];
type RentalListRow = RentalResponseDTO & { carName: string; customerName: string };

async function loadRentalRows(): Promise<RentalListRow[]> {
    const [records, vehicles, people] = await Promise.all([
        rentals.all(), cars.all(), customers.all()
    ]);
    return records.map(r => {
        const car = vehicles.find(c => c.id === r.carId);
        const customer = people.find(c => c.id === r.customerId);
        return {
            ...r,
            carName: car ? `${car.make} ${car.model}` : `Car #${r.carId}`,
            customerName: customer ? `${customer.firstName} ${customer.lastName}` : `Customer #${r.customerId}`
        };
    });
}

const namedRentalColumns: Column<RentalListRow>[] = rentalColumns.map(column => {
    if (column.label === 'Car') return { ...column, render: r => <Link to={`/cars/${r.carId}`}>{r.carName}</Link> };
    if (column.label === 'Customer') return { ...column, render: r => <Link to={`/customers/${r.customerId}`}>{r.customerName}</Link> };
    return column;
});

export default function RentalsPage() {
    return <Listing title="Rentals" path="/rentals" load={loadRentalRows}
        remove={rentals.remove} columns={namedRentalColumns}
        search={r => `${r.id} ${r.carId} ${r.customerId} ${r.carName} ${r.customerName} ${formatDate(r.startDate)}`}
        status={r => r.status} statuses={rentalStatuses}/>;
}
export function RentalDetail(){const id=Number(useParams().id);const state=useLoad(()=>rentals.details(id),`rental-${id}`);const [error,setError]=useState('');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false);async function returnCar(){if(!window.confirm('Mark this car as returned?'))return;setBusy(true);setError('');try{await rentals.returnCar(id);setNotice('Car returned successfully.');state.reload()}catch(e){setError(errorMessage(e))}finally{setBusy(false)}}return <LoadView state={state}>{({rental,car,customer})=><Details title={`Rental #${id}`} path="/rentals" id={id} remove={()=>rentals.remove(id)} extra={rental.status==='ACTIVE'&&<button disabled={busy} onClick={returnCar}>Return car</button>}><ErrorBanner message={error}/>{notice&&<p role="status" className="success">{notice}</p>}<Attributes items={[...rentalColumns.map(c=>[c.label,c.render(rental)] as [string,React.ReactNode]),['Returned',formatDate(rental.returnDate)||'Not returned']]}/><div className="cards"><section className="panel"><h2>Vehicle</h2><p>{car.year} {car.make} {car.model}</p><p>{car.licensePlate}</p><Link to={`/cars/${rental.carId}`}>View car details →</Link></section><section className="panel"><h2>Customer</h2><p>{customer.firstName} {customer.lastName}</p><p>{customer.email}</p><Link to={`/customers/${rental.customerId}`}>View customer details →</Link></section></div></Details>}</LoadView>}
export function RentalForm(){const param=useParams().id;const id=Number(param);const state=useLoad(async()=>{const [vehicles,people,record]=await Promise.all([cars.all(),customers.all(),param?rentals.one(id):Promise.resolve(null)]);return {vehicles,people,record}},`rental-form-${param}`);return <LoadView state={state}>{({vehicles,people,record})=>{const fields:Field[]=[{name:'carId',label:'Car',options:vehicles.filter(c=>c.status==='AVAILABLE'||c.id===record?.carId).map(c=>({value:String(c.id),label:`${c.make} ${c.model} · ${c.licensePlate}`}))},{name:'customerId',label:'Customer',options:people.map(c=>({value:String(c.id),label:`${c.firstName} ${c.lastName} · #${c.id}`}))},{name:'startDate',label:'Start date',type:'date'},{name:'endDate',label:'End date',type:'date'}];return <ResourceForm title={param?'Edit rental':'Add rental'} path="/rentals" fields={fields} initial={record?{carId:String(record.carId),customerId:String(record.customerId),startDate:formatDate(record.startDate),endDate:formatDate(record.endDate)}:{}} validate={v=>v.endDate<=v.startDate?'End date must be after start date.':''} save={v=>{const data:RentalRequestDTO={carId:Number(v.carId),customerId:Number(v.customerId),startDate:v.startDate,endDate:v.endDate};return param?rentals.update(id,data):rentals.create(data)}}/>}}</LoadView>}

