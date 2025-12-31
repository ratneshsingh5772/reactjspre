import PropTypes from "prop-types";
const UserProfile = (props) => {

    return (
        <div className="user-profile border p-4 rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
            <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">User Profile</h2>
            <p className="text-gray-700 dark:text-gray-300">Name: {props.name}</p>
            <p className="text-gray-700 dark:text-gray-300">Age: {props.age}</p>
            <p className="text-gray-700 dark:text-gray-300">Email: {props.email}</p>
        </div>
    );
}
UserProfile.propTypes = {
        name: PropTypes.string,
        age: PropTypes.number.isRequired,
        email: PropTypes.string.isRequired,
};
export default UserProfile;