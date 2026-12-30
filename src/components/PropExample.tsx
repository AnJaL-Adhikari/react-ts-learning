import AdminInfo from "./AdminInfo"
import UserInfo from "./UserInfo"
import type {Info , AdminInfoList} from '../types'
const PropExample = () => {

const user : Info = {
id: 1,
name: 'John Doe',
email: 'john@gmail.com'
}

const admin : AdminInfoList = {
  id: 2,
  name: 'Jane Smith',
  email: 'jane@gmail.com',
  role: 'admin',
  lastLogin: new Date(),
}

  return (
    <div>
      <UserInfo user={user} />
      <AdminInfo admin={admin} />
    </div>
  )
}

export default PropExample