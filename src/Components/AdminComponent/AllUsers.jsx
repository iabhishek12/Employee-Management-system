import React, { useContext } from "react";
import { AuthCOntextApi } from "../../Context/AuthContext";

const AllUsers = () => {
  let { allUsers } = useContext(AuthCOntextApi);
  console.log(allUsers);

  return (
<section className="w-[100vw] py-10 px-5 bg-gray-50 min-h-screen">
  <article className=" bg-white p-6 rounded-xl shadow-md">
    <header className="mb-6">
      <h1 className="text-3xl font-semibold text-gray-800 border-b pb-3">All Users</h1>
    </header>

    <main>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-red-700 text-left text-sm ">
              <th className="p-3 ">ID</th>
              <th className="p-3 ">User ID</th>
              <th className="p-3 ">Name</th>
       <th className="p-3 ">Role</th>
              <th className="p-3 ">Email</th>
               <th className="p-3 ">Delete Info</th>
         <th className="p-3 ">Update Info</th>
            </tr>
          </thead>
<tbody>
            {allUsers?.map((user, ind) => (
              <tr
                key={ind}
              >
                <td className="p-3 border-b border-gray-200 text-gray-700">{ind +1}</td>
                <td className="p-3 border-b border-gray-200 text-gray-700">{user.id}</td>
                <td className="p-3 border-b border-gray-200 text-gray-700">{user.username}</td>
                <td className="p-3 border-b border-gray-200 text-gray-700">{user.role}</td>
                <td className="p-3 border-b border-gray-200 text-gray-700">{user.email}</td>
                <td className="p-3 border-b border-gray-200 text-gray-700"><button className="border w-[50px] rounded">delete</button></td>
                 <td className="p-3 border-b border-gray-200 text-gray-700"><button  className="border w-[70px] rounded">Update</button></td>
              </tr>
            ))}
       </tbody>
        </table>
    </main>
  </article>
</section>
  );
};

export default AllUsers;
