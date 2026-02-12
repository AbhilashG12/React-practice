// import axios from "axios";
// import { useState, useEffect } from "react";

// interface Todo {
//   title: string;
  
// }

// const Axios = () => {
//   const [users, setUsers] = useState<Todo | null>(null);

//   const fetchUsers = async () => {
//     const resp = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
//     setUsers(resp.data);
//   };

//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     fetchUsers();
//   }, []);

//   return (
//     <div>
//       <h1>The name of the title is : {users?.title} </h1>
//     </div>
//   );
// };

// export default Axios;

import axios from "axios";
import { useState, useEffect } from "react";

interface Todo {
  title: string;
  
}

const Axios = () => {
  const [users, setUsers] = useState<Todo | null>(null);

  const fetchUsers = async () => {
    const resp = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
    setUsers(resp.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>The name of the title is : {users?.title} </h1>
    </div>
  );
};

export default Axios;