import Dashboard from "../props/Dashboard"
import Modal from "../props/Modal"
import Parent from "../props/Parent"
import UserProfile from "../props/UserProfile"

function Props() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <Parent />
      <UserProfile name="John Doe" age={30} email="ratnesh@exaple.com"/>
      <Dashboard someProp="Search Value" />
      <Modal title="Login Success">
      <p>Welcome back, user!</p>
      <button>Continue</button>
    </Modal>
    </div>
  )
}

export default Props