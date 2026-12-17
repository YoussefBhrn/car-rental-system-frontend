import {useEffect,useState} from 'react';
export default function LoadingState(){const [slow,setSlow]=useState(false);useEffect(()=>{const timer=setTimeout(()=>setSlow(true),4000);return()=>clearTimeout(timer)},[]);return <p role="status" className="panel">{slow?'Waking up the server. This can take up to two minutes the first time…':'Loading records…'}</p>}
