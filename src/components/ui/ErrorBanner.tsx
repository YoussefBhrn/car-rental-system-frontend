export default function ErrorBanner({message}:{message:string}){return message?<p role="alert" className="error">{message}</p>:null}
