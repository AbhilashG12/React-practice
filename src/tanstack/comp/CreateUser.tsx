import { useCreateUser } from "../hooks/useCreateUser"

export const CreateUser = () => {
  const { mutate,isPending } = useCreateUser()

  return (
    <button
      className="border p-3 rounded-xl bg-blue-300 cursor-pointer hover:bg-blue-400 h-20"
      onClick={() => mutate({ username: "Abhilash" })}
      disabled={isPending}
    >
      Add User
    </button>
  )
}

