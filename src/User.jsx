const User = ({ data }) => {
    return (
        <div style={{
            border: "1px solid black",
            width: "400px",
            borderRadius: "10px",
            padding: "10px",
            margin: "10px"
        }
        }>
            <h3>Name: {data.name}</h3>
            <h3>Age: {data.age}</h3>
            <h3>Email: {data.email}</h3>
            <h3>ID: {data.id}</h3>
        </div>
    );
}
export default User