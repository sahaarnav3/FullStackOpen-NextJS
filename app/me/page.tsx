import { getCurrentUser } from "../services/session";
import { generateAndSaveToken } from "../actions/users";
import { redirect } from "next/navigation";

const Me = async () => {
  const user = await getCurrentUser();
  if(!user)
    redirect("/login");

//   console.log("userwa", user)
  return (
    <form className="mx-auto max-w-3xl px-4 py-5 mt-15 shadow " action={generateAndSaveToken}>
      <h2 className="text-3xl mb-8 font-bold">My Profile</h2>
      <div>
        <p className="mb-4">
          <span className="font-bold">Name:</span> {user?.name}
        </p>
        <p className="mb-6">
          <span className="font-bold">Username:</span> {user?.username} 
          <input type="text" name="username" defaultValue={user?.username} hidden />
        </p>
      </div>
      <hr />
      <h2 className="text-2xl my-5 font-bold">API Token</h2>
        <div className=" bg-gray-200 p-5 rounded">
          <p>Current Token:</p>
          <p className="mt-3 bg-gray-300 p-3 rounded ">
            {user?.currentToken ? user?.currentToken : "Token not generated yet"}
          </p>
        </div>
        <button className="mt-4 bg-blue-600 text-white text-xl p-3 rounded cursor-pointer " type="submit">
          Generate New Token
        </button>
    </form>
  );
};

export default Me;
