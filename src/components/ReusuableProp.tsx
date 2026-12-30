import ConsumerInfo from "./ConsumerInfo"
import ProducerInfo from "./ProducerInfo"

const ReusuableProp = () => {
  return (
    <div>
      <h2>Consumer Info</h2>
      <ConsumerInfo username="Alex" email="alex@gmail.com" age={20} location={["Mars", "Unknown"]} />

      <h2>Producer Info</h2>
      <ProducerInfo username="Alex" email="alex@gmail.com" age={20} location={["Earth", "USA"]} producer="yes" />

    </div>
  )
}

export default ReusuableProp