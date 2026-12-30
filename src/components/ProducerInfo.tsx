import  { type Info } from "./ConsumerInfo";
type ProducerInfoList = Info & {
    producer: string;
}
const ProducerInfo = ({ username, email, age, location, producer }: ProducerInfoList) => {
    return (
        <ul>
            <li>Name: {username}</li>
            <li>Email: {email}</li>
            <li>Age: {age}</li>
            <li>Producer: {producer}</li>
            <li>Location: {JSON.stringify(location)}</li>
        </ul>
    )
}

export default ProducerInfo