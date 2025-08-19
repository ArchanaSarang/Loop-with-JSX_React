import User from "./User";

function App() {

  const userData = [
    {
      name: "Archana",
      age: "39",
      email: "archana@gmail.com",
      id: "1"
    },
    {
      name: "Reshma",
      age: "25",
      email: "reshma@gmail.com",
      id: "6"
    },
    {
      name: "Soham",
      age: "32",
      email: "soham@gmail.com",
      id: "47"
    },
    {
      name: "Jaya",
      age: "67",
      email: "jaya@gmail.com",
      id: "78"
    },
    {
      name: "Niranjan",
      age: "70",
      email: "niranjan@gmail.com",
      id: "2"
    }

    
  ];
  return (
    <div>

      <h1>Loop in JSX</h1>
      <table border={"2"}>
        <thead>
          <tr>
            <td>Name</td>
            <td>Age</td>
            <td>Email</td>
            <td>Id</td>
          </tr>
        </thead>
        <tbody>
          {
            userData.map((user)=>(
              <tr key={user.id}>
                <td>
                  {user.name}
                </td>
                <td>
                  {user.age}
                </td>
                <td>
                  {user.email}
                </td>
                <td>
                  {user.id}
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>

      <h2>Reuse components in Loop</h2>

      {
        
        userData.map((user)=>(
          <div key={user.id}>
            <User data = {user} />
          </div>
          
        ))  
      }
      
      


    </div>
  )
}

export default App
